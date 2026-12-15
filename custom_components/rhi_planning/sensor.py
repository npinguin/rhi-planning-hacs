"""HA-native pilot readiness entity."""
from datetime import datetime
from time import perf_counter
from zoneinfo import ZoneInfo
from homeassistant.components.sensor import SensorEntity
from homeassistant.core import callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.event import TrackStates, async_track_state_change_filtered
from .model import activity_publication, native_target_read_status
from .targets import native_action_names


async def async_setup_entry(hass, entry, async_add_entities):
    async_add_entities([PilotStatus(entry)])


class PilotStatus(SensorEntity):
    _attr_has_entity_name = True
    _attr_name = "RHI Planning pilot status"
    _attr_icon = "mdi:calendar-clock"
    # Live UI invalidation metadata is not historical operating evidence.
    _unrecorded_attributes = frozenset({"source_revision", "calendar_date"})

    def __init__(self, entry):
        self._attr_unique_id = entry.entry_id + "_pilot_status"
        self.entry = entry
        self.runtime = entry.runtime_data
        self._source_revision = 0
        self._pending_invalidation = None
        self._pending_readiness = False

    async def async_added_to_hass(self):
        await super().async_added_to_hass()
        tracker = async_track_state_change_filtered(
            self.hass, TrackStates(False, set(), {"sensor", "switch", "light", "cover", "input_boolean", "script", "button"}), self._source_changed)
        self.async_on_remove(tracker.async_remove)
        self.async_on_remove(self._cancel_invalidation)
        self.async_on_remove(self.entry.add_update_listener(self._entry_changed))
        self.async_on_remove(self.hass.bus.async_listen(er.EVENT_ENTITY_REGISTRY_UPDATED, self._registry_changed))
        # Read current evidence only after the existing subscriptions are live.
        await self.async_update()

    @callback
    def _source_changed(self, event):
        entity_id = event.data["entity_id"]
        if entity_id == self.entity_id:
            return
        item = er.async_get(self.hass).async_get(entity_id)
        states = (event.data.get("old_state"), event.data.get("new_state"))
        if not item:
            return
        # The public applicability projection now includes persisted native
        # read scopes even without an active schedule or editor eligibility.
        if item.id in self.entry.options.get("target_owners",{}):
            loaded=self.runtime.native_scheduler_loaded()
            def read_status(state):
                return native_target_read_status(
                    native_loaded=loaded,disabled=item.disabled_by,hidden=item.hidden_by,
                    state=state.state if state is not None else None,
                    restored=state.attributes.get("restored") if state is not None else False)
            if read_status(states[0]) != read_status(states[1]):
                # Native target applicability is a scoped UI fact, not part
                # of the unscoped readiness inventory.
                self._invalidate(readiness=False)
        if item.platform == "scheduler" and item.domain == "switch":
            def record(state):
                if state is None or state.attributes.get("restored"):
                    return None
                attrs = state.attributes
                return (state.state, state.name, *(attrs.get(key) for key in
                        ("next_trigger", "weekdays", "timeslots", "entities", "actions")))
            if record(states[0]) != record(states[1]):
                self._invalidate()
            return
        if item.domain == "sensor":
            # Activities and approved target offers have different owners in
            # this projection. An offer changes the editor, not plan counts.
            def activity_evidence(state):
                if state is None:
                    return None
                attrs = state.attributes
                return (state.state, attrs.get("restored"), attrs.get("schema"), attrs.get("activities"))

            def target_evidence(state):
                if state is None:
                    return None
                attrs = state.attributes
                return (state.state, attrs.get("restored"), attrs.get("rhi_planning_targets"),
                        "rhi_planning_targets" in attrs)

            known_activity = item.id in self.runtime.observed_publications or any(
                state is not None and activity_publication(state.attributes, item.platform, item.unique_id)
                for state in states
            )
            if known_activity and activity_evidence(states[0]) != activity_evidence(states[1]):
                self._invalidate()
            known_target_offer = (
                item.platform.startswith("rhi_")
                or item.platform == "template" and item.unique_id.endswith("_planning_targets")
            ) and any(state is not None and "rhi_planning_targets" in state.attributes for state in states)
            if known_target_offer and target_evidence(states[0]) != target_evidence(states[1]):
                self._invalidate(readiness=False)
            return
        if item.domain in ("light", "cover", "switch", "input_boolean", "script", "button"):
            def capability(state):
                if state is None or state.attributes.get("restored"):
                    return None
                attrs=state.attributes
                actions=native_action_names(item.domain,attrs.get("device_class"),state.state,attrs.get("supported_features"))
                if item.domain=="script":
                    actions=("turn_on",) if state.state in ("on","off") else ()
                return (actions,state.name)
            # Physical on/off alone does not change the authoring catalog.
            if capability(states[0]) != capability(states[1]):
                self._invalidate(readiness=False)

    async def _entry_changed(self, hass, entry):
        self._invalidate()

    @callback
    def _registry_changed(self, event):
        # Registration, removal, identity, names and permissions can change
        # source evidence. Only icon-only edits are demonstrably irrelevant.
        if event.data.get("entity_id") == self.entity_id:
            return
        changes = event.data.get("changes")
        if (event.data.get("action") == "update" and not event.data.get("old_entity_id")
                and changes and set(changes) <= {"icon", "original_icon"}):
            return
        self._invalidate()

    @callback
    def _invalidate(self, *, readiness=True):
        self._pending_readiness |= readiness
        if self._pending_invalidation is None:
            self._pending_invalidation = self.hass.loop.call_soon(self._flush_invalidation)

    @callback
    def _cancel_invalidation(self):
        if self._pending_invalidation is not None:
            self._pending_invalidation.cancel()
            self._pending_invalidation = None
        self._pending_readiness = False

    @callback
    def _flush_invalidation(self):
        self._pending_invalidation = None
        needs_readiness = self._pending_readiness
        self._pending_readiness = False
        self._source_revision += 1
        attributes = self._attr_extra_state_attributes
        today = datetime.now(ZoneInfo(self.hass.config.time_zone)).date().isoformat()
        if needs_readiness or not attributes or attributes.get("calendar_date") != today:
            self.async_schedule_update_ha_state(force_refresh=True)
        else:
            # Keep authoritative readiness intact. Only the existing live
            # revision changes; native polling still processes time boundaries.
            self._attr_extra_state_attributes = dict(attributes, source_revision=self._source_revision)
            self.async_write_ha_state()

    async def async_update(self):
        started = perf_counter()
        data = self.runtime.status()
        elapsed = perf_counter() - started
        self.runtime.timings.setdefault("first_status_projection_s", elapsed)
        self.runtime.timings["last_status_projection_s"] = elapsed
        self._attr_native_value = data["state"]
        self._attr_extra_state_attributes = {k:v for k,v in data.items() if k != "state"}
        self._attr_extra_state_attributes.update(
            source_revision=self._source_revision,
            calendar_date=datetime.now(ZoneInfo(self.hass.config.time_zone)).date().isoformat())

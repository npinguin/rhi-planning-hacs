"""Native HA pilot entry; existing scheduler remains the sole timer owner."""
DOMAIN = "rhi_planning"



def _validate_config(config):
    from homeassistant.helpers import config_validation as cv
    return cv.config_entry_only_config_schema(DOMAIN)(config)


CONFIG_SCHEMA = _validate_config


async def async_setup(hass, config):
    from .ha_runtime import register_services
    from .frontend import async_register_frontend
    register_services(hass)
    await async_register_frontend(hass)
    return True


async def async_setup_entry(hass, entry):
    from time import perf_counter
    started = perf_counter()
    from .ha_runtime import Runtime
    entry.runtime_data = runtime = Runtime(hass, entry)
    await runtime.start()
    phase = perf_counter()
    runtime.timings["runtime_start_s"] = phase - started
    await hass.config_entries.async_forward_entry_setups(entry, ["sensor"])
    runtime.timings["platform_forward_s"] = perf_counter() - phase
    phase = perf_counter()
    from .frontend import async_setup_ux
    async_setup_ux(hass, entry)
    runtime.timings["ux_setup_s"] = perf_counter() - phase
    runtime.timings["config_entry_setup_s"] = perf_counter() - started
    return True


async def async_unload_entry(hass, entry):
    return await hass.config_entries.async_unload_platforms(entry, ["sensor"])

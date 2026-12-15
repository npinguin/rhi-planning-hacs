// Domain composition. Native Scheduler and owning domain remain authoritative.
const PLAN_COPY={
  "en": {
    "planning": "Planning",
    "overview": "Overview",
    "upcoming": "Upcoming",
    "other": "Other plans",
    "refresh": "Refresh",
    "incomplete": "Planning information is incomplete.",
    "disabled": "Planning card unavailable. Enable the integration option and refresh.",
    "denied": "Sign in to view planning.",
    "unavailable": "Planning unavailable.",
    "loading": "Loading…",
    "empty": "No plans",
    "scheduled": "Scheduled",
    "running": "Running",
    "paused": "Paused",
    "completed": "Completed",
    "blocked": "Blocked",
    "unknown": "Unknown",
    "confirmed": "Confirmed",
    "estimated": "Estimated",
    "partial": "Partial",
    "settings": "Settings",
    "enable": "Enable schedule",
    "pause": "Pause schedule",
    "confirm": "Confirm",
    "cancel": "Cancel",
    "saved": "Saved and verified",
    "failed": "Change not verified; refresh before retrying",
    "actions": "Actions",
    "weekdays": "Days",
    "timeslots": "Times",
    "targets": "Devices",
    "deadline": "Deadline",
    "end": "End",
    "daily": "Every day",
    "workday": "Workdays",
    "weekend": "Weekend",
    "mon": "Monday",
    "tue": "Tuesday",
    "wed": "Wednesday",
    "thu": "Thursday",
    "fri": "Friday",
    "sat": "Saturday",
    "sun": "Sunday",
    "detailsUnknown": "Native schedule details unavailable",
    "authoring": "Planning settings",
    "targetsTitle": "Approved schedule targets",
    "targetNote": "Approve targets for guarded RHI schedule actions. Removing approval does not stop existing native schedules.",
    "schedulerMissing": "Install the Scheduler integration to manage schedules.",
    "approve": "Allow scheduling",
    "turn_on": "Turn on",
    "press": "Press",
    "turn_off": "Turn off",
    "open_cover": "Open",
    "close_cover": "Close",
    "stop_cover": "Stop",
    "targetUnavailable": "Unavailable device",
    "today": "Today",
    "tomorrow": "Tomorrow",
    "later": "Later",
    "unassigned": "Unassigned",
    "assignContext": "Approve for this domain",
    "input_boolean": "Helpers",
    "light": "Lights",
    "switch": "Switches",
    "cover": "Shading",
    "readOnlyTarget": "Read only",
    "associateReadOnly": "Associate existing schedule (read only)",
    "associateNote": "Associate an asset without allowing control or new schedules.",
    "semanticOwner": "Domain",
    "semanticAsset": "Asset ID",
    "emptyIncomplete": "No verified plans to show",
    "ownerNavigation": "Open owning asset",
    "nativeContext": "Use native household administration to create, edit or delete schedules. Contextual RHI controls remain restricted to their exact approved scope.",
    "allPlans": "All",
    "householdSettings": "Household settings",
    "domainSettings": "Domain settings",
    "schedules": "Schedules",
    "comingUp": "Coming up",
    "otherPlans": "Other plans",
    "versionMismatch": "Module/backend version mismatch",
    "attention": "Needs attention",
    "unavailablePlan": "Unavailable",
    "nativeAdmin": "Native schedule administration",
    "nativeAdminNote": "Manage all native schedules using the installed Scheduler card and its native permissions. This is household administration, not a domain-scoped RHI action. Do not rename schedules in this TEST: the current Scheduler version can remove the live schedule until Home Assistant restarts.",
    "nativeCardMissing": "Scheduler card resource unavailable. Load the existing native Scheduler card, then reopen.",
    "plansCount": "plans",
    "onePlan": "plan",
    "next": "Next",
    "targetApprovals": "Target approvals",
    "assetPlans": "Asset plans",
    "ownerManaged": "Owner-managed",
    "householdHint": "Global planning configuration",
    "domainHint": "Schedules and approved targets",
    "nativeShort": "Manage existing schedules and create new schedules",
    "todayPlans": "Today",
    "tomorrowPlans": "Tomorrow",
    "overdueDeadline": "Overdue deadline",
    "outlook": "Outlook",
    "nextCharge": "Next charging window",
    "lastCharge": "Last planned charging window",
    "sourceUnavailable": "Unavailable or invalid planning source",
    "bindTarget": "Assign to domain and asset",
    "bindNote": "Use the existing owner’s exact asset ID. This authorizes scheduling; it does not start or change a schedule.",
    "firstActions": "First action per time slot",
    "nativeManage": "Manage in native Scheduler",
    "nativeScopeNote": "No approved native scheduling target is available for this context.",
    "nativeScoped": "Schedules for selected devices",
    "nativeScopedNote": "Use the installed native Scheduler for approved targets. Its device filter is not an authorization boundary: administrators must verify the complete schedule before editing. Do not rename schedules with the current Scheduler version.",
    "nativeGroup": "Device action type",
    "elapsedStart": "Past scheduled start",
    "knownPlans": "Known plans",
    "knownAttention": "Known attention items",
    "sourceCount": "Unavailable owners",
    "heroDescription": "See what is coming up, review existing plans and manage approved schedules.",
    "heroAlt": "Family reviewing the day's plans in a bright home kitchen",
    "staleRefresh": "Refresh this browser tab before changing any schedules.",
    "configureTargets": "Manage device approvals",
    "collapseTargets": "Hide device approvals",
    "searchTargets": "Search exact devices, owners or assets",
    "upcomingHeroDescription": "Review upcoming plans by day and source.",
    "otherHeroDescription": "Review paused, completed and unresolved plans.",
    "settingsHeroDescription": "Review native schedules and approved device targets.",
    "upcomingHeroAlt": "Parent helping a child prepare to leave for school",
    "otherHeroAlt": "A quiet evening at home with a planner near the fireplace",
    "settingsHeroAlt": "Calendar tablet in a cozy home workspace",
    "editTarget": "Edit target",
    "targetRelationship": "Relationship",
    "saveTarget": "Save",
    "existingTargets": "Existing targets",
    "catalogLoading": "Loading device approvals",
    "catalogUnavailable": "Device approvals unavailable",
    "moreTargets": "more targets",
    "readTimeout": "Read took too long. Refresh to try again.",
    "nativeRecordUnavailable": "This schedule no longer has one matching approved native editor group. Review its current devices and permissions before opening native management."
  },
  "nl": {
    "planning": "Planning",
    "overview": "Overzicht",
    "upcoming": "Gepland",
    "other": "Andere plannen",
    "refresh": "Vernieuwen",
    "incomplete": "De planninginformatie is onvolledig.",
    "disabled": "Planningkaart niet beschikbaar. Schakel de integratieoptie in en vernieuw.",
    "denied": "Meld je aan om de planning te bekijken.",
    "unavailable": "Planning niet beschikbaar.",
    "loading": "Laden…",
    "empty": "Geen plannen",
    "scheduled": "Gepland",
    "running": "Actief",
    "paused": "Gepauzeerd",
    "completed": "Voltooid",
    "blocked": "Geblokkeerd",
    "unknown": "Onbekend",
    "confirmed": "Bevestigd",
    "estimated": "Geschat",
    "partial": "Gedeeltelijk",
    "settings": "Instellingen",
    "enable": "Planning activeren",
    "pause": "Planning pauzeren",
    "confirm": "Bevestigen",
    "cancel": "Annuleren",
    "saved": "Opgeslagen en geverifieerd",
    "failed": "Wijziging niet bevestigd; vernieuw vóór een nieuwe poging",
    "actions": "Acties",
    "weekdays": "Dagen",
    "timeslots": "Tijdstippen",
    "targets": "Toestellen",
    "deadline": "Deadline",
    "end": "Einde",
    "daily": "Elke dag",
    "workday": "Werkdagen",
    "weekend": "Weekend",
    "mon": "Maandag",
    "tue": "Dinsdag",
    "wed": "Woensdag",
    "thu": "Donderdag",
    "fri": "Vrijdag",
    "sat": "Zaterdag",
    "sun": "Zondag",
    "detailsUnknown": "Native planningsdetails niet beschikbaar",
    "authoring": "Planninginstellingen",
    "targetsTitle": "Goedgekeurde planningstoestellen",
    "targetNote": "Keur toestellen goed voor gecontroleerde RHI-planningsacties. Intrekken stopt geen bestaande native planningen.",
    "schedulerMissing": "Installeer de Scheduler-integratie om planningen te beheren.",
    "approve": "Planning toestaan",
    "turn_on": "Inschakelen",
    "press": "Indrukken",
    "turn_off": "Uitschakelen",
    "open_cover": "Openen",
    "close_cover": "Sluiten",
    "stop_cover": "Stop",
    "targetUnavailable": "Toestel niet beschikbaar",
    "today": "Vandaag",
    "tomorrow": "Morgen",
    "later": "Later",
    "unassigned": "Niet toegewezen",
    "assignContext": "Goedkeuren voor dit domein",
    "input_boolean": "Helpers",
    "light": "Verlichting",
    "switch": "Schakelaars",
    "cover": "Zonwering",
    "readOnlyTarget": "Alleen lezen",
    "associateReadOnly": "Koppel bestaande planning (alleen lezen)",
    "associateNote": "Verbind met een asset zonder bediening of nieuwe planning toe te staan.",
    "semanticOwner": "Domein",
    "semanticAsset": "Asset-ID",
    "emptyIncomplete": "Geen bevestigde planningen om te tonen",
    "ownerNavigation": "Open eigenaarstoestel",
    "nativeContext": "Gebruik native woningbeheer om planningen aan te maken, wijzigen of verwijderen. Contextuele RHI-bediening blijft beperkt tot de exact goedgekeurde scope.",
    "allPlans": "Alles",
    "householdSettings": "Woninginstellingen",
    "domainSettings": "Domeininstellingen",
    "schedules": "Schema's",
    "comingUp": "Binnenkort",
    "otherPlans": "Overige planningen",
    "versionMismatch": "Module/backendversie verschilt",
    "attention": "Vereist aandacht",
    "unavailablePlan": "Niet beschikbaar",
    "nativeAdmin": "Native planningsbeheer",
    "nativeAdminNote": "Beheer alle native planningen met de geïnstalleerde Scheduler-kaart en de native rechten. Dit is woningbeheer, geen domeingebonden RHI-actie. Hernoem geen planningen in deze TEST: de huidige Scheduler-versie kan de actieve planning laten verdwijnen tot Home Assistant opnieuw opstart.",
    "nativeCardMissing": "Scheduler-kaart niet beschikbaar. Laad de bestaande native Scheduler-kaart en open opnieuw.",
    "plansCount": "planningen",
    "onePlan": "planning",
    "next": "Volgende",
    "targetApprovals": "Toestemmingen",
    "assetPlans": "Assetplanningen",
    "ownerManaged": "Beheer door eigenaar",
    "householdHint": "Algemene planningconfiguratie",
    "domainHint": "Planningen en goedgekeurde toestellen",
    "nativeShort": "Bestaande en nieuwe planningen beheren",
    "todayPlans": "Vandaag",
    "tomorrowPlans": "Morgen",
    "overdueDeadline": "Overschreden deadline",
    "outlook": "Vooruitzicht",
    "nextCharge": "Volgend laadvenster",
    "lastCharge": "Laatste geplande laadvenster",
    "sourceUnavailable": "Onbeschikbare of ongeldige planningsbron",
    "bindTarget": "Toewijzen aan domein en asset",
    "bindNote": "Gebruik de exacte asset-ID van de eigenaar. Dit staat planning toe; het start of wijzigt geen planning.",
    "firstActions": "Eerste actie per tijdslot",
    "nativeManage": "Beheren in native Scheduler",
    "nativeScopeNote": "Geen goedgekeurd native planningstarget beschikbaar voor deze context.",
    "nativeScoped": "Schema's voor geselecteerde toestellen",
    "nativeScopedNote": "Gebruik de bestaande native Scheduler voor goedgekeurde targets. De toestelfilter is geen rechtencontrole: beheerders moeten het volledige schema controleren voordat ze wijzigen. Hernoem geen schema's met deze Scheduler-versie.",
    "nativeGroup": "Type toestelactie",
    "elapsedStart": "Verstreken geplande start",
    "knownPlans": "Bekende planningen",
    "knownAttention": "Bekende aandachtspunten",
    "sourceCount": "Onbeschikbare domeinen",
    "heroDescription": "Bekijk wat eraan komt, controleer bestaande planningen en beheer goedgekeurde schema's.",
    "heroAlt": "Gezin bekijkt de dagplanning in een lichte woonkeuken",
    "staleRefresh": "Vernieuw dit browsertabblad voordat je planningen wijzigt.",
    "configureTargets": "Toestemming voor toestellen beheren",
    "collapseTargets": "Toestemmingen verbergen",
    "searchTargets": "Zoek toestellen, domeinen of assets",
    "upcomingHeroDescription": "Bekijk geplande activiteiten per dag en bron.",
    "otherHeroDescription": "Bekijk gepauzeerde, afgeronde en onzekere planningen.",
    "settingsHeroDescription": "Bekijk native schema's en goedgekeurde toesteltoestemmingen.",
    "upcomingHeroAlt": "Ouder helpt een kind zich klaar te maken voor school",
    "otherHeroAlt": "Rustige avond thuis met een planner bij de haard",
    "settingsHeroAlt": "Kalendertablet in een gezellige thuiswerkplek",
    "editTarget": "Toestel bewerken",
    "targetRelationship": "Relatie",
    "saveTarget": "Opslaan",
    "existingTargets": "Bestaande doelen",
    "catalogLoading": "Apparaatgoedkeuringen laden",
    "catalogUnavailable": "Apparaatgoedkeuringen niet beschikbaar",
    "moreTargets": "meer doelen",
    "readTimeout": "Lezen duurt te lang. Vernieuw om opnieuw te proberen.",
    "nativeRecordUnavailable": "Deze planning heeft niet langer één passende goedgekeurde native editorgroep. Controleer de huidige toestellen en rechten vóór je native beheer opent."
  },
  "fr": {
    "planning": "Planning",
    "overview": "Aperçu",
    "upcoming": "À venir",
    "other": "Autres plans",
    "refresh": "Actualiser",
    "incomplete": "Les informations de planification sont incomplètes.",
    "disabled": "Carte indisponible. Activez l’option de l’intégration et actualisez.",
    "denied": "Connectez-vous pour consulter le planning.",
    "unavailable": "Planning indisponible.",
    "loading": "Chargement…",
    "empty": "Aucun plan",
    "scheduled": "Planifié",
    "running": "En cours",
    "paused": "En pause",
    "completed": "Terminé",
    "blocked": "Bloqué",
    "unknown": "Inconnu",
    "confirmed": "Confirmé",
    "estimated": "Estimé",
    "partial": "Partiel",
    "settings": "Paramètres",
    "enable": "Activer le planning",
    "pause": "Suspendre le planning",
    "confirm": "Confirmer",
    "cancel": "Annuler",
    "saved": "Enregistré et vérifié",
    "failed": "Modification non confirmée ; actualisez avant de réessayer",
    "actions": "Actions",
    "weekdays": "Jours",
    "timeslots": "Horaires",
    "targets": "Appareils",
    "deadline": "Échéance",
    "end": "Fin",
    "daily": "Tous les jours",
    "workday": "Jours ouvrés",
    "weekend": "Week-end",
    "mon": "Lundi",
    "tue": "Mardi",
    "wed": "Mercredi",
    "thu": "Jeudi",
    "fri": "Vendredi",
    "sat": "Samedi",
    "sun": "Dimanche",
    "detailsUnknown": "Détails de la programmation indisponibles",
    "authoring": "Paramètres de planification",
    "targetsTitle": "Appareils autorisés",
    "targetNote": "Autorisez les équipements pour les actions RHI contrôlées. Révoquer une autorisation n’arrête pas les plannings natifs existants.",
    "schedulerMissing": "Installez l’intégration Scheduler pour gérer les plannings.",
    "approve": "Autoriser la planification",
    "turn_on": "Activer",
    "press": "Appuyer",
    "turn_off": "Désactiver",
    "open_cover": "Ouvrir",
    "close_cover": "Fermer",
    "stop_cover": "Arrêter",
    "targetUnavailable": "Appareil indisponible",
    "today": "Aujourd’hui",
    "tomorrow": "Demain",
    "later": "Plus tard",
    "unassigned": "Non attribué",
    "assignContext": "Autoriser pour ce domaine",
    "input_boolean": "Assistants",
    "light": "Éclairage",
    "switch": "Interrupteurs",
    "cover": "Stores",
    "readOnlyTarget": "Lecture seule",
    "associateReadOnly": "Associer un planning existant (lecture seule)",
    "associateNote": "Associer à un équipement sans autoriser de commande ni de nouveau planning.",
    "semanticOwner": "Domaine",
    "semanticAsset": "ID équipement",
    "emptyIncomplete": "Aucun planning vérifié à afficher",
    "ownerNavigation": "Ouvrir l’équipement propriétaire",
    "nativeContext": "Utilisez l’administration native du foyer pour créer, modifier ou supprimer des plannings. Les commandes RHI contextuelles restent limitées à leur périmètre autorisé.",
    "allPlans": "Tous",
    "householdSettings": "Paramètres du foyer",
    "domainSettings": "Paramètres par domaine",
    "schedules": "Programmes",
    "comingUp": "À venir",
    "otherPlans": "Autres activités",
    "versionMismatch": "Versions module/backend différentes",
    "attention": "Attention requise",
    "unavailablePlan": "Indisponible",
    "nativeAdmin": "Administration native des plannings",
    "nativeAdminNote": "Gérez tous les plannings natifs via la carte Scheduler installée et ses permissions natives. Il s’agit de l’administration du foyer, pas d’une action RHI limitée à un domaine. Ne renommez pas les plannings dans cette TEST : la version actuelle de Scheduler peut faire disparaître le planning actif jusqu’au redémarrage de Home Assistant.",
    "nativeCardMissing": "Carte Scheduler indisponible. Chargez la carte native existante, puis rouvrez.",
    "plansCount": "plans",
    "onePlan": "plan",
    "next": "Suivant",
    "targetApprovals": "Autorisations",
    "assetPlans": "Plans des équipements",
    "ownerManaged": "Géré par le propriétaire",
    "householdHint": "Configuration globale du planning",
    "domainHint": "Plans et équipements autorisés",
    "nativeShort": "Gérer les plannings existants et nouveaux",
    "todayPlans": "Aujourd’hui",
    "tomorrowPlans": "Demain",
    "overdueDeadline": "Échéance dépassée",
    "outlook": "Prévision",
    "nextCharge": "Prochaine plage de recharge",
    "lastCharge": "Dernière plage de recharge prévue",
    "sourceUnavailable": "Source de planification indisponible ou invalide",
    "bindTarget": "Attribuer au domaine et à l’actif",
    "bindNote": "Utilisez l’identifiant exact de l’actif du propriétaire. Cela autorise la planification sans démarrer ni modifier de programme.",
    "firstActions": "Première action par créneau",
    "nativeManage": "Gérer dans Scheduler natif",
    "nativeScopeNote": "Aucune cible native approuvée pour ce contexte.",
    "nativeScoped": "Plannings des appareils sélectionnés",
    "nativeScopedNote": "Utilisez Scheduler natif pour les cibles approuvées. Son filtre n’est pas une permission : les administrateurs doivent vérifier le programme entier avant modification. Ne renommez pas les programmes avec cette version de Scheduler.",
    "nativeGroup": "Type d’action",
    "elapsedStart": "Début planifié dépassé",
    "knownPlans": "Plans connus",
    "knownAttention": "Points d’attention connus",
    "sourceCount": "Domaines indisponibles",
    "heroDescription": "Consultez les activités à venir, les plans existants et les programmes autorisés.",
    "heroAlt": "Une famille consulte le programme de la journée dans la cuisine",
    "staleRefresh": "Actualisez cet onglet avant de modifier les programmes.",
    "configureTargets": "Gérer les autorisations",
    "collapseTargets": "Masquer les autorisations",
    "searchTargets": "Rechercher des appareils, domaines ou équipements",
    "upcomingHeroDescription": "Consultez les plans à venir par jour et par source.",
    "otherHeroDescription": "Consultez les plans en pause, terminés ou incertains.",
    "settingsHeroDescription": "Consultez les programmations natives et les appareils autorisés.",
    "upcomingHeroAlt": "Un parent aide son enfant à se préparer pour l’école",
    "otherHeroAlt": "Une soirée calme à la maison avec un agenda près du foyer",
    "settingsHeroAlt": "Tablette avec calendrier dans un espace de travail à domicile",
    "editTarget": "Modifier l'appareil",
    "targetRelationship": "Relation",
    "saveTarget": "Enregistrer",
    "existingTargets": "Cibles existantes",
    "catalogLoading": "Chargement des autorisations",
    "catalogUnavailable": "Autorisations indisponibles",
    "moreTargets": "autres cibles",
    "readTimeout": "La lecture prend trop de temps. Actualisez pour réessayer.",
    "nativeRecordUnavailable": "Ce planning ne dispose plus d’un groupe d’édition natif approuvé correspondant. Vérifiez les appareils et les autorisations avant d’ouvrir la gestion native."
  }
};
const PLAN_URL=import.meta.url;
// Original, bundled decorative artwork. Native Scheduler data is never inferred from it.
// Domain styles are maintained in planning-card.css and bundled at build time.
class PlanningOverviewCard extends HTMLElement{
 static getStubConfig(){return {type:"custom:rhi-planning-overview-card"};}
 constructor() {
  super();
  this.attachShadow({mode: "open"});
  this.seq = 0;
  this.started = false;
  this.data = null;
  this.busy = false;
  this.page = "overview";
  this.nativeEditorGroup = 0;
  this.showTargetCatalog = false;
  this.targetQuery = "";
 }
 setConfig(config) {
  this.nativeNavigationNotice = false;
  this.clearNativeAdmin();
  this.nativeEditorGroup = 0;
  this.config = config || {};
  this.openPlanDetails = new Set();
  this.openTargetGroups = new Set();
  this.openDomains = new Set();
  this.openAssetGroups = new Set();
  this.showTargetCatalog = false;
  this.targetQuery = "";
  this.targetEdit = null;
  this.horizon = null;
  this.page = "overview";
  this.data = null;
  this.authoring = null;
  this.pending = null;
  this.busy = false;
  this.feedback = null;
  this.watchEntity = null;
  this.seq++;
  this.started = false;
  this.start();
 }
 set hass(hass) {
  const changed = this.h?.user?.id !== hass?.user?.id ||
    this.h?.user?.is_admin !== hass?.user?.is_admin;
  const prior = this.h?.states?.[this.watchEntity]?.last_updated;
  this.h = hass;
  if (changed) {
    this.nativeNavigationNotice = false;
    this.clearNativeAdmin();
    this.seq++;
    this.started = false;
    this.data = null;
    this.busy = false;
    this.pending = null;
    this.feedback = null;
    this.authoring = null;
    this.targetEdit = null;
    this.openTargetGroups = new Set();
    this.openDomains = new Set();
    this.openAssetGroups = new Set();
    this.watchEntity = null;
    if (!this.canAuthor()) this.page = "overview";
    this.start();
    return;
  }
  if (this.nativeAdminCard && this.nativeEditorAllowed()) this.nativeAdminCard.hass = hass;
  if (this.started && this.isConnected && this.watchEntity && !this.busy && !this.pending &&
      prior !== hass?.states?.[this.watchEntity]?.last_updated) {
    if (this.page === "authoring" && this.hasOpenBinding()) this.sourceRefreshDeferred = true;
    else void this.refresh(true);
  } else {
    this.start();
  }
 }
 connectedCallback(){this.start();}
 disconnectedCallback() {
  this.clearNativeAdmin();
  this.seq++;
  this.started = false;
  this.data = null;
  this.pending = null;
  this.authoring = null;
  this.targetEdit = null;
  this.busy = false;
  this.watchEntity = null;
 }
 getCardSize(){return 5;}
 start(){if(this.isConnected&&this.config&&this.h&&!this.started){this.started=true;void this.refresh();}}
 locale(){return this.h?.locale?.language||"en";}
 formatSiteDateTime(value){const zone=this.h?.config?.time_zone;if(!zone)return rhiUxFormatDateTime(value,{locale:this.locale()});if(value===undefined||value===null||value==="")return "—";const date=new Date(value);if(!Number.isFinite(date.valueOf()))return "—";try{return new Intl.DateTimeFormat(this.locale(),{dateStyle:"medium",timeStyle:"short",timeZone:zone}).format(date);}catch{return "—";}}
 t(key){return rhiUxTranslate(PLAN_COPY,key,{locale:this.locale(),fallback:PLAN_COPY.en[key]||PLAN_COPY.en.unknown});}
 async api(service, data = {}) {
  const result = await this.h.callWS({
    type: "call_service", domain: "rhi_planning", service,
    service_data: data, return_response: true,
  });
  return result.response;
 }
 readDeadline(request) {
  if (typeof globalThis.setTimeout !== "function") return request;
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = globalThis.setTimeout(() => reject(Error("read_timeout")), 30000);
  });
  return Promise.race([request, timeout]).finally(() => globalThis.clearTimeout?.(timer));
 }
 async available(seq) {
  const result = await this.readDeadline(fetch(PLAN_URL, {
    method: "HEAD", cache: "no-store", credentials: "same-origin",
  }));
  if (seq !== this.seq) return false;
  this.backendVersion = result.headers?.get?.("X-RHI-Version") || "";
  if (this.backendVersion && this.backendVersion !== PLAN_MODULE_VERSION) {
    this.clearNativeAdmin();
    this.pending = null;
    this.targetEdit = null;
  }
  if (!result.ok) throw Error("disabled");
  return true;
 }
 async read(seq, {forRefresh = false, onOverview} = {}) {
  if (!await this.available(seq)) return null;
  const scope = {};
  if (this.config?.asset_ids !== undefined) scope.asset_ids = this.config.asset_ids;
  if (this.config?.owner !== undefined) scope.owner = this.config.owner;
  if (this.page !== "authoring") {
    const data = await this.readDeadline(this.api("get_overview", scope));
    return seq === this.seq ? data : null;
  }
  const reduced = forRefresh && this.nativeAdminAllowed() && !this.showTargetCatalog;
  const catalog = this.readDeadline(this.api("get_authoring", {
    ...scope, ...(reduced ? {include_candidates: false} : {}),
  })).then(value => ({value}), error => ({error}));
  const overview = await this.readDeadline(this.api("get_overview", scope));
  if (seq !== this.seq) return null;
  onOverview?.(overview);
  const result = await catalog;
  if (seq !== this.seq) return null;
  if (result.error) return {targets: [], overview, catalogError: true};
  return {...result.value, targets: result.value.targets || [], overview};
 }
 hasOpenBinding(){return !!this.targetEdit;}
 setAuthoring(data) {
  const previous = this.nativeEditorGroups();
  const selected = previous[this.nativeEditorGroup];
  this.authoring = data;
  this.data = data.overview;
  const current = this.nativeEditorGroups();
  const index = selected
    ? current.findIndex(group => group.owner === selected.owner && group.domain === selected.domain)
    : -1;
  this.nativeEditorGroup = index < 0 ? 0 : index;
  // Preserve the connected native card for unrelated group changes. Its
  // selector is refreshed by replaceMarkup; a changed selected group is stale.
  if (!this.nativeAdminAllowed() && selected &&
      (index < 0 || JSON.stringify(selected.config) !== JSON.stringify(current[index].config))) {
    this.clearNativeAdmin();
  }
  if (!data.scheduler_available) this.clearNativeAdmin();
 }
 async refresh(quiet = false) {
  // Preserve a resident's current edit and coalesce concurrent invalidations.
  if (quiet && (this.hasOpenBinding() || this.pending || this.busy)) {
    this.sourceRefreshDeferred = true;
    return;
  }
  if (quiet && this.readingSeq === this.seq) {
    this.queuedQuiet = true;
    return;
  }
  this.targetEdit = null;
  this.sourceRefreshDeferred = false;
  if (this.page === "authoring" && this.nativeAdminFold?.open && this.authoring && this.nativeEditorAllowed()) {
    quiet = true;
  }
  const seq = ++this.seq;
  this.queuedQuiet = false;
  if (!quiet) {
    this.data = null;
    this.pending = null;
    this.authoring = null;
  }
  if (!this.h?.user?.id) {
    this.data = null;
    this.authoring = null;
    this.render("denied");
    return;
  }
  if (this.page === "authoring" && !this.canAuthor()) this.page = "overview";
  this.readingSeq = seq;
  if (!quiet || !this.data) this.render("loading");
  try {
    const data = await this.read(seq, {
      forRefresh: true,
      onOverview: overview => {
        if (seq !== this.seq || this.page !== "authoring") return;
        this.authoring = {
          ...(this.authoring || {targets: []}), overview, catalogPending: true, catalogError: false,
        };
        this.data = overview;
        this.watchEntity = overview.status_entity_id || null;
        this.render();
      },
    });
    if (data && seq === this.seq) {
      if (this.page === "authoring") this.setAuthoring(data);
      else this.data = data;
      this.watchEntity = this.data?.status_entity_id || null;
      this.render();
    }
  } catch (error) {
    if (seq === this.seq) {
      this.data = null;
      this.authoring = null;
      if (error.message === "read_timeout") this.queuedQuiet = false;
      this.render(error.message === "disabled" ? "disabled" :
        error.message === "read_timeout" ? "readTimeout" : "unavailable");
    }
  } finally {
    if (this.readingSeq === seq) {
      this.readingSeq = null;
      const queued = this.queuedQuiet;
      this.queuedQuiet = false;
      if (seq === this.seq && queued && this.isConnected && this.h?.user?.id &&
          !this.busy && !this.pending && !this.hasOpenBinding()) void this.refresh(true);
    }
  }
 }
 facts(row) {
  const t = key => this.t(key);
  const facts = [{label: t(row.status), value: t(row.quality)}];
  if (row.end_at) facts.push({label: t("end"), value: this.formatSiteDateTime(row.end_at)});
  if (row.deadline) facts.push({label: t("deadline"), value: this.formatSiteDateTime(row.deadline)});
  for (const [key, label] of [
    ["outlook", "outlook"], ["next_charge", "nextCharge"], ["last_planned_charge", "lastCharge"],
  ]) {
    if (typeof row[key] === "string" && row[key]) facts.push({label: t(label), value: row[key]});
  }
  if (row.identity_namespace === "ha_scheduler") {
    const detail = row.native_details;
    if (detail) {
      facts.push(
        {label: t("weekdays"), value: detail.weekdays.map(t).join(", ")},
        {label: t("timeslots"), value: detail.timeslots.join(" · ")},
        {label: t("targets"), value: detail.targets.map(x => x || t("unknown")).join(" · ") || "—"},
      );
      if (Array.isArray(detail.first_actions) && detail.first_actions.length === detail.timeslots.length) {
        facts.push({
          label: t("firstActions"),
          value: detail.first_actions.map((action, i) =>
            detail.timeslots[i] + " · " + this.nativeActionLabel(action)).join(" / "),
        });
      }
    } else {
      facts.push({label: t("weekdays"), value: t("detailsUnknown")});
    }
  }
  return facts;
 }
 nativeActionLabel(service) {
  if (typeof service !== "string") return "";
  const action = service.split(".").at(-1);
  return ["turn_on", "turn_off", "open_cover", "close_cover", "stop_cover", "press"].includes(action)
    ? this.t(action) : service;
 }
 ownerRoute(row) {
  if(!row||!["owner","read_only","native"].includes(row.management)||row.owner==="unassigned")return "";
  const assets=row.management==="native"?(row.identity_namespace==="ha_scheduler"?row.navigation_asset_ids:null):row.asset_ids;
  if(!Array.isArray(assets))return "";
  const selected=this.config?.asset_ids;
  const id=assets.length===1?assets[0]:Array.isArray(selected)&&selected.length===1&&assets.includes(selected[0])?selected[0]:null;
  if(!id)return "";
  const path=rhiUxResolveDomainAssetNavigation(row.owner,id);
  return typeof path==="string"&&/^\/(?![\/])/.test(path)&&!/[\\\u0000-\u001f\u007f]/.test(path)?path:"";
 }
 rowActions(row,group,index) {
  const actions=[];
  if(row.can_set_enabled&&this.canAuthor())actions.push({
    label:this.t(row.enabled?"pause":"enable"),icon:row.enabled?"mdi:pause":"mdi:play",target:group+":"+index,enabled:!this.busy
  });
  if(this.ownerRoute(row))actions.push({
    label:this.t("ownerNavigation"),target:"owner:"+group+":"+index,enabled:!this.busy
  });
  if(this.page!=="authoring"&&this.canAuthor()&&row.identity_namespace==="ha_scheduler"&&row.management==="native"&&(this.nativeAdminAllowed()||(this.canReviewNativeRecord(row)&&row.owner===this.config?.owner)))actions.push({
    label:this.t("nativeManage"),target:this.nativeAdminAllowed()?"native-admin":"native-record:"+group+":"+index,enabled:!this.busy
  });
  return rhiUxQuickActionBar({
    label:this.t("actions"),actions
  });
 }
 canAuthor() {
  const owner = this.config?.owner;
  const assets = this.config?.asset_ids;
  const household = owner === undefined && assets === undefined;
  const scoped = typeof owner === "string" && owner.trim() && owner !== "unassigned" &&
    Array.isArray(assets) && assets.length > 0 &&
    assets.every(asset => typeof asset === "string" && asset.trim()) &&
    new Set(assets).size === assets.length;
  return (!this.backendVersion || this.backendVersion === PLAN_MODULE_VERSION) &&
    this.h?.user?.is_admin === true && this.config?.read_only !== true && (household || scoped);
 }
 nativeAdminAllowed(){return this.canAuthor()&&this.config?.owner===undefined&&this.config?.asset_ids===undefined;}
 nativeEditorGroups(){
  const owner=this.config?.owner,assets=this.config?.asset_ids;
  if(!this.canAuthor()||typeof owner!=="string"||!owner.trim()||owner==="unassigned"||!Array.isArray(assets)||!assets.length)return [];
  // The backend alone qualifies owner, exact registry IDs and native actions.
  return (this.authoring?.editor_groups||[]).filter(group=>group?.owner===owner&&group?.config?.type==="custom:scheduler-card"&&group.config.discover_existing===false&&Array.isArray(group.config.include)&&group.config.include.length>0);
 }
 nativeScopedAllowed(){return this.authoring?.scheduler_available===true&&this.nativeEditorGroups().length>0;}
 nativeEditorAllowed(){return this.nativeAdminAllowed()||this.nativeScopedAllowed();}
 nativeEditorConfig(){
  if(this.nativeAdminAllowed())return {type:"custom:scheduler-card",title:false,discover_existing:true,sort_by:["state","relative-time"],display_options:{primary_info:["{name}","{entity}: {action}"],secondary_info:["{days} · {time} · {relative-time}"],icon:"entity"}};
  return this.nativeScopedAllowed()?this.nativeEditorGroups()[this.nativeEditorGroup]?.config||null:null;
 }
 clearNativeAdmin(){this.nativeAdminCard?.remove();this.nativeAdminCard=null;this.nativeAdminFold=null;this.nativeAdminConfig=null;}
 nativeAdminLive(fold){const config=this.nativeEditorConfig();return fold?.isConnected&&fold===this.nativeAdminFold&&fold.open&&this.nativeEditorAllowed()&&config&&(!this.nativeAdminCard||this.nativeAdminConfig===JSON.stringify(config))&&this.page==="authoring"&&this.authoring?.scheduler_available;}
 mountNativeAdmin(fold){
  if(this.authoring?.catalogPending||this.authoring?.catalogError||!this.nativeAdminLive(fold))return;
  const host=fold.querySelector("[data-native-host]");if(!host||this.nativeAdminCard?.parentElement===host)return;
  if(!customElements.get("scheduler-card")){
   host.textContent=this.t("nativeCardMissing");
   // Resource loading can finish after the Planning card was connected.
   if(this.waitingNativeFold!==fold){this.waitingNativeFold=fold;customElements.whenDefined("scheduler-card").then(()=>{if(this.waitingNativeFold===fold)this.waitingNativeFold=null;if(this.nativeAdminLive(fold))this.mountNativeAdmin(fold);});}
   return;
  }
  try{const config=this.nativeEditorConfig(),native=document.createElement("scheduler-card");native.setConfig(config);native.hass=this.h;host.replaceChildren(native);this.nativeAdminCard=native;this.nativeAdminConfig=JSON.stringify(config);}catch{host.textContent=this.t("nativeCardMissing");}
 }
 replaceMarkup(markup,preserve){
  // Keep the connected native disclosure (and its native editor instance)
  // while replacing only its surrounding Planning markup. No reparenting
  // or private Scheduler API; other views retain the ordinary render path.
  if(preserve&&this.nativeAdminLive(this.nativeAdminFold)){
   const template=document.createElement("template");template.innerHTML=markup;
   let current=this.nativeAdminFold.parentElement,next=template.content.querySelector("[data-native-admin]");
   const pairs=[];
   while(current&&next&&current.nodeName===next.nodeName&&current!==this.shadowRoot){
    const parent=current.parentNode,newParent=next.parentNode;
    if(!parent||!newParent||parent.nodeName!==newParent.nodeName)break;
    pairs.push([current,next,parent,newParent]);
    current=parent;next=newParent;
   }
   if(current===this.shadowRoot&&next===template.content){
    // Update only the contextual group selector, not the connected editor.
    const oldLabel=this.nativeAdminFold.querySelector("[data-native-group-label]"),newLabel=template.content.querySelector("[data-native-group-label]");
    if(oldLabel&&newLabel){const oldSelect=oldLabel.querySelector("select"),newSelect=newLabel.querySelector("select");if(oldSelect&&newSelect){oldLabel.hidden=newLabel.hidden;oldSelect.innerHTML=newSelect.innerHTML;oldSelect.disabled=newSelect.disabled;oldSelect.value=String(this.nativeEditorGroup);}}
    for(const [oldNode,newNode,parent,newParent] of pairs){
     const siblings=[...newParent.childNodes],index=siblings.indexOf(newNode);
     for(const child of [...parent.childNodes])if(child!==oldNode)child.remove();
     oldNode.before(...siblings.slice(0,index));oldNode.after(...siblings.slice(index+1));
    }
    return;
   }
  }
  this.clearNativeAdmin();this.shadowRoot.innerHTML=markup;
 }
 bindNativeAdmin(){
  const fold=this.shadowRoot.querySelector("[data-native-admin] > details");if(!fold)return;if(fold===this.nativeAdminFold){if(fold.open)this.mountNativeAdmin(fold);return;}
  this.nativeAdminFold=fold;
  fold.querySelector("[data-native-group]")?.addEventListener("change",event=>{if(this.authoring?.catalogPending||this.authoring?.catalogError)return;const index=Number(event.target.value);if(!Number.isInteger(index)||index<0||index>=this.nativeEditorGroups().length)return;this.nativeEditorGroup=index;this.nativeAdminCard?.remove();this.nativeAdminCard=null;if(fold.open)this.mountNativeAdmin(fold);});
  fold.addEventListener("toggle",()=>{if(fold!==this.nativeAdminFold||!fold.isConnected)return;if(fold.open)this.mountNativeAdmin(fold);else{this.clearNativeAdmin();if(this.page==="authoring")void this.refresh(true);}});
 }
 pages(){return ["overview","upcoming","other",...(this.canAuthor()?["authoring"]:[])];}
 planAttention(rows) {
  const count=predicate=>rows.filter(predicate).length;
  return [["blocked",count(row=>row.status==="blocked")],["unknown",count(row=>row.status==="unknown"||row.quality==="unknown")],
  ["unavailablePlan",count(row=>row.quality==="unavailable")],["partial",count(row=>row.quality==="partial")],["overdueDeadline",
  count(row=>this.isOverdue(row))],["elapsedStart",count(row=>row.start_elapsed===true)]].filter(([,n])=>n>0).map(([key,n])=>n+
  " · "+this.t(key)).join(" / ");
 }
 sourceHealth(data){const owners=Array.isArray(data?.unavailable_owners)?data.unavailable_owners:[];return owners.length?rhiUxState({title:this.t("sourceUnavailable"),detail:owners.map(owner=>this.domainTitle(owner)).join(" · "),state:"attention"}):"";}
 domainTitle(owner){return !owner||owner==="unassigned"?this.t("unassigned"):String(owner).split(/[_\s-]+/).filter(Boolean).map(word=>word[0].toUpperCase()+word.slice(1)).join(" ");}
 assetDisclosure(identity,title,summary,body,forceOpen=false){return '<div data-plan-asset-fold="'+rhiUxEscape(identity)+'">'+rhiUxAssetDisclosure({title,summary,content:body,open:forceOpen||this.openAssetGroups?.has(identity)===true})+'</div>';}
 targetGroups(rows,render,overview=null) {
  const t=k=>this.t(k),groups=new Map(),bucket=owner=>{
    if(!groups.has(owner))groups.set(owner,{
      targets:[],plans:[]
    });
    return groups.get(owner);
  };
  for(const [i,row] of rows.entries())bucket(row.owner||"unassigned").targets.push([row,i]);
  for(const group of ["upcoming","other"])for(const [index,row] of (overview?.[group]||[]).entries())bucket(row.owner||"unassigned").plans.push({
    row,group,index
  });
  const contents=({
    targets,plans
  },owner)=>{
    const assets=new Map(),get=ids=>{
      const key=JSON.stringify([...new Set(ids)].sort());
      if(!assets.has(key))assets.set(key,{
        targets:[],plans:[],labels:[]
      });
      return assets.get(key);
    };
    for(const item of targets){
      const [row]=item,b=get(row.asset_id?[row.asset_id]:[]);
      b.targets.push(item);
      if(row.label&&!b.labels.includes(row.label))b.labels.push(row.label);
    }
    for(const item of plans)get(item.row.asset_ids||[]).plans.push(item);
    const section=(kind,title,content)=>content?'<div data-plan-'+kind+'><h4>'+rhiUxEscape(t(title))+'</h4>'+content+'</div>':"";
    const grouped=(kind,items,asset,key,body)=>{
      if(!items.length)return "";
      const label=this.compactTargets(asset.labels)||this.compactTargets(asset.plans[0]?.row.native_details?.targets)||JSON.parse(key).join(" · ")||t(kind==="targets"?"targetApprovals":"assetPlans"),
      identity=JSON.stringify(["settings",owner,kind,key]),editing=kind==="targets"&&items.some(([row])=>row.target_id===this.targetEdit?.targetId);
      return '<div data-asset-set="'+rhiUxEscape(key)+'">'+(items.length>1?this.assetDisclosure(identity,label,String(items.length),
      body,editing):body)+'</div>';
    };
    const buckets=[...assets];
    return section("schedules","assetPlans",buckets.map(([key,asset])=>grouped("schedules",asset.plans,asset,key,asset.plans.map(({
      row,group,index
    })=>this.planRow(row,group,index)).join(""))).join(""))+section("targets","targetApprovals",buckets.map(([key,asset])=>grouped("targets",
    asset.targets,asset,key,asset.targets.map(([row,i])=>'<div data-target-row data-target-label="'+rhiUxEscape([row.label,row.owner,
    row.asset_id,row.target_id].filter(Boolean).join(" ").toLowerCase())+'">'+render(row,i)+'</div>').join(""))).join(""));
  };
  if(this.config?.owner!==undefined)return contents({
    targets:[...rows.entries()].map(([i,row])=>[row,i]),plans:[...groups.values()].flatMap(g=>g.plans)
  },this.config.owner);
  return [...groups].map(([owner,items])=>{
    const count=items.targets.filter(([row])=>row.approved).length,subtitle=[items.targets.length?t("targetApprovals"):"",items.plans.length?t("schedules"):""].filter(Boolean).join(" · "),
    attention=this.planAttention(items.plans.map(item=>item.row)),value=[items.targets.length?count+"/"+items.targets.length+
    " · "+t("approve"):"",items.plans.length?items.plans.length+" · "+t("schedules"):"",attention].filter(Boolean).join(" · ");
    return '<div data-target-owner="'+rhiUxEscape(owner)+'">'+rhiUxAssetDisclosure({
      title:this.domainTitle(owner),icon:rhiUxDomainIcon(owner),subtitle,value,severity:attention?"warning":"",content:contents(items,
      owner),open:this.openTargetGroups?.has(owner)===true||this.openDomains?.has(owner)===true
    })+'</div>';
  }).join("");
 }

 shortTime(row,includeDay=true) {
  if(!row?.start_at)return "";
  const date=new Date(row.start_at);
  if(!Number.isFinite(date.valueOf()))return "";
  try{
    const zone=this.h?.config?.time_zone,options={
      hour:"2-digit",minute:"2-digit",hour12:false,...(zone?{
        timeZone:zone
      }:{
      })
    };
    const time=new Intl.DateTimeFormat(this.locale(),options).format(date);
    return row.horizon==="today"||row.horizon==="tomorrow"?(includeDay?this.t(row.horizon)+" ":"")+time:row.horizon==="later"?new Intl.DateTimeFormat(this.locale(),
    {
      ...options,month:"short",day:"numeric"
    }).format(date):this.formatSiteDateTime(row.start_at);
  }
  catch{
    return this.formatSiteDateTime(row.start_at);
  }
 }
 deadlineEvidence(row){const due=(this.page==="authoring"?this.authoring?.overview:this.data)?.summary?.next_due;return due?.time_kind==="deadline"&&due.owner===row.owner&&due.identity_namespace===row.identity_namespace&&due.plan_id===row.plan_id?due:null;}
 isOverdue(row){return typeof row.deadline_overdue==="boolean"?row.deadline_overdue:this.deadlineEvidence(row)?.overdue===true;}
 planTime(row) {
  const start=this.shortTime(row),qualifiedDeadline=row.deadline&&["owner","read_only"].includes(row.management)&&["scheduled",
  "running","blocked"].includes(row.status)&&["confirmed","estimated","partial"].includes(row.quality);
  if(qualifiedDeadline&&(this.isOverdue(row)||!start||row.status!=="scheduled"))return this.t(this.isOverdue(row)?"overdueDeadline":"deadline")+
  " · "+this.formatSiteDateTime(row.deadline);
  return row.start_elapsed===true&&start?this.t("elapsedStart")+" · "+start:start;
 }
 planCount(n){return n+" "+this.t(n===1?"onePlan":"plansCount");}
 sectionTitle(title,subtitle,icon){return '<div class="planning-section-title"><ha-icon icon="'+rhiUxEscape(icon)+'"></ha-icon><div><h3>'+rhiUxEscape(this.t(title))+'</h3><small>'+rhiUxEscape(this.t(subtitle))+'</small></div></div>';}
 compactTargets(values){const names=(values||[]).filter(Boolean);return names.slice(0,2).join(" · ")+(names.length>2?" · +"+(names.length-2)+" "+this.t("moreTargets"):"");}
 planRow(row,group,index) {
  const t=k=>this.t(k),key=JSON.stringify([row.identity_namespace,row.owner,row.plan_id]),when=this.planTime(row),status=t(row.status),
  quality=t(row.quality),target=this.compactTargets(row.native_details?.targets)||((["owner","read_only"].includes(row.management))?(row.outlook||t("ownerManaged")):""),
  title=rhiUxEscape(row.title);
  return '<div data-plan-detail="'+rhiUxEscape(key)+'"><details class="rhiUxAssetDisclosure"'+(this.openPlanDetails?.has(key)?' open':'')+
  '><summary><span class="planning-plan-title"><ha-icon icon="'+rhiUxEscape(rhiUxDomainIcon(row.owner))+'"></ha-icon><span><strong>'+
  title+'</strong>'+(target?'<small>'+rhiUxEscape(target)+'</small>':"")+'</span></span><span class="planning-plan-meta">'+
  (when?'<span>'+rhiUxEscape(when)+'</span>':"")+'<span class="planning-plan-state" data-status="'+rhiUxEscape(row.status)+
  '" title="'+rhiUxEscape(quality)+'">'+rhiUxEscape(status)+'</span>'+(row.quality!=="confirmed"?'<small>'+rhiUxEscape(quality)+
  '</small>':"")+'</span></summary><div>'+rhiUxAssetFactGrid(this.facts(row))+'</div></details>'+this.rowActions(row,group,index)+
  '</div>';
 }
 renderAuthoring() {
  const t=k=>this.t(k);
  const a=this.authoring,limited=a.targets_complete===false,transition=a.targets_complete!==undefined&&this.nativeAdminAllowed()&&this.showTargetCatalog===limited,
  hideLegacy=a.targets.length>32&&!this.showTargetCatalog&&!limited;
  let content=this.sourceHealth(a.overview)+this.sectionTitle("householdSettings","householdHint","mdi:cog-outline")+
  (this.nativeEditorAllowed()&&a.scheduler_available?'<div data-native-admin>'+rhiUxAssetDisclosure({
    title:t(this.nativeAdminAllowed()?"nativeAdmin":"nativeScoped"),icon:"mdi:calendar-outline",subtitle:t("nativeShort"),content:'<p>'+
    rhiUxEscape(t(this.nativeAdminAllowed()?"nativeAdminNote":"nativeScopedNote"))+'</p>'+(this.nativeScopedAllowed()?'<label data-native-group-label'+
    (this.nativeEditorGroups().length>1?"":" hidden")+'>'+rhiUxEscape(t("nativeGroup"))+' <select data-native-group'+(a.catalogPending||a.catalogError?" disabled":"")+
    '>'+this.nativeEditorGroups().map((group,i)=>'<option value="'+i+'" '+(i===this.nativeEditorGroup?"selected":"")+'>'+
    rhiUxEscape(group.owner+" · "+group.domain)+'</option>').join("")+'</select></label>':"")+'<div data-native-host></div>'
  })+'</div>':"")+this.sectionTitle("domainSettings","domainHint","mdi:layers-outline")+(a.targets.length&&!hideLegacy?'<p class="planning-target-note">'+
  rhiUxEscape(t("targetNote"))+'</p>':"")+((limited||a.targets.length>32||this.showTargetCatalog)&&!a.catalogPending&&!a.catalogError?'<div data-target-catalog><button type="button" data-nav="target-catalog">'+
  rhiUxEscape(t(this.showTargetCatalog?"collapseTargets":"configureTargets"))+'</button><small>'+a.targets.filter(row=>row.approved).length+
  ' / '+a.targets.length+(limited?' · '+rhiUxEscape(t("existingTargets")):"")+'</small>'+(transition?'<p role="status">'+
  rhiUxEscape(t("catalogLoading"))+'</p>':"")+'</div>':"")+((a.targets.length>12)&&!hideLegacy?'<label data-target-search-label>'+
  rhiUxEscape(t("searchTargets"))+'<input type="search" data-target-search value="'+rhiUxEscape(this.targetQuery)+'"></label>':"")+
  '<div class="plan-list">'+this.targetGroups(hideLegacy?[]:a.targets,(row,i)=>row.read_only?'<p>'+rhiUxEscape((row.label||t("targetUnavailable"))+
  " · "+t("readOnlyTarget")+" · "+row.owner+" / "+row.asset_id)+'</p>':'<label><input type="checkbox" data-target="'+
  i+'" '+(row.approved?"checked":"")+' '+(!this.canChangeTarget(row,!row.approved)||this.busy||this.targetEdit?"disabled":"")+
  '>'+rhiUxEscape((row.label||t("targetUnavailable"))+" · "+t("approve"))+'</label>'+((this.config?.owner&&row.owner==="unassigned"&&row.approved&&row.available)?'<button data-assign="'+
  i+'" type="button" class="rhiUxQuickAction" '+(this.targetEdit?"disabled":"")+'>'+rhiUxEscape(t("assignContext"))+
  '</button>':"")+this.targetRelationship(row,i),a.overview)+'</div>';
  if(a.overview?.complete===false)content+=rhiUxState({
    title:t("incomplete"),state:"attention"
  });
  if(a.catalogPending||a.catalogError)content+=rhiUxState({
    state:a.catalogPending?"loading":"unavailable",title:t(a.catalogPending?"catalogLoading":"catalogUnavailable")
  })+(a.catalogError?this.buttonRefresh():"");
  else if(!a.scheduler_available)content+=rhiUxState({
    state:"unavailable",title:t("schedulerMissing")
  });
  else if(!this.nativeEditorAllowed()&&a.editor_groups?.length)content+=rhiUxState({
    state:"attention",title:t("nativeScopeNote")
  });
  return content;
 }
 renderOverview(filters) {
  const t=k=>this.t(k);
  const summary=this.data.summary||{
  },next=summary.next_activity,due=summary.next_due,all=[...(this.data.upcoming||[]),...(this.data.other||[])],count=h=>all.filter(row=>row.horizon===h&&row.status==="scheduled").length,
  attention=all.filter(row=>this.planAttention([row])).length,unavailable=Array.isArray(this.data.unavailable_owners)?this.data.unavailable_owners.length:0,
  knownCount=h=>this.data.complete||count(h)>0?count(h):"—",attentionDetailText=[!this.data.complete?t("knownAttention"):"",
  unavailable?String(unavailable)+" · "+t("sourceCount"):""].filter(Boolean).join(" · ");
  const kpi=(label,value,cls="",detail="")=>'<div class="rhiUxAssetFact '+cls+'"><small>'+rhiUxEscape(label)+'</small><b>'+
  rhiUxEscape(String(value))+'</b>'+(detail?'<span>'+rhiUxEscape(detail)+'</span>':"")+'</div>';
  const dueDeadline=due?.time_kind==="deadline"&&due?.at;
  let content='<div class="planning-kpis">'+(dueDeadline?kpi(t(due.overdue?"overdueDeadline":"deadline"),this.formatSiteDateTime(due.at),
  "planning-coming"+(due.overdue?" planning-attention":""),due.title||""):kpi(t("comingUp"),next?.start_at?this.shortTime(all.find(row=>row.plan_id===next.plan_id&&row.identity_namespace===next.identity_namespace&&row.owner===next.owner)||next):next?.title||"—",
  "planning-coming",next?.title||""))+kpi(t("todayPlans"),knownCount("today"),"",!this.data.complete?t("knownPlans"):"")+
  kpi(t("tomorrowPlans"),knownCount("tomorrow"),"",!this.data.complete?t("knownPlans"):"")+kpi(t("later"),knownCount("later"),
  "",!this.data.complete?t("knownPlans"):"")+kpi(t("attention"),attention+unavailable||(!this.data.complete?"—":0),"planning-attention",
  attentionDetailText)+'</div>'+filters;
  const groups=new Map(),attentionGroups=new Map();
  for(const group of ["upcoming","other"]){
    for(const [index,row] of (this.data[group]||[]).entries()){
      const owner=row.owner||"unassigned",visible=(this.page==="overview"||this.page===group)&&(!this.horizon||row.horizon===this.horizon);
      if(!visible||this.config?.owner!==undefined){
        if(!attentionGroups.has(owner))attentionGroups.set(owner,[]);
        attentionGroups.get(owner).push(row);
      }
      if(!visible)continue;
      if(!groups.has(owner))groups.set(owner,[]);
      groups.get(owner).push({
        row,group,index
      });
    }
  }
  const attentionDetail=[...attentionGroups].map(([owner,rows])=>[this.domainTitle(owner),this.planAttention(rows)]).filter(([,
  attention])=>attention).map(([owner,attention])=>owner+": "+attention).join(" · ");
  if(!this.data.complete)content+=rhiUxState({
    title:t("incomplete"),state:"attention"
  });
  content+=this.sourceHealth(this.data);
  if(attentionDetail)content+=rhiUxState({
    title:t("attention"),detail:attentionDetail,state:"attention"
  });
  const render=items=>{
    const sections=new Map();
    for(const item of items){
      const row=item.row;
      const section=row.status==="paused"?"paused":row.status==="running"||row.status==="completed"||row.status==="blocked"?row.status:row.horizon||"unknown";
      if(!sections.has(section))sections.set(section,[]);
      sections.get(section).push(item);
    }
    return ["today","tomorrow","later","running","blocked","paused","unknown","completed"].filter(section=>sections.has(section)).map(section=>'<section data-plan-section="'+
    section+'"><h4>'+rhiUxEscape(t(section))+'</h4>'+renderAssets(sections.get(section),section)+'</section>').join("");
  };
  const renderAssets=(items,section)=>{
    const buckets=new Map();
    for(const item of items){
      const key=JSON.stringify([...(item.row.asset_ids||[])].sort());
      if(!buckets.has(key))buckets.set(key,[]);
      buckets.get(key).push(item);
    }
    return [...buckets].map(([key,rows])=>{
      const body=rows.map(({
        row,group,index
      })=>this.planRow(row,group,index)).join("");
      return rows.length>1?this.assetDisclosure(JSON.stringify(["overview",rows[0].row.owner,section,key]),this.compactTargets(rows[0].row.native_details?.targets)||JSON.parse(key).join(" · ")||t("schedules"),
      String(rows.length),body):body;
    }).join("");
  };
  content+='<div class="plan-list">'+([...groups].length?[...groups].sort(([,a],[,b])=>{
    const rank=items=>Math.min(...items.map(({
      row,group
    })=>group==="upcoming"&&row.start_at&&Number.isFinite(Date.parse(row.start_at))?Date.parse(row.start_at):Infinity));
    const ar=rank(a),br=rank(b);
    return ar===br?0:ar<br?-1:1;
  }).map(([owner,items])=>{
    const first=items[0].row,when=this.planTime(first)||t(first.status),label=first.title+(first.horizon?" · "+t(first.horizon):""),
    attention=this.planAttention(items.map(item=>item.row));
    return this.config?.owner!==undefined?render(items):'<div data-plan-owner="'+rhiUxEscape(owner)+'">'+rhiUxAssetDisclosure({
      title:this.domainTitle(owner),icon:rhiUxDomainIcon(owner),subtitle:attention?label+" · "+when:label,value:attention?(this.planCount(items.length)+
      " · "+attention):(when+" · "+this.planCount(items.length)),severity:attention?"warning":"",content:render(items),open:this.openDomains?.has(owner)===true
    })+'</div>';
  }).join(""):rhiUxState({
    title:t(this.data.complete?"empty":"emptyIncomplete"),state:this.data.complete?"empty":"attention"
  }))+'</div>';
  return content;
 }
 render(message) {
  const assetFolds=[...this.shadowRoot.querySelectorAll("[data-plan-asset-fold]")];
  if(assetFolds.length){
    const open=new Set(this.openAssetGroups||[]);
    for(const el of assetFolds){
      if(el.querySelector("details")?.open)open.add(el.dataset.planAssetFold);
      else open.delete(el.dataset.planAssetFold);
    }
    this.openAssetGroups=open;
  }
  const domainFolds=[...this.shadowRoot.querySelectorAll("[data-plan-owner]")];
  if(domainFolds.length){
    const open=new Set(this.openDomains||[]);
    for(const el of domainFolds){
      if(el.querySelector("details")?.open)open.add(el.dataset.planOwner);
      else open.delete(el.dataset.planOwner);
    }
    this.openDomains=open;
  }
  const targetFolds=[...this.shadowRoot.querySelectorAll("[data-target-owner]")];
  if(targetFolds.length){
    this.openTargetGroups=new Set(targetFolds.filter(el=>el.querySelector("details")?.open).map(el=>el.dataset.targetOwner));
    this.openDomains=new Set(this.openTargetGroups);
  }
  const folds=[...this.shadowRoot.querySelectorAll("[data-plan-detail]")];
  if(folds.length)this.openPlanDetails=new Set(folds.filter(el=>el.querySelector("details")?.open).map(el=>el.dataset.planDetail));
  const t=k=>this.t(k),pages=this.pages();
  const shell=rhiUxDomainShell({
    compact:false,domain:t("planning"),modules:[{
      id:"planning",label:t("planning"),items:pages.filter(id=>["overview","authoring"].includes(id)).map(id=>({
        id,label:t(id==="authoring"?"settings":id),target:id
      }))
    }],activeModule:"planning",activeItem:this.page==="authoring"?"authoring":"overview"
  }).replace('<div class="rhiUxCompactIdentity">','<div class="rhiUxCompactIdentity"><ha-icon icon="mdi:calendar-outline"></ha-icon>');
  const filters=this.page==="authoring"?"":rhiUxContextBar({
    label:"",controls:[{
      label:t("allPlans"),target:"overview",pressed:this.page==="overview"&&!this.horizon
    },...["today","tomorrow","later"].map(h=>({
      label:t(h),target:"horizon:"+h,pressed:this.horizon===h
    })),{
      label:t("other"),target:"other",pressed:this.page==="other"
    }]
  });
  let content="";

 if(message)content=rhiUxState({title:t(message),state:message==="loading"?"loading":"unavailable"});
 else if(this.page==="authoring"&&this.authoring) content=this.renderAuthoring();
 else if(this.data) content=this.renderOverview(filters);
 if(this.nativeNavigationNotice&&this.page==="authoring")content=rhiUxState({state:"attention",title:t("nativeRecordUnavailable")})+content;
 if(this.backendVersion&&this.backendVersion!==PLAN_MODULE_VERSION)content=rhiUxState({state:"attention",title:t("versionMismatch"),detail:t("staleRefresh")})+content;
 if(!message&&this.pending)content=rhiUxAssetCardShell({identity:rhiUxAssetIdentity({title:this.pending.title,subtitle:[t(this.pending.enabled?"enable":"pause"),...(this.pending.reviewTargets||[]).map(label=>label||t("unknown"))].join(" · ")}),actions:rhiUxQuickActionBar({label:t("actions"),actions:[{label:t("confirm"),target:"confirm",enabled:!this.busy},{label:t("cancel"),target:"cancel",enabled:!this.busy}]})})+content;
 const feedback=this.feedback?rhiUxWriteFeedback({state:this.feedback==="saved"?"success":"error",message:t(this.feedback)}):"";
  const heroPage={
    overview:["planning","heroDescription","heroAlt"],upcoming:["upcoming","upcomingHeroDescription","upcomingHeroAlt"],other:["other",
    "otherHeroDescription","otherHeroAlt"],authoring:["settings","settingsHeroDescription","settingsHeroAlt"]
  }
  [this.page]||["planning","heroDescription","heroAlt"];
  const heroImage={
    overview:"planning-overview.webp",upcoming:"planning-upcoming.webp",other:"planning-other.webp",authoring:"planning-authoring.webp"
  }
  [this.page]||"planning-overview.webp";
  const markup='<style>'+RHI_BUNDLED_CORE_CSS+PLAN_CSS+'</style><div class="rhi-ux-root planning-card">'+(this.config?.embedded===true?"":shell)+
  rhiUxPageTemplate({
    hero:this.config?.embedded===true?"":rhiUxPageHero({
      title:t(heroPage[0]),description:t(heroPage[1]),image:"/rhi_planning/frontend/"+heroImage+"?v="+PLAN_MODULE_VERSION,imageAlt:t(heroPage[2]),
      imageFocal:({
        overview:{
          x:72,y:55
        },upcoming:{
          x:77,y:52
        },other:{
          x:76,y:54
        },authoring:{
          x:78,y:50
        }
      }
      [this.page]||{
        x:72,y:55
      })
    }),context:this.config?.embedded===true?rhiUxContextBar({
      label:"",controls:pages.filter(id=>["overview","authoring"].includes(id)).map(id=>({
        label:t(id==="authoring"?"settings":id),target:id,pressed:(this.page==="authoring"?id==="authoring":id==="overview")
      }))
    }):"",actions:message?rhiUxQuickActionBar({
      label:t("actions"),actions:[{
        label:t("refresh"),target:"refresh",enabled:!this.busy
      }]
    }):"",content:feedback+content+(message?"":'<details><summary>'+rhiUxEscape(t("refresh"))+'</summary>'+this.buttonRefresh()+
    '</details>')
  })+rhiUxTechnicalFooter({
    product:t("planning"),uxVersion:PLAN_MODULE_VERSION,backendVersion:this.backendVersion||"",issue:this.backendVersion&&this.backendVersion!==PLAN_MODULE_VERSION?t("versionMismatch"):"",
    severity:"warning"
  })+'</div>';
 this.replaceMarkup(markup,!message);this.bindNativeAdmin();
  this.shadowRoot.querySelectorAll("[data-nav]").forEach(el=>el.addEventListener("click",()=>void this.navigate(el.dataset.nav)));
  const targetSearch=this.shadowRoot.querySelector("[data-target-search]");
  if(targetSearch){
    const filter=()=>{
      this.targetQuery=targetSearch.value.toLowerCase();
      for(const el of this.shadowRoot.querySelectorAll("[data-target-row]"))el.hidden=!el.querySelector("[data-target-binding]")&&!el.dataset.targetLabel.includes(this.targetQuery);
      if(this.targetQuery)for(const group of this.shadowRoot.querySelectorAll("[data-target-owner],[data-plan-asset-fold]")){
        if([...group.querySelectorAll("[data-target-row]")].some(el=>!el.hidden)){
          const detail=group.querySelector("details");
          if(detail)detail.open=true;
        }
      }
    };
    targetSearch.addEventListener("input",filter);
    filter();
  }
  this.shadowRoot.querySelectorAll("[data-target]").forEach(el=>el.addEventListener("change",()=>void this.approveTarget(Number(el.dataset.target),
  el.checked)));
  this.shadowRoot.querySelectorAll("[data-assign]").forEach(el=>el.addEventListener("click",()=>void this.approveTarget(Number(el.dataset.assign),
  true)));
  this.shadowRoot.querySelectorAll("[data-target-binding]").forEach(el=>el.addEventListener("submit",event=>{
    event.preventDefault();
    void this.saveTargetRelationship(el.elements.mode.value,el.elements.owner.value,el.elements.asset.value);
  }));
 }
 relationshipModes(row){if(this.authoring?.catalogPending||this.authoring?.catalogError)return [];return [...(this.canBindTarget(row)?["approve"]:[]),...(row?.association_available&&!row.approved&&!row.read_only&&this.nativeAdminAllowed()?["read-only"]:[])];}
 targetRelationship(row,index) {
  const t=k=>this.t(k),modes=this.relationshipModes(row);
  if(!modes.length)return "";
  const editing=this.targetEdit?.targetId===row.target_id;
  if(!editing)return rhiUxQuickActionBar({
    label:t("actions"),actions:[{
      label:t("editTarget"),target:"target-edit:"+index,enabled:!this.busy&&!this.targetEdit
    }]
  });
  const modeLabel=mode=>t(mode==="approve"?"bindTarget":"associateReadOnly");
  return '<form data-target-binding><h4>'+rhiUxEscape(row.label||t("targetUnavailable"))+'</h4><label>'+rhiUxEscape(t("targetRelationship"))+
  ' <select name="mode">'+modes.map(mode=>'<option value="'+mode+'">'+rhiUxEscape(modeLabel(mode))+'</option>').join("")+
  '</select></label>'+modes.map(mode=>'<p>'+rhiUxEscape(t(mode==="approve"?"bindNote":"associateNote"))+'</p>').join("")+
  '<label>'+rhiUxEscape(t("semanticOwner"))+' <input name="owner" required value="'+rhiUxEscape(row.owner==="unassigned"?"":row.owner)+
  '"></label><label>'+rhiUxEscape(t("semanticAsset"))+' <input name="asset" required value="'+rhiUxEscape(row.asset_id===row.target_id?"":row.asset_id)+
  '"></label><button type="submit" class="rhiUxQuickAction primary" '+(this.busy?"disabled":"")+'>'+rhiUxEscape(t("saveTarget"))+
  '</button></form>'+rhiUxQuickActionBar({
    label:t("actions"),actions:[{
      label:t("cancel"),target:"target-edit-cancel",enabled:!this.busy
    }]
  });
 }
 async saveTargetRelationship(mode, owner, asset_id) {
  const edit = this.targetEdit;
  const authoring = this.authoring;
  if (!edit || this.busy || !this.canAuthor() || this.page !== "authoring") return;
  const index = authoring?.targets?.findIndex(row => row.target_id === edit.targetId) ?? -1;
  const row = authoring?.targets?.[index];
  if (authoring?.revision !== edit.revision || !row || !this.relationshipModes(row).includes(mode)) {
    this.targetEdit = null;
    this.feedback = "failed";
    await this.refresh(true);
    return;
  }
  if (!owner?.trim() || !asset_id?.trim()) return;
  this.targetEdit = null;
  await this.approveTarget(index, mode === "approve", {owner, asset_id});
 }
 canChangeTarget(row,approved){if(this.authoring?.catalogPending||this.authoring?.catalogError||!row||row.read_only||!this.canAuthor())return false;const owner=this.config?.owner;if(owner!==undefined&&row.owner!==owner&&!(approved&&row.owner==="unassigned"))return false;return approved?row.available===true:row.approved===true;}
 canBindTarget(row){return !this.authoring?.catalogPending&&!this.authoring?.catalogError&&this.nativeAdminAllowed()&&row?.available===true&&!row.read_only&&!row.provider_owned&&row.owner==="unassigned"&&row.asset_id===row.target_id;}
 async approveTarget(index, approved, association = null) {
  if (this.targetEdit || this.busy || this.authoring?.catalogPending || this.authoring?.catalogError ||
      !this.h?.user?.is_admin || !this.canAuthor()) return;
  const row = this.authoring?.targets?.[index];
  if (!row || row.read_only || (!association && !this.canChangeTarget(row, approved))) return;
  if (association && (!association.owner?.trim() || !association.asset_id?.trim() ||
      !this.nativeAdminAllowed() ||
      (approved ? !this.canBindTarget(row) : (!row.association_available || row.approved)))) return;
  const seq = ++this.seq;
  const revision = this.authoring.revision;
  this.busy = true;
  this.feedback = null;
  this.render();
  try {
    if (!await this.available(seq)) return;
    if (!this.canAuthor()) throw Error("unverified");
    const request = {target_id: row.target_id, approved, expected_revision: revision};
    if (association) {
      if (!approved) request.association_only = true;
      request.owner = association.owner.trim();
      request.asset_id = association.asset_id.trim();
    }
    if (this.config?.owner !== undefined) request.scope_owner = this.config.owner;
    if (this.config?.asset_ids !== undefined) request.scope_asset_ids = this.config.asset_ids;
    if (approved && this.config?.owner !== undefined) request.owner = this.config.owner;
    const result = await this.api("set_target_approval", request);
    if (seq !== this.seq) return;
    const data = await this.read(seq);
    if (!data) return;
    this.setAuthoring(data);
    this.watchEntity = this.data?.status_entity_id || null;
    // The returned revision alone is not evidence that the binding was saved.
    const confirmed = result.revision === revision + 1 && data.revision === result.revision &&
      !data.catalogError && data.targets.some(item =>
        item.target_id === row.target_id && item.approved === approved &&
        (request.owner === undefined || item.owner === request.owner) &&
        (!association || item.read_only === !approved && item.asset_id === request.asset_id));
    this.feedback = confirmed ? "saved" : "failed";
  } catch {
    if (seq === this.seq) {
      this.authoring = null;
      this.data = null;
      this.feedback = "failed";
    }
  } finally {
    if (seq === this.seq) {
      this.busy = false;
      this.render();
    }
  }
 }
 buttonRefresh(){return rhiUxQuickActionBar({label:this.t("actions"),actions:[{label:this.t("refresh"),target:"refresh",enabled:!this.busy}]});}
 canReviewNativeRecord(row){return row?.can_set_enabled===true||typeof row?.native_control_revision==="string"&&row.native_control_revision.length>0;}
 async openNativeRecord(group,index){
  if(!this.canAuthor()||this.nativeAdminAllowed()||!["upcoming","other"].includes(group))return;
  const row=this.data?.[group]?.[index],reviewed=row&&{plan_id:row.plan_id,owner:row.owner,identity_namespace:row.identity_namespace,management:row.management,can_set_enabled:row.can_set_enabled,native_control_revision:row.native_control_revision},config=this.config,user=this.h?.user?.id;
  if(!reviewed||reviewed.identity_namespace!=="ha_scheduler"||reviewed.management!=="native"||reviewed.owner!==config?.owner||!this.canReviewNativeRecord(reviewed))return;
  this.nativeNavigationNotice=false;
  this.page="authoring";this.horizon=null;this.pending=null;this.feedback=null;
  await this.refresh();
  if(this.config!==config||this.h?.user?.id!==user||this.page!=="authoring"||!this.canAuthor())return;
  const current=[...(this.data?.upcoming||[]),...(this.data?.other||[])].filter(row=>
    row.identity_namespace==="ha_scheduler"&&row.management==="native"&&row.plan_id===reviewed.plan_id&&row.owner===reviewed.owner&&this.canReviewNativeRecord(row)&&
    (!reviewed.native_control_revision||row.native_control_revision===reviewed.native_control_revision));
  const map=this.authoring?.schedule_editor_groups;
  const exact=map&&Object.hasOwn(map,reviewed.plan_id)?map[reviewed.plan_id]:null;
  const groups=this.nativeEditorGroups(),matches=groups.map((item,i)=>({item,i})).filter(({item})=>exact&&item.owner===exact.owner&&item.domain===exact.domain);
  if(current.length!==1||matches.length!==1||this.authoring?.catalogPending||this.authoring?.catalogError||!this.nativeScopedAllowed()){
    this.nativeNavigationNotice=true;this.render();return;
  }
  this.nativeEditorGroup=matches[0].i;this.render();
  const fold=this.nativeAdminFold;if(fold){fold.open=true;this.mountNativeAdmin(fold);fold.scrollIntoView?.({block:"nearest"});}
 }
 async navigate(target) {
  if (this.busy) return;
  if (target.startsWith("native-record:")) {
    const [, group, index] = target.split(":");
    await this.openNativeRecord(group, Number(index));
    return;
  }
  this.nativeNavigationNotice = false;
  if (target === "target-edit-cancel") {
    this.targetEdit = null;
    if (this.sourceRefreshDeferred) await this.refresh(true);
    else this.render();
    return;
  }
  if (target.startsWith("target-edit:")) {
    if (this.targetEdit || this.page !== "authoring" || !this.canAuthor()) return;
    const index = Number(target.slice(12));
    const row = this.authoring?.targets?.[index];
    if (!row || !this.relationshipModes(row).length) return;
    this.targetEdit = {targetId: row.target_id, revision: this.authoring.revision};
    if (this.readingSeq === this.seq) {
      ++this.seq;
      this.sourceRefreshDeferred = true;
    }
    this.render();
    return;
  }
  if (this.targetEdit) {
    if (target === "refresh" || ["overview", "upcoming", "other", "authoring"].includes(target)) {
      this.targetEdit = null;
    } else {
      return;
    }
  }
  if (target === "target-catalog") {
    this.showTargetCatalog = !this.showTargetCatalog;
    this.targetQuery = "";
    this.render();
    await this.refresh(true);
    return;
  }
  if (target.startsWith("horizon:")) {
    const horizon = target.slice(8);
    if (!["today", "tomorrow", "later"].includes(horizon)) return;
    this.horizon = horizon;
    this.page = "upcoming";
    this.pending = null;
    this.feedback = null;
    if (!this.data) await this.refresh();
    else this.render();
    return;
  }
  if (target === "refresh") {
    this.feedback = null;
    await this.refresh();
    return;
  }
  if (target === "native-admin") {
    if (!this.nativeAdminAllowed()) return;
    this.page = "authoring";
    this.horizon = null;
    this.pending = null;
    this.feedback = null;
    await this.refresh();
    const fold = this.nativeAdminFold;
    if (fold) {
      fold.open = true;
      this.mountNativeAdmin(fold);
      fold.scrollIntoView?.({block: "nearest"});
    }
    return;
  }
  if (["overview", "upcoming", "other", "authoring"].includes(target)) {
    if (target === "authoring" && !this.canAuthor()) return;
    const leavingEditor = this.page === "authoring";
    this.page = target;
    this.horizon = null;
    this.pending = null;
    this.feedback = null;
    if (leavingEditor || target === "authoring" || !this.data) {
      await this.refresh();
      return;
    }
    this.render();
    return;
  }
  if (target === "cancel") {
    this.pending = null;
    await this.refresh(true);
    return;
  }
  if (target === "confirm") {
    await this.commit();
    return;
  }
  if (target.startsWith("owner:")) {
    const [, group, index] = target.split(":");
    const row = ["upcoming", "other"].includes(group) ? this.data?.[group]?.[Number(index)] : null;
    const path = this.ownerRoute(row);
    if (path && typeof window !== "undefined") window.location.assign(path);
    return;
  }
  const [group, index] = target.split(":");
  const row = this.data?.[group]?.[Number(index)];
  if (row?.can_set_enabled && this.canAuthor()) {
    this.pending = {
      plan_id: row.plan_id, title: row.title, enabled: !row.enabled,
      expected_enabled: row.enabled, reviewTargets: [...(row.native_details?.targets || [])],
      ...(typeof row.native_control_revision === "string" && row.native_control_revision
        ? {expected_control_revision: row.native_control_revision} : {}),
    };
    if (this.readingSeq === this.seq) ++this.seq;
    this.render();
  }
 }
 async commit() {
  if (this.busy || !this.pending || !this.canAuthor()) return;
  const {title, reviewTargets, ...request} = this.pending;
  const seq = ++this.seq;
  this.busy = true;
  this.feedback = null;
  this.render();
  try {
    if (!await this.available(seq)) return;
    if (!this.canAuthor()) throw Error("unverified");
    if (this.config?.owner !== undefined) request.owner = this.config.owner;
    if (this.config?.asset_ids !== undefined) request.asset_ids = this.config.asset_ids;
    const result = await this.api("set_schedule_enabled", request);
    if (seq !== this.seq) return;
    const fresh = await this.read(seq, {forRefresh: true});
    if (!fresh) return;
    const data = this.page === "authoring" ? fresh.overview : fresh;
    if (this.page === "authoring") this.setAuthoring(fresh);
    else this.data = data;
    this.watchEntity = data.status_entity_id || null;
    const confirmed = result.confirmed && [...data.upcoming, ...data.other].some(row =>
      row.identity_namespace === "ha_scheduler" && row.plan_id === request.plan_id &&
      row.can_set_enabled && row.enabled === request.enabled &&
      (!request.expected_control_revision || row.native_control_revision === request.expected_control_revision));
    this.feedback = confirmed ? "saved" : "failed";
  } catch {
    if (seq === this.seq) {
      this.data = null;
      if (this.page === "authoring") this.authoring = null;
      this.feedback = "failed";
    }
  } finally {
    if (seq === this.seq) {
      this.busy = false;
      this.pending = null;
      this.render();
    }
  }
 }
}
if(!customElements.get("rhi-planning-overview-card"))customElements.define("rhi-planning-overview-card",PlanningOverviewCard);

if(typeof window!=="undefined"){
 window.customCards=window.customCards||[];
 if(!window.customCards.some(card=>card.type==="rhi-planning-overview-card"))window.customCards.push({type:"rhi-planning-overview-card",name:"RHI Planning",description:"RHI Planning dashboard",preview:false});
}

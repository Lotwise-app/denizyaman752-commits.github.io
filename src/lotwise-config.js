/* Lotwise site config – public constants only (no secrets). */
var LOTWISE_CONFIG = {
  /**
   * tawk.to property id (e.g. "64abc…/1hxyz"). Leave empty until you create a
   * property at https://www.tawk.to/. Empty string and BITTE_EINTRAGEN are
   * treated as unset (no Live-Chat UI). Alias: TAWK_ID.
   */
  TAWK_PROPERTY_ID: "",
  TAWK_ID: ""
};
if (typeof module !== "undefined") module.exports = LOTWISE_CONFIG;

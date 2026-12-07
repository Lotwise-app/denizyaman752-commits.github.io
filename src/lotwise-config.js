/* Lotwise site config – public constants only (no secrets). */
var LOTWISE_CONFIG = {
  /**
   * tawk.to property id. Leave as BITTE_EINTRAGEN until you create a property
   * at https://www.tawk.to/ – then replace with the real id (e.g. "64abc…/1hxyz").
   * While the placeholder is set, the Chat button stays hidden.
   */
  TAWK_PROPERTY_ID: "BITTE_EINTRAGEN"
};
if (typeof module !== "undefined") module.exports = LOTWISE_CONFIG;

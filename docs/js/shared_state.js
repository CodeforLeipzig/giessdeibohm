export const state = () => {
  let zoomLevel = 15;
  let treeId;
  let treeMap;
  let lastSelectedDistrict;
  let lastSelectedStreet;
  let streetExplicitySet = false;
  let lastSelectedTreeType;
  let lastSelectedTreeSpecies;
  let treeTypeExplicitySet = false;
  let treeSpeciesExplicitySet = false;
  let lastSelectedYearFrom;
  let yearFromExplicitySet = false;
  let lastSelectedYearTo;
  let yearToExplicitySet = false;
  let lastSelectedGebiet;
  let gebietExplicitySet = false;
  let lastSelectedPatenbaumStatus;
  let patenbaumStatusExplicitySet = false;
  let lastSelectedBaumhoeheFrom = '';
  let lastSelectedBaumhoeheTo = '';
  let lastSelectedKrDurchmFrom = '';
  let lastSelectedKrDurchmTo = '';
  let lastSelectedStDurchmFrom = '';
  let lastSelectedStDurchmTo = '';
  let lastSelectedStUmfangFrom = '';
  let lastSelectedStUmfangTo = '';
  let lastSelectedObjectid = '';
  let lastSelectedBaumnummer = '';
  let lastSelectedPatenschaftsnummer = '';
  let lastSelectedGattungDe = '';
  let gattungDeExplicitySet = false;
  let baumhoeheExplicitySet = false;
  let krDurchmExplicitySet = false;
  let stDurchmExplicitySet = false;
  let stUmfangExplicitySet = false;
  let objectidExplicitySet = false;
  let baumnummerExplicitySet = false;
  let patenschaftsnummerExplicitySet = false;
  let oldLayer;
  let lastCoordinates;
  let lastTreeLayer;
  let lastClusterLayer;
  let lastDistrictLayer;
  let selectedTree;
  let streets = [' '];
  let treeTypes = [' '];
  let treeSpecieses = [' '];
  let yearFroms = [' '];
  let yearTos = [' '];
  let gebiete = [' '];
  let patenbaumStatuses = [' '];
  let lastHoveredCoords;
  let hoveredLayer;
  let info;
  let matchCount = 0;
  const treeLocs = new Map();
  let currentPosition;
  let shareLocation = false;

  return {
    getZoomLevel: () => zoomLevel,
    getTreeId: () => treeId,
    getTreeMap: () => treeMap,
    getLastSelectedDistrict: () => lastSelectedDistrict,
    getLastSelectedStreet: () => lastSelectedStreet,
    getLastSelectedTreeType: () => lastSelectedTreeType,
    getLastSelectedTreeSpecies: () => lastSelectedTreeSpecies,
    getLastSelectedYearFrom: () => lastSelectedYearFrom,
    getLastSelectedYearTo: () => lastSelectedYearTo,
    getLastSelectedGebiet: () => lastSelectedGebiet,
    getLastSelectedPatenbaumStatus: () => lastSelectedPatenbaumStatus,
    getLastSelectedBaumhoeheFrom: () => lastSelectedBaumhoeheFrom,
    getLastSelectedBaumhoeheTo: () => lastSelectedBaumhoeheTo,
    getLastSelectedKrDurchmFrom: () => lastSelectedKrDurchmFrom,
    getLastSelectedKrDurchmTo: () => lastSelectedKrDurchmTo,
    getLastSelectedStDurchmFrom: () => lastSelectedStDurchmFrom,
    getLastSelectedStDurchmTo: () => lastSelectedStDurchmTo,
    getLastSelectedStUmfangFrom: () => lastSelectedStUmfangFrom,
    getLastSelectedStUmfangTo: () => lastSelectedStUmfangTo,
    getLastSelectedObjectid: () => lastSelectedObjectid,
    getLastSelectedBaumnummer: () => lastSelectedBaumnummer,
    getLastSelectedPatenschaftsnummer: () => lastSelectedPatenschaftsnummer,
    getLastSelectedGattungDe: () => lastSelectedGattungDe,
    getGattungDeExplicitySet: () => gattungDeExplicitySet,
    getBaumhoeheExplicitySet: () => baumhoeheExplicitySet,
    getKrDurchmExplicitySet: () => krDurchmExplicitySet,
    getStDurchmExplicitySet: () => stDurchmExplicitySet,
    getStUmfangExplicitySet: () => stUmfangExplicitySet,
    getObjectidExplicitySet: () => objectidExplicitySet,
    getBaumnummerExplicitySet: () => baumnummerExplicitySet,
    getPatenschaftsnummerExplicitySet: () => patenschaftsnummerExplicitySet,
    getOldLayer: () => oldLayer,
    getLastCoordinates: () => lastCoordinates,
    getLastTreeLayer: () => lastTreeLayer,
    getLastClusterLayer: () => lastClusterLayer,
    getLastDistrictLayer: () => lastDistrictLayer,
    getSelectedTree: () => selectedTree,
    getLastHoveredCoords: () => lastHoveredCoords,
    getHoveredLayer: () => hoveredLayer,
    getInfo: () => info,
    getStreets: () => streets.sort(),
    getTreeTypes: () => treeTypes.sort(),
    getTreeSpecieses: () => treeSpecieses.sort(),
    getYearFroms: () => yearFroms.sort(),
    getYearTos: () => yearTos.sort(),
    getGebiete: () => gebiete.sort(),
    getPatenbaumStatuses: () => patenbaumStatuses.sort(),
    getStreetExplicitySet: () => streetExplicitySet,
    getTreeTypeExplicitySet: () => treeTypeExplicitySet,
    getTreeSpeciesExplicitySet: () => treeSpeciesExplicitySet,
    getYearFromExplicitySet: () => yearFromExplicitySet,
    getYearToExplicitySet: () => yearToExplicitySet,
    getGebietExplicitySet: () => gebietExplicitySet,
    getPatenbaumStatusExplicitySet: () => patenbaumStatusExplicitySet,
    getMatchCount: () => matchCount,
    hasTreeLocs: () => treeLocs.size > 0,
    getNearestTreeLoc: (userLoc) => [...treeLocs].map(([, value]) => value).reduce((currMin, treeLoc) => {
      const dist = Math.hypot(userLoc.lng - treeLoc.x, userLoc.lat - treeLoc.y);
      return (currMin.dist > dist) ? { dist, ...treeLoc } : currMin;
    }, { dist: Number.MAX_VALUE }),
    getCurrentPosition: () => currentPosition,
    isShareLocation: () => shareLocation,

    setTreeId: (newTreeId) => { treeId = newTreeId; },
    setTreeMap: (newTreeMap) => { treeMap = newTreeMap; },
    setLastSelectedDistrict: (v) => { lastSelectedDistrict = v; },
    setLastSelectedStreet: (v) => { lastSelectedStreet = v; },
    setLastSelectedTreeType: (v) => { lastSelectedTreeType = v; },
    setLastSelectedTreeSpecies: (v) => { lastSelectedTreeSpecies = v; },
    setLastSelectedYearFrom: (v) => { lastSelectedYearFrom = v; },
    setLastSelectedYearTo: (v) => { lastSelectedYearTo = v; },
    setLastSelectedGebiet: (v) => { lastSelectedGebiet = v; },
    setLastSelectedPatenbaumStatus: (v) => { lastSelectedPatenbaumStatus = v; },
    setLastSelectedBaumhoeheFrom: (v) => { lastSelectedBaumhoeheFrom = v; },
    setLastSelectedBaumhoeheTo: (v) => { lastSelectedBaumhoeheTo = v; },
    setLastSelectedKrDurchmFrom: (v) => { lastSelectedKrDurchmFrom = v; },
    setLastSelectedKrDurchmTo: (v) => { lastSelectedKrDurchmTo = v; },
    setLastSelectedStDurchmFrom: (v) => { lastSelectedStDurchmFrom = v; },
    setLastSelectedStDurchmTo: (v) => { lastSelectedStDurchmTo = v; },
    setLastSelectedStUmfangFrom: (v) => { lastSelectedStUmfangFrom = v; },
    setLastSelectedStUmfangTo: (v) => { lastSelectedStUmfangTo = v; },
    setLastSelectedObjectid: (v) => { lastSelectedObjectid = v; },
    setLastSelectedBaumnummer: (v) => { lastSelectedBaumnummer = v; },
    setLastSelectedPatenschaftsnummer: (v) => { lastSelectedPatenschaftsnummer = v; },
    setLastSelectedGattungDe: (v) => { lastSelectedGattungDe = v; },
    setGattungDeExplicitySet: (v) => { gattungDeExplicitySet = v; },
    setBaumhoeheExplicitySet: (v) => { baumhoeheExplicitySet = v; },
    setKrDurchmExplicitySet: (v) => { krDurchmExplicitySet = v; },
    setStDurchmExplicitySet: (v) => { stDurchmExplicitySet = v; },
    setStUmfangExplicitySet: (v) => { stUmfangExplicitySet = v; },
    setObjectidExplicitySet: (v) => { objectidExplicitySet = v; },
    setBaumnummerExplicitySet: (v) => { baumnummerExplicitySet = v; },
    setPatenschaftsnummerExplicitySet: (v) => { patenschaftsnummerExplicitySet = v; },
    setOldLayer: (v) => { oldLayer = v; },
    setLastCoordinates: (v) => { lastCoordinates = v; },
    setLastTreeLayer: (v) => { lastTreeLayer = v; },
    setLastClusterLayer: (v) => { lastClusterLayer = v; },
    setLastDistrictLayer: (v) => { lastDistrictLayer = v; },
    setSelectedTree: (v) => { selectedTree = v; },
    setLastHoveredCoords: (v) => { lastHoveredCoords = v; },
    setHoveredLayer: (v) => { hoveredLayer = v; },
    setInfo: (v) => { info = v; },
    addStreet: (street) => { if (streets.indexOf(street) < 0) streets.push(street); },
    resetStreets: () => { streets = [' ']; },
    addTreeType: (treeType) => { if (treeTypes.indexOf(treeType) < 0) treeTypes.push(treeType); },
    resetTreeTypes: () => { treeTypes = [' ']; },
    addTreeSpecies: (species) => { if (treeSpecieses.indexOf(species) < 0) treeSpecieses.push(species); },
    resetTreeSpecieses: () => { treeSpecieses = [' ']; },
    addYearFrom: (year) => { if (yearFroms.indexOf(year) < 0) yearFroms.push(year); },
    resetYearFroms: () => { yearFroms = [' ']; },
    addYearTo: (year) => { if (yearTos.indexOf(year) < 0) yearTos.push(year); },
    resetYearTos: () => { yearTos = [' ']; },
    addGebiet: (g) => { if (gebiete.indexOf(g) < 0) gebiete.push(g); },
    resetGebiete: () => { gebiete = [' ']; },
    addPatenbaumStatus: (s) => { if (patenbaumStatuses.indexOf(s) < 0) patenbaumStatuses.push(s); },
    resetPatenbaumStatuses: () => { patenbaumStatuses = [' ']; },
    setStreetExplicitySet: (v) => { streetExplicitySet = v; },
    setTreeTypeExplicitySet: (v) => { treeTypeExplicitySet = v; },
    setTreeSpeciesExplicitySet: (v) => { treeSpeciesExplicitySet = v; },
    setYearFromExplicitySet: (v) => { yearFromExplicitySet = v; },
    setYearToExplicitySet: (v) => { yearToExplicitySet = v; },
    setGebietExplicitySet: (v) => { gebietExplicitySet = v; },
    setPatenbaumStatusExplicitySet: (v) => { patenbaumStatusExplicitySet = v; },
    setMatchCount: (v) => { matchCount = v; },
    setTreeLoc: (treeLoc) => { treeLocs.set(treeLoc.id, treeLoc); },
    setCurrentPosition: (position) => {
      if (position) {
        currentPosition = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
      } else {
        currentPosition = undefined;
      }
    },
    setShareLocation: (v) => { shareLocation = v; }
  };
};

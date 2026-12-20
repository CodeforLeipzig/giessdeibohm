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
    getStreetExplicitySet: () => streetExplicitySet,
    getTreeTypeExplicitySet: () => treeTypeExplicitySet,
    getTreeSpeciesExplicitySet: () => treeSpeciesExplicitySet,
    getYearFromExplicitySet: () => yearFromExplicitySet,
    getYearToExplicitySet: () => yearToExplicitySet,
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
    setStreetExplicitySet: (v) => { streetExplicitySet = v; },
    setTreeTypeExplicitySet: (v) => { treeTypeExplicitySet = v; },
    setTreeSpeciesExplicitySet: (v) => { treeSpeciesExplicitySet = v; },
    setYearFromExplicitySet: (v) => { yearFromExplicitySet = v; },
    setYearToExplicitySet: (v) => { yearToExplicitySet = v; },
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

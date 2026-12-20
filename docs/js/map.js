import L from 'leaflet';

export const create = () => {
  const treeMap = L.map('TreeMap');
  const baseMap = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, <a href="https://opendata.leipzig.de/dataset/strassenbaumkataster">Baumdaten aus dem OpenDataPortal Leipzig</a>'
  });
  baseMap.addTo(treeMap);
  window.addEventListener('resize', () => treeMap.invalidateSize());
  return treeMap;
};

export const createCircleMarker = (state) => (feature, latlng) => {
  const selectedTree = state.getSelectedTree();
  const selectedStreet = state.getLastSelectedStreet();
  const street = feature.properties['strasse'];
  state.addStreet(street);
  const selectedTreeType = state.getLastSelectedTreeType();
  const treeType = feature.properties['baumart_de'];
  state.addTreeType(treeType);
  const selectedTreeSpecies = state.getLastSelectedTreeSpecies();
  const treeSpecies = feature.properties['gattung'];
  state.addTreeSpecies(treeSpecies);
  const selectedYearFrom = state.getLastSelectedYearFrom();
  const yearFrom = feature.properties['pflanzjahr'];
  state.addYearFrom(yearFrom);
  const selectedYearTo = state.getLastSelectedYearTo();
  const yearTo = feature.properties['pflanzjahr'];
  state.addYearTo(yearTo);
  const options = {
    radius: 8,
    fillColor: selectedTree && selectedTree === feature.properties['standortnr'] ? '#FEFF01' : 'lightgreen',
    color: 'black',
    weight: 1,
    opacity: 1,
    fillOpacity: 0.8
  };
  const matchesStreet = !selectedStreet || selectedStreet == 0 || state.getStreets()[selectedStreet] == street;
  const matchesTreeType = !selectedTreeType || selectedTreeType == 0 || state.getTreeTypes()[selectedTreeType] == treeType;
  const matchesTreeSpecies = !selectedTreeSpecies || selectedTreeSpecies == 0 || state.getTreeSpecieses()[selectedTreeSpecies] == treeSpecies;
  const matchesYearFrom = !selectedYearFrom || selectedYearFrom == 0 || parseInt(state.getYearFroms()[selectedYearFrom]) <= parseInt(yearFrom);
  const matchesYearTo = !selectedYearTo || selectedYearTo == 0 || parseInt(state.getYearTos()[selectedYearTo]) >= parseInt(yearTo);
  const showMarker = matchesStreet && matchesTreeType && matchesTreeSpecies && matchesYearFrom && matchesYearTo;
  if (showMarker) {
    state.setMatchCount(state.getMatchCount() + 1);
    return L.circleMarker(latlng, options);
  }
};

export const districtCenter = (arr) => {
  let arrToUse;
  if (arr.length == 1) {
    arrToUse = arr[0];
  } else {
    arrToUse = arr;
  }
  const center = arrToUse.reduce((x, y) => {
    return [x[0] + y[0] / arrToUse.length, x[1] + y[1] / arrToUse.length];
  }, [0, 0]);
  return [center[1], center[0]];
};

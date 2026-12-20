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
  const street = feature.properties['strasse'];
  const treeType = feature.properties['baumart_de'];
  const treeSpecies = feature.properties['gattung'];
  const pflanzjahr = feature.properties['pflanzjahr'];
  const selectedStreet = state.getLastSelectedStreet();
  const selectedTreeType = state.getLastSelectedTreeType();
  const selectedTreeSpecies = state.getLastSelectedTreeSpecies();
  const selectedYearFrom = state.getLastSelectedYearFrom();
  const selectedYearTo = state.getLastSelectedYearTo();
  const matchesStreet = !selectedStreet || selectedStreet === street;
  const matchesTreeType = !selectedTreeType || selectedTreeType === treeType;
  const matchesTreeSpecies = !selectedTreeSpecies || selectedTreeSpecies === treeSpecies;
  const matchesYearFrom = !selectedYearFrom || Number(selectedYearFrom) <= Number(pflanzjahr);
  const matchesYearTo = !selectedYearTo || Number(selectedYearTo) >= Number(pflanzjahr);
  const allMatch = matchesStreet && matchesTreeType && matchesTreeSpecies && matchesYearFrom && matchesYearTo;

  // Collect filter options only from features matching all OTHER filters (dependent dropdowns)
  if (matchesTreeType && matchesTreeSpecies && matchesYearFrom && matchesYearTo) state.addStreet(street);
  if (matchesStreet && matchesTreeSpecies && matchesYearFrom && matchesYearTo) state.addTreeType(treeType);
  if (matchesStreet && matchesTreeType && matchesYearFrom && matchesYearTo) state.addTreeSpecies(treeSpecies);
  if (matchesStreet && matchesTreeType && matchesTreeSpecies && matchesYearTo) state.addYearFrom(pflanzjahr);
  if (matchesStreet && matchesTreeType && matchesTreeSpecies && matchesYearFrom) state.addYearTo(pflanzjahr);

  if (allMatch) {
    state.setMatchCount(state.getMatchCount() + 1);
    return L.circleMarker(latlng, {
      radius: 8,
      fillColor: selectedTree && selectedTree === feature.properties['standortnr'] ? '#FEFF01' : 'lightgreen',
      color: 'black',
      weight: 1,
      opacity: 1,
      fillOpacity: 0.8
    });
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

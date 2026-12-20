import L from 'leaflet';
import { GATTUNG_DE_MAP } from './gattung_de_map.js';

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
  const gebiet = feature.properties['gebiet'];
  const patenbaumStatus = feature.properties['status_patenbaum'];
  const objectid = feature.properties['objectid'];
  const baumnummer = feature.properties['standortnr'];
  const patenschaftsnummer = feature.properties['patenschaftsnummer'];
  const baumhoehe = feature.properties['baumhoehe'];
  const krDurchm = feature.properties['kr_durchm'];
  const stDurchm = feature.properties['st_durchm'];
  const stUmfang = feature.properties['st_umfang'];
  const selectedStreet = state.getLastSelectedStreet();
  const selectedTreeType = state.getLastSelectedTreeType();
  const selectedTreeSpecies = state.getLastSelectedTreeSpecies();
  const selectedYearFrom = state.getLastSelectedYearFrom();
  const selectedYearTo = state.getLastSelectedYearTo();
  const selectedGebiet = state.getLastSelectedGebiet();
  const selectedPatenbaumStatus = state.getLastSelectedPatenbaumStatus();
  const selBaumhoeheFrom = state.getLastSelectedBaumhoeheFrom();
  const selBaumhoeheTo = state.getLastSelectedBaumhoeheTo();
  const selKrDurchmFrom = state.getLastSelectedKrDurchmFrom();
  const selKrDurchmTo = state.getLastSelectedKrDurchmTo();
  const selStDurchmFrom = state.getLastSelectedStDurchmFrom();
  const selStDurchmTo = state.getLastSelectedStDurchmTo();
  const selStUmfangFrom = state.getLastSelectedStUmfangFrom();
  const selStUmfangTo = state.getLastSelectedStUmfangTo();
  const selObjectid = state.getLastSelectedObjectid();
  const selBaumnummer = state.getLastSelectedBaumnummer();
  const selPatenschaftsnummer = state.getLastSelectedPatenschaftsnummer();
  const selGattungDe = state.getLastSelectedGattungDe();
  const matchesStreet = !selectedStreet || selectedStreet === street;
  const matchesTreeType = !selectedTreeType || selectedTreeType === treeType;
  const matchesTreeSpecies = !selectedTreeSpecies || selectedTreeSpecies === treeSpecies;
  const matchesYearFrom = !selectedYearFrom || Number(selectedYearFrom) <= Number(pflanzjahr);
  const matchesYearTo = !selectedYearTo || Number(selectedYearTo) >= Number(pflanzjahr);
  const matchesGebiet = !selectedGebiet || selectedGebiet === gebiet;
  const matchesPatenbaumStatus = !selectedPatenbaumStatus || selectedPatenbaumStatus === patenbaumStatus;
  const matchesBaumhoehe = (!selBaumhoeheFrom || Number(baumhoehe) >= Number(selBaumhoeheFrom)) && (!selBaumhoeheTo || Number(baumhoehe) <= Number(selBaumhoeheTo));
  const matchesKrDurchm = (!selKrDurchmFrom || Number(krDurchm) >= Number(selKrDurchmFrom)) && (!selKrDurchmTo || Number(krDurchm) <= Number(selKrDurchmTo));
  const matchesStDurchm = (!selStDurchmFrom || Number(stDurchm) >= Number(selStDurchmFrom)) && (!selStDurchmTo || Number(stDurchm) <= Number(selStDurchmTo));
  const matchesStUmfang = (!selStUmfangFrom || Number(stUmfang) >= Number(selStUmfangFrom)) && (!selStUmfangTo || Number(stUmfang) <= Number(selStUmfangTo));
  const matchesObjectid = !selObjectid || objectid === selObjectid;
  const matchesBaumnummer = !selBaumnummer || baumnummer === selBaumnummer;
  const matchesPatenschaftsnummer = !selPatenschaftsnummer || patenschaftsnummer === selPatenschaftsnummer;
  const matchesGattungDe = !selGattungDe || GATTUNG_DE_MAP[treeSpecies] === selGattungDe;
  const allMatch = matchesStreet && matchesTreeType && matchesTreeSpecies && matchesGattungDe && matchesYearFrom && matchesYearTo && matchesGebiet && matchesPatenbaumStatus && matchesBaumhoehe && matchesKrDurchm && matchesStDurchm && matchesStUmfang && matchesObjectid && matchesBaumnummer && matchesPatenschaftsnummer;

  // Collect filter options only from features matching all OTHER filters (dependent dropdowns)
  const base = matchesBaumhoehe && matchesKrDurchm && matchesStDurchm && matchesStUmfang && matchesObjectid && matchesBaumnummer && matchesPatenschaftsnummer && matchesGattungDe;
  if (matchesTreeType && matchesTreeSpecies && matchesYearFrom && matchesYearTo && matchesGebiet && matchesPatenbaumStatus && base) state.addStreet(street);
  if (matchesStreet && matchesTreeSpecies && matchesGattungDe && matchesYearFrom && matchesYearTo && matchesGebiet && matchesPatenbaumStatus && base) state.addTreeType(treeType);
  if (matchesStreet && matchesTreeType && matchesGattungDe && matchesYearFrom && matchesYearTo && matchesGebiet && matchesPatenbaumStatus && base) state.addTreeSpecies(treeSpecies);
  if (matchesStreet && matchesTreeType && matchesTreeSpecies && matchesGattungDe && matchesYearTo && matchesGebiet && matchesPatenbaumStatus && base) state.addYearFrom(pflanzjahr);
  if (matchesStreet && matchesTreeType && matchesTreeSpecies && matchesGattungDe && matchesYearFrom && matchesGebiet && matchesPatenbaumStatus && base) state.addYearTo(pflanzjahr);
  if (matchesStreet && matchesTreeType && matchesTreeSpecies && matchesGattungDe && matchesYearFrom && matchesYearTo && matchesPatenbaumStatus && base) state.addGebiet(gebiet);
  if (matchesStreet && matchesTreeType && matchesTreeSpecies && matchesGattungDe && matchesYearFrom && matchesYearTo && matchesGebiet && base) state.addPatenbaumStatus(patenbaumStatus);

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

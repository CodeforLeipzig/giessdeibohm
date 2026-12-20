import { emit, on } from './event_bus.js';

export const initFilterHandler = (state, data) => {
  on('treeFilterChanged', (district) => {
    state.resetStreets();
    state.resetTreeTypes();
    state.resetTreeSpecieses();
    state.resetYearFroms();
    state.resetYearTos();
    state.resetGebiete();
    state.resetPatenbaumStatuses();
    state.setLastCoordinates(undefined);
    state.setSelectedTree(undefined);
    state.setOldLayer(undefined);
    state.getLastTreeLayer().clearLayers();
    state.getTreeMap().removeLayer(state.getLastClusterLayer());
    data.loadTreeData(state, district);
  });

  on('districtChanged', (district) => {
    if (!state.isShareLocation()) {
      state.setCurrentPosition(undefined);
    } else {
      state.setShareLocation(false);
    }
    state.setLastCoordinates(undefined);
    state.setSelectedTree(undefined);
    state.setOldLayer(undefined);
    state.getLastTreeLayer().clearLayers();
    state.getTreeMap().removeLayer(state.getLastClusterLayer());
    state.getTreeMap().removeLayer(state.getLastDistrictLayer());
    state.resetStreets();
    state.resetTreeTypes();
    state.resetTreeSpecieses();
    state.resetYearFroms();
    state.resetYearTos();
    state.resetGebiete();
    state.resetPatenbaumStatuses();
    state.setStreetExplicitySet(false);
    state.setTreeTypeExplicitySet(false);
    state.setTreeSpeciesExplicitySet(false);
    state.setYearFromExplicitySet(false);
    state.setYearToExplicitySet(false);
    state.setGebietExplicitySet(false);
    state.setPatenbaumStatusExplicitySet(false);
    state.setGattungDeExplicitySet(false);
    state.setBaumhoeheExplicitySet(false);
    state.setKrDurchmExplicitySet(false);
    state.setStDurchmExplicitySet(false);
    state.setStUmfangExplicitySet(false);
    state.setObjectidExplicitySet(false);
    state.setBaumnummerExplicitySet(false);
    state.setPatenschaftsnummerExplicitySet(false);
    state.setLastSelectedStreet('');
    state.setLastSelectedTreeType('');
    state.setLastSelectedTreeSpecies('');
    state.setLastSelectedYearFrom('');
    state.setLastSelectedYearTo('');
    state.setLastSelectedGebiet('');
    state.setLastSelectedPatenbaumStatus('');
    state.setLastSelectedBaumhoeheFrom('');
    state.setLastSelectedBaumhoeheTo('');
    state.setLastSelectedKrDurchmFrom('');
    state.setLastSelectedKrDurchmTo('');
    state.setLastSelectedStDurchmFrom('');
    state.setLastSelectedStDurchmTo('');
    state.setLastSelectedStUmfangFrom('');
    state.setLastSelectedStUmfangTo('');
    state.setLastSelectedObjectid('');
    state.setLastSelectedBaumnummer('');
    state.setLastSelectedPatenschaftsnummer('');
    state.setLastSelectedGattungDe('');
    data.loadData(state, district);
  });

  on('resetFilters', () => {
    state.setLastSelectedStreet('');
    state.setLastSelectedTreeType('');
    state.setLastSelectedTreeSpecies('');
    state.setLastSelectedYearFrom('');
    state.setLastSelectedYearTo('');
    state.setLastSelectedGebiet('');
    state.setLastSelectedPatenbaumStatus('');
    state.setLastSelectedBaumhoeheFrom('');
    state.setLastSelectedBaumhoeheTo('');
    state.setLastSelectedKrDurchmFrom('');
    state.setLastSelectedKrDurchmTo('');
    state.setLastSelectedStDurchmFrom('');
    state.setLastSelectedStDurchmTo('');
    state.setLastSelectedStUmfangFrom('');
    state.setLastSelectedStUmfangTo('');
    state.setLastSelectedObjectid('');
    state.setLastSelectedBaumnummer('');
    state.setLastSelectedPatenschaftsnummer('');
    state.setLastSelectedGattungDe('');
    state.setStreetExplicitySet(false);
    state.setTreeTypeExplicitySet(false);
    state.setTreeSpeciesExplicitySet(false);
    state.setYearFromExplicitySet(false);
    state.setYearToExplicitySet(false);
    state.setGebietExplicitySet(false);
    state.setPatenbaumStatusExplicitySet(false);
    state.setGattungDeExplicitySet(false);
    state.setBaumhoeheExplicitySet(false);
    state.setKrDurchmExplicitySet(false);
    state.setStDurchmExplicitySet(false);
    state.setStUmfangExplicitySet(false);
    state.setObjectidExplicitySet(false);
    state.setBaumnummerExplicitySet(false);
    state.setPatenschaftsnummerExplicitySet(false);
    state.resetStreets();
    state.resetTreeTypes();
    state.resetTreeSpecieses();
    state.resetYearFroms();
    state.resetYearTos();
    state.resetGebiete();
    state.resetPatenbaumStatuses();
    const districtBox = document.getElementById('districtSelection');
    const district = districtBox && districtBox.selectedIndex != -1
      ? districtBox.options[districtBox.selectedIndex].value
      : state.getLastSelectedDistrict();
    if (district) {
      emit('treeFilterChanged', district);
    }
    state.getInfo().update();
  });
};

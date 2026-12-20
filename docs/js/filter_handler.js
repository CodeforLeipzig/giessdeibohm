import { on } from './event_bus.js';

export const initFilterHandler = (state, data) => {
  on('treeFilterChanged', (district) => {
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
    state.setStreetExplicitySet(false);
    state.setTreeTypeExplicitySet(false);
    state.setTreeSpeciesExplicitySet(false);
    state.setYearFromExplicitySet(false);
    state.setYearToExplicitySet(false);
    state.setLastSelectedStreet(0);
    state.setLastSelectedTreeType(0);
    state.setLastSelectedTreeSpecies(0);
    state.setLastSelectedYearFrom(0);
    state.setLastSelectedYearTo(0);
    data.loadData(state, district);
  });
};

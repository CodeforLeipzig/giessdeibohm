export const treeSpeciesSelectionBox = (state) => {
  let htmlCode = '<select id="treeSpeciesSelection">';
  for (const index in state.getTreeSpecieses()) {
    const treeSpecies = state.getTreeSpecieses()[index];
    if (treeSpecies) {
      htmlCode += '<option id="' + index + '">' + treeSpecies + '</option>';
    }
  }
  htmlCode += '</select>';
  return htmlCode;
};

export const selectedTreeSpecies = () => {
  const selectionBox = document.getElementById('treeSpeciesSelection');
  if (selectionBox && selectionBox.selectedIndex != -1) {
    const option = selectionBox.options[selectionBox.selectedIndex];
    if (option) {
      return option.attributes['id'].value;
    }
  }
  return '';
};

export const setTreeSpeciesInSelectionBox = (state) => {
  const selectionBox = document.getElementById('treeSpeciesSelection');
  if (selectionBox) {
    for (let index = 0; index < selectionBox.options.length; index++) {
      const option = selectionBox.options[index];
      if (option.attributes['id'].value == state.getLastSelectedTreeSpecies()) {
        selectionBox.selectedIndex = index;
        break;
      }
    }
  }
};

export const handleTreeSpeciesChange = (doc, data, state) => {
  const treeSpeciesSelectionBox = doc.getElementById('treeSpeciesSelection');
  const districtSelectionBox = doc.getElementById('districtSelection');
  if (treeSpeciesSelectionBox && treeSpeciesSelectionBox.selectedIndex != -1 &&
    districtSelectionBox && districtSelectionBox.selectedIndex != -1) {
    const selectedTreeSpecies = treeSpeciesSelectionBox.options[treeSpeciesSelectionBox.selectedIndex].attributes['id'].value;
    const selectedDistrict = districtSelectionBox.options[districtSelectionBox.selectedIndex].attributes['id'].value;
    state.setLastSelectedTreeSpecies(selectedTreeSpecies);
    if (selectedTreeSpecies != '' && selectedDistrict != '') {
      state.setLastCoordinates(undefined);
      state.setSelectedTree(undefined);
      state.setOldLayer(undefined);
      state.getLastTreeLayer().clearLayers();
      state.getTreeMap().removeLayer(state.getLastClusterLayer());
      data.loadTreeData(state, selectedDistrict);
    }
  }
};

export const treeTypeSelectionBox = (state) => {
  let htmlCode = '<select id="treeTypeSelection">';
  for (const index in state.getTreeTypes()) {
    const treeType = state.getTreeTypes()[index];
    if (treeType) {
      htmlCode += '<option id="' + index + '">' + treeType + '</option>';
    }
  }
  htmlCode += '</select>';
  return htmlCode;
};

export const selectedTreeType = () => {
  const selectionBox = document.getElementById('treeTypeSelection');
  if (selectionBox && selectionBox.selectedIndex != -1) {
    const option = selectionBox.options[selectionBox.selectedIndex];
    if (option) {
      return option.attributes['id'].value;
    }
  }
  return '';
};

export const setTreeTypeInSelectionBox = (state) => {
  const selectionBox = document.getElementById('treeTypeSelection');
  if (selectionBox) {
    for (let index = 0; index < selectionBox.options.length; index++) {
      const option = selectionBox.options[index];
      if (option.attributes['id'].value == state.getLastSelectedTreeType()) {
        selectionBox.selectedIndex = index;
        break;
      }
    }
  }
};

export const handleTreeTypeChange = (doc, data, state) => {
  const treeTypeSelectionBox = doc.getElementById('treeTypeSelection');
  const districtSelectionBox = doc.getElementById('districtSelection');
  if (treeTypeSelectionBox && treeTypeSelectionBox.selectedIndex != -1 &&
    districtSelectionBox && districtSelectionBox.selectedIndex != -1) {
    const selectedTreeType = treeTypeSelectionBox.options[treeTypeSelectionBox.selectedIndex].attributes['id'].value;
    const selectedDistrict = districtSelectionBox.options[districtSelectionBox.selectedIndex].attributes['id'].value;
    state.setLastSelectedTreeType(selectedTreeType);
    if (selectedTreeType != '' && selectedDistrict != '') {
      state.setLastCoordinates(undefined);
      state.setSelectedTree(undefined);
      state.setOldLayer(undefined);
      state.getLastTreeLayer().clearLayers();
      state.getTreeMap().removeLayer(state.getLastClusterLayer());
      data.loadTreeData(state, selectedDistrict);
    }
  }
};

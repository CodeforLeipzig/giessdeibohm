export const streetSelectionBox = (state) => {
  let htmlCode = '<select id="streetSelection">';
  for (const index in state.getStreets()) {
    const street = state.getStreets()[index];
    if (street) {
      htmlCode += '<option id="' + index + '">' + street + '</option>';
    }
  }
  htmlCode += '</select>';
  return htmlCode;
};

export const selectedStreet = () => {
  const selectionBox = document.getElementById('streetSelection');
  if (selectionBox && selectionBox.selectedIndex != -1) {
    const option = selectionBox.options[selectionBox.selectedIndex];
    if (option) {
      return option.attributes['id'].value;
    }
  }
  return '';
};

export const setStreetInSelectionBox = (state) => {
  const selectionBox = document.getElementById('streetSelection');
  if (selectionBox) {
    for (let index = 0; index < selectionBox.options.length; index++) {
      const option = selectionBox.options[index];
      if (option.attributes['id'].value == state.getLastSelectedStreet()) {
        selectionBox.selectedIndex = index;
        break;
      }
    }
  }
};

export const handleStreetChange = (doc, data, state) => {
  const streetSelectionBox = doc.getElementById('streetSelection');
  const districtSelectionBox = doc.getElementById('districtSelection');
  if (streetSelectionBox && streetSelectionBox.selectedIndex != -1 &&
    districtSelectionBox && districtSelectionBox.selectedIndex != -1) {
    const selectedStreet = streetSelectionBox.options[streetSelectionBox.selectedIndex].attributes['id'].value;
    const selectedDistrict = districtSelectionBox.options[districtSelectionBox.selectedIndex].attributes['id'].value;
    state.setLastSelectedStreet(selectedStreet);
    if (selectedStreet != '' && selectedDistrict != '') {
      state.setLastCoordinates(undefined);
      state.setSelectedTree(undefined);
      state.setOldLayer(undefined);
      state.getLastTreeLayer().clearLayers();
      state.getTreeMap().removeLayer(state.getLastClusterLayer());
      data.loadTreeData(state, selectedDistrict);
    }
  }
};

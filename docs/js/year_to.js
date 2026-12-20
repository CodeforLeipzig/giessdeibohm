export const yearToSelectionBox = (state) => {
  let htmlCode = '<select id="yearToSelection">';
  for (const index in state.getYearTos()) {
    const yearTo = state.getYearTos()[index];
    if (yearTo) {
      htmlCode += '<option id="' + index + '">' + yearTo + '</option>';
    }
  }
  htmlCode += '</select>';
  return htmlCode;
};

export const selectedYearTo = () => {
  const selectionBox = document.getElementById('yearToSelection');
  if (selectionBox && selectionBox.selectedIndex != -1) {
    const option = selectionBox.options[selectionBox.selectedIndex];
    if (option) {
      return option.attributes['id'].value;
    }
  }
  return '';
};

export const setYearToInSelectionBox = (state) => {
  const selectionBox = document.getElementById('yearToSelection');
  if (selectionBox) {
    for (let index = 0; index < selectionBox.options.length; index++) {
      const option = selectionBox.options[index];
      if (option.attributes['id'].value == state.getLastSelectedYearTo()) {
        selectionBox.selectedIndex = index;
        break;
      }
    }
  }
};

export const handleYearToChange = (doc, data, state) => {
  const yearFromSelectionBox = doc.getElementById('yearFromSelection');
  const yearToSelectionBox = doc.getElementById('yearToSelection');
  const districtSelectionBox = doc.getElementById('districtSelection');
  if (yearToSelectionBox && yearToSelectionBox.selectedIndex != -1 &&
    districtSelectionBox && districtSelectionBox.selectedIndex != -1) {
    const selectedYearTo = yearToSelectionBox.options[yearToSelectionBox.selectedIndex].attributes['id'].value;
    const selectedDistrict = districtSelectionBox.options[districtSelectionBox.selectedIndex].attributes['id'].value;
    state.setLastSelectedYearTo(selectedYearTo);
    if (selectedYearTo != '' && selectedDistrict != '') {
      if (yearFromSelectionBox && yearFromSelectionBox.selectedIndex != -1) {
        const selectedYearFrom = yearFromSelectionBox.options[yearFromSelectionBox.selectedIndex].attributes['id'].value;
        if (selectedYearFrom != '') {
          if (Number(selectedYearFrom) > Number(selectedYearTo)) {
            const matchingOption = Array.from(yearFromSelectionBox.options).find((o) => o.text == selectedYearTo);
            if (matchingOption) {
              matchingOption.selected = true;
              state.setLastSelectedYearFrom(selectedYearTo);
              state.setYearFromExplicitySet(selectedYearTo);
            }
          }
        }
      }
      state.setLastCoordinates(undefined);
      state.setSelectedTree(undefined);
      state.setOldLayer(undefined);
      state.getLastTreeLayer().clearLayers();
      state.getTreeMap().removeLayer(state.getLastClusterLayer());
      data.loadTreeData(state, selectedDistrict);
    }
  }
};

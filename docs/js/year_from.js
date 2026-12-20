export const yearFromSelectionBox = (state) => {
  let htmlCode = '<select id="yearFromSelection">';
  for (const index in state.getYearFroms()) {
    const yearFrom = state.getYearFroms()[index];
    if (yearFrom) {
      htmlCode += '<option id="' + index + '">' + yearFrom + '</option>';
    }
  }
  htmlCode += '</select>';
  return htmlCode;
};

export const selectedYearFrom = () => {
  const selectionBox = document.getElementById('yearFromSelection');
  if (selectionBox && selectionBox.selectedIndex != -1) {
    const option = selectionBox.options[selectionBox.selectedIndex];
    if (option) {
      return option.attributes['id'].value;
    }
  }
  return '';
};

export const setYearFromInSelectionBox = (state) => {
  const selectionBox = document.getElementById('yearFromSelection');
  if (selectionBox) {
    for (let index = 0; index < selectionBox.options.length; index++) {
      const option = selectionBox.options[index];
      if (option.attributes['id'].value == state.getLastSelectedYearFrom()) {
        selectionBox.selectedIndex = index;
        break;
      }
    }
  }
};

export const handleYearFromChange = (doc, data, state) => {
  const yearToSelectionBox = doc.getElementById('yearToSelection');
  const yearFromSelectionBox = doc.getElementById('yearFromSelection');
  const districtSelectionBox = doc.getElementById('districtSelection');
  if (yearFromSelectionBox && yearFromSelectionBox.selectedIndex != -1 &&
    districtSelectionBox && districtSelectionBox.selectedIndex != -1) {
    const selectedYearFrom = yearFromSelectionBox.options[yearFromSelectionBox.selectedIndex].attributes['id'].value;
    const selectedDistrict = districtSelectionBox.options[districtSelectionBox.selectedIndex].attributes['id'].value;
    state.setLastSelectedYearFrom(selectedYearFrom);
    if (selectedYearFrom != '' && selectedDistrict != '') {
      if (yearToSelectionBox && yearToSelectionBox.selectedIndex != -1) {
        const selectedYearTo = yearToSelectionBox.options[yearToSelectionBox.selectedIndex].attributes['id'].value;
        if (selectedYearTo != '') {
          if (Number(selectedYearFrom) > Number(selectedYearTo)) {
            const matchingOption = Array.from(yearToSelectionBox.options).find((o) => o.text == selectedYearFrom);
            if (matchingOption) {
              matchingOption.selected = true;
              state.setLastSelectedYearTo(selectedYearFrom);
              state.setYearToExplicitySet(selectedYearFrom);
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

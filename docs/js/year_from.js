import { emit, on } from './event_bus.js';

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

export const handleYearFromChange = (state) => {
  const yearFromBox = document.getElementById('yearFromSelection');
  const districtBox = document.getElementById('districtSelection');
  if (!yearFromBox || yearFromBox.selectedIndex == -1 || !districtBox || districtBox.selectedIndex == -1) return;
  const selectedYearFrom = yearFromBox.options[yearFromBox.selectedIndex].attributes['id'].value;
  const selectedDistrict = districtBox.options[districtBox.selectedIndex].attributes['id'].value;
  state.setLastSelectedYearFrom(selectedYearFrom);
  if (selectedYearFrom != '' && selectedDistrict != '') {
    emit('yearFromChanged', { value: Number(selectedYearFrom), state });
    emit('treeFilterChanged', selectedDistrict);
  }
};

on('yearToChanged', ({ value: yearTo, state }) => {
  const yearFromBox = document.getElementById('yearFromSelection');
  const selectedYearFrom = yearFromBox && yearFromBox.selectedIndex != -1
    ? Number(yearFromBox.options[yearFromBox.selectedIndex].attributes['id'].value)
    : 0;
  if (selectedYearFrom > yearTo) {
    const matching = Array.from(yearFromBox.options).find((o) => Number(o.attributes['id'].value) === yearTo);
    if (matching) {
      matching.selected = true;
      state.setLastSelectedYearFrom(yearTo);
      state.setYearFromExplicitySet(yearTo);
    }
  }
});

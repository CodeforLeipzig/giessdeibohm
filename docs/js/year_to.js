import { emit, on } from './event_bus.js';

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

export const handleYearToChange = (state) => {
  const yearToBox = document.getElementById('yearToSelection');
  const districtBox = document.getElementById('districtSelection');
  if (!yearToBox || yearToBox.selectedIndex == -1 || !districtBox || districtBox.selectedIndex == -1) return;
  const selectedYearTo = yearToBox.options[yearToBox.selectedIndex].attributes['id'].value;
  const selectedDistrict = districtBox.options[districtBox.selectedIndex].attributes['id'].value;
  state.setLastSelectedYearTo(selectedYearTo);
  if (selectedYearTo != '' && selectedDistrict != '') {
    emit('yearToChanged', { value: Number(selectedYearTo), state });
    emit('treeFilterChanged', selectedDistrict);
  }
};

on('yearFromChanged', ({ value: yearFrom, state }) => {
  const yearToBox = document.getElementById('yearToSelection');
  const selectedYearTo = yearToBox && yearToBox.selectedIndex != -1
    ? Number(yearToBox.options[yearToBox.selectedIndex].attributes['id'].value)
    : 0;
  if (selectedYearTo != 0 && yearFrom > selectedYearTo) {
    const matching = Array.from(yearToBox.options).find((o) => Number(o.attributes['id'].value) === yearFrom);
    if (matching) {
      matching.selected = true;
      state.setLastSelectedYearTo(yearFrom);
      state.setYearToExplicitySet(yearFrom);
    }
  }
});

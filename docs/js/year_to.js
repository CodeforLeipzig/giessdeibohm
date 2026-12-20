import { emit, on } from './event_bus.js';

export const yearToSelectionBox = (state) => {
  let htmlCode = '<select id="yearToSelection">';
  for (const yearTo of state.getYearTos()) {
    if (yearTo && yearTo !== ' ') {
      htmlCode += '<option value="' + yearTo + '">' + yearTo + '</option>';
    } else {
      htmlCode += '<option value="">Alle</option>';
    }
  }
  htmlCode += '</select>';
  return htmlCode;
};

export const setYearToInSelectionBox = (state) => {
  const sel = document.getElementById('yearToSelection');
  if (sel) {
    const val = state.getLastSelectedYearTo();
    for (let i = 0; i < sel.options.length; i++) {
      if (sel.options[i].value === String(val || '')) {
        sel.selectedIndex = i;
        break;
      }
    }
  }
};

export const handleYearToChange = (state) => {
  const yearToBox = document.getElementById('yearToSelection');
  const districtBox = document.getElementById('districtSelection');
  if (!yearToBox || yearToBox.selectedIndex == -1 || !districtBox || districtBox.selectedIndex == -1) return;
  const selectedYearTo = yearToBox.options[yearToBox.selectedIndex].value;
  const selectedDistrict = districtBox.options[districtBox.selectedIndex].value;
  state.setLastSelectedYearTo(selectedYearTo);
  if (selectedDistrict) {
    emit('yearToChanged', { value: Number(selectedYearTo) || 0, state });
    emit('treeFilterChanged', selectedDistrict);
  }
};

on('yearFromChanged', ({ value: yearFrom, state }) => {
  const yearToBox = document.getElementById('yearToSelection');
  if (!yearToBox) return;
  const selectedYearTo = yearToBox.selectedIndex != -1
    ? Number(yearToBox.options[yearToBox.selectedIndex].value) || 0
    : 0;
  if (selectedYearTo != 0 && yearFrom > selectedYearTo) {
    const matching = Array.from(yearToBox.options).find((o) => Number(o.value) === yearFrom);
    if (matching) {
      matching.selected = true;
      state.setLastSelectedYearTo(String(yearFrom));
      state.setYearToExplicitySet(yearFrom);
    }
  }
});

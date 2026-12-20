import { emit, on } from './event_bus.js';

export const yearFromSelectionBox = (state) => {
  let htmlCode = '<select id="yearFromSelection">';
  for (const yearFrom of state.getYearFroms()) {
    if (yearFrom && yearFrom !== ' ') {
      htmlCode += '<option value="' + yearFrom + '">' + yearFrom + '</option>';
    } else {
      htmlCode += '<option value="">Alle</option>';
    }
  }
  htmlCode += '</select>';
  return htmlCode;
};

export const setYearFromInSelectionBox = (state) => {
  const sel = document.getElementById('yearFromSelection');
  if (sel) {
    const val = state.getLastSelectedYearFrom();
    for (let i = 0; i < sel.options.length; i++) {
      if (sel.options[i].value === String(val || '')) {
        sel.selectedIndex = i;
        break;
      }
    }
  }
};

export const handleYearFromChange = (state) => {
  const yearFromBox = document.getElementById('yearFromSelection');
  const districtBox = document.getElementById('districtSelection');
  if (!yearFromBox || yearFromBox.selectedIndex == -1 || !districtBox || districtBox.selectedIndex == -1) return;
  const selectedYearFrom = yearFromBox.options[yearFromBox.selectedIndex].value;
  const selectedDistrict = districtBox.options[districtBox.selectedIndex].value;
  state.setLastSelectedYearFrom(selectedYearFrom);
  if (selectedDistrict) {
    emit('yearFromChanged', { value: Number(selectedYearFrom) || 0, state });
    emit('treeFilterChanged', selectedDistrict);
  }
};

on('yearToChanged', ({ value: yearTo, state }) => {
  const yearFromBox = document.getElementById('yearFromSelection');
  if (!yearFromBox) return;
  const selectedYearFrom = yearFromBox.selectedIndex != -1
    ? Number(yearFromBox.options[yearFromBox.selectedIndex].value) || 0
    : 0;
  if (selectedYearFrom > yearTo) {
    const matching = Array.from(yearFromBox.options).find((o) => Number(o.value) === yearTo);
    if (matching) {
      matching.selected = true;
      state.setLastSelectedYearFrom(String(yearTo));
      state.setYearFromExplicitySet(yearTo);
    }
  }
});

import { emit } from './event_bus.js';

export const gebietSelectionBox = (state) => {
  let htmlCode = '<select id="gebietSelection">';
  for (const gebiet of state.getGebiete()) {
    if (gebiet && gebiet !== ' ') {
      htmlCode += '<option value="' + gebiet + '">' + gebiet + '</option>';
    } else {
      htmlCode += '<option value="">Alle</option>';
    }
  }
  htmlCode += '</select>';
  return htmlCode;
};

export const setGebietInSelectionBox = (state) => {
  const sel = document.getElementById('gebietSelection');
  if (sel) {
    const val = state.getLastSelectedGebiet();
    for (let i = 0; i < sel.options.length; i++) {
      if (sel.options[i].value === (val || '')) {
        sel.selectedIndex = i;
        break;
      }
    }
  }
};

export const handleGebietChange = (state) => {
  const gebietBox = document.getElementById('gebietSelection');
  const districtBox = document.getElementById('districtSelection');
  if (!gebietBox || gebietBox.selectedIndex == -1 || !districtBox || districtBox.selectedIndex == -1) return;
  const selectedGebiet = gebietBox.options[gebietBox.selectedIndex].value;
  const selectedDistrict = districtBox.options[districtBox.selectedIndex].value;
  state.setLastSelectedGebiet(selectedGebiet);
  if (selectedDistrict) {
    emit('treeFilterChanged', selectedDistrict);
  }
};

import { emit } from './event_bus.js';

export const treeTypeSelectionBox = (state) => {
  let htmlCode = '<select id="treeTypeSelection">';
  for (const treeType of state.getTreeTypes()) {
    if (treeType && treeType !== ' ') {
      htmlCode += '<option value="' + treeType + '">' + treeType + '</option>';
    } else {
      htmlCode += '<option value="">Alle</option>';
    }
  }
  htmlCode += '</select>';
  return htmlCode;
};

export const setTreeTypeInSelectionBox = (state) => {
  const sel = document.getElementById('treeTypeSelection');
  if (sel) {
    const val = state.getLastSelectedTreeType();
    for (let i = 0; i < sel.options.length; i++) {
      if (sel.options[i].value === (val || '')) {
        sel.selectedIndex = i;
        break;
      }
    }
  }
};

export const handleTreeTypeChange = (state) => {
  const treeTypeBox = document.getElementById('treeTypeSelection');
  const districtBox = document.getElementById('districtSelection');
  if (!treeTypeBox || treeTypeBox.selectedIndex == -1 || !districtBox || districtBox.selectedIndex == -1) return;
  const selectedTreeType = treeTypeBox.options[treeTypeBox.selectedIndex].value;
  const selectedDistrict = districtBox.options[districtBox.selectedIndex].value;
  state.setLastSelectedTreeType(selectedTreeType);
  if (selectedDistrict) {
    emit('treeFilterChanged', selectedDistrict);
  }
};

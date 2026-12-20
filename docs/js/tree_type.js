import { emit } from './event_bus.js';
import { autoSelectSingleOption } from './select_util.js';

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
  autoSelectSingleOption(document.getElementById('treeTypeSelection'), state.getLastSelectedTreeType());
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

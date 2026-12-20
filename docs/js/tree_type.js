import { emit } from './event_bus.js';

export const treeTypeSelectionBox = (state) => {
  let htmlCode = '<select id="treeTypeSelection">';
  for (const index in state.getTreeTypes()) {
    const treeType = state.getTreeTypes()[index];
    if (treeType) {
      htmlCode += '<option id="' + index + '">' + treeType + '</option>';
    }
  }
  htmlCode += '</select>';
  return htmlCode;
};

export const setTreeTypeInSelectionBox = (state) => {
  const selectionBox = document.getElementById('treeTypeSelection');
  if (selectionBox) {
    for (let index = 0; index < selectionBox.options.length; index++) {
      const option = selectionBox.options[index];
      if (option.attributes['id'].value == state.getLastSelectedTreeType()) {
        selectionBox.selectedIndex = index;
        break;
      }
    }
  }
};

export const handleTreeTypeChange = (state) => {
  const treeTypeBox = document.getElementById('treeTypeSelection');
  const districtBox = document.getElementById('districtSelection');
  if (!treeTypeBox || treeTypeBox.selectedIndex == -1 || !districtBox || districtBox.selectedIndex == -1) return;
  const selectedTreeType = treeTypeBox.options[treeTypeBox.selectedIndex].attributes['id'].value;
  const selectedDistrict = districtBox.options[districtBox.selectedIndex].attributes['id'].value;
  state.setLastSelectedTreeType(selectedTreeType);
  if (selectedTreeType != '' && selectedDistrict != '') {
    emit('treeFilterChanged', selectedDistrict);
  }
};

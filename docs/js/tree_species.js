import { emit } from './event_bus.js';

export const treeSpeciesSelectionBox = (state) => {
  let htmlCode = '<select id="treeSpeciesSelection">';
  for (const index in state.getTreeSpecieses()) {
    const treeSpecies = state.getTreeSpecieses()[index];
    if (treeSpecies) {
      htmlCode += '<option id="' + index + '">' + treeSpecies + '</option>';
    }
  }
  htmlCode += '</select>';
  return htmlCode;
};

export const setTreeSpeciesInSelectionBox = (state) => {
  const selectionBox = document.getElementById('treeSpeciesSelection');
  if (selectionBox) {
    for (let index = 0; index < selectionBox.options.length; index++) {
      const option = selectionBox.options[index];
      if (option.attributes['id'].value == state.getLastSelectedTreeSpecies()) {
        selectionBox.selectedIndex = index;
        break;
      }
    }
  }
};

export const handleTreeSpeciesChange = (state) => {
  const treeSpeciesBox = document.getElementById('treeSpeciesSelection');
  const districtBox = document.getElementById('districtSelection');
  if (!treeSpeciesBox || treeSpeciesBox.selectedIndex == -1 || !districtBox || districtBox.selectedIndex == -1) return;
  const selectedTreeSpecies = treeSpeciesBox.options[treeSpeciesBox.selectedIndex].attributes['id'].value;
  const selectedDistrict = districtBox.options[districtBox.selectedIndex].attributes['id'].value;
  state.setLastSelectedTreeSpecies(selectedTreeSpecies);
  if (selectedTreeSpecies != '' && selectedDistrict != '') {
    emit('treeFilterChanged', selectedDistrict);
  }
};

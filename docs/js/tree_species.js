import { emit } from './event_bus.js';

export const treeSpeciesSelectionBox = (state) => {
  let htmlCode = '<select id="treeSpeciesSelection">';
  for (const treeSpecies of state.getTreeSpecieses()) {
    if (treeSpecies && treeSpecies !== ' ') {
      htmlCode += '<option value="' + treeSpecies + '">' + treeSpecies + '</option>';
    } else {
      htmlCode += '<option value="">Alle</option>';
    }
  }
  htmlCode += '</select>';
  return htmlCode;
};

export const setTreeSpeciesInSelectionBox = (state) => {
  const sel = document.getElementById('treeSpeciesSelection');
  if (sel) {
    const val = state.getLastSelectedTreeSpecies();
    for (let i = 0; i < sel.options.length; i++) {
      if (sel.options[i].value === (val || '')) {
        sel.selectedIndex = i;
        break;
      }
    }
  }
};

export const handleTreeSpeciesChange = (state) => {
  const treeSpeciesBox = document.getElementById('treeSpeciesSelection');
  const districtBox = document.getElementById('districtSelection');
  if (!treeSpeciesBox || treeSpeciesBox.selectedIndex == -1 || !districtBox || districtBox.selectedIndex == -1) return;
  const selectedTreeSpecies = treeSpeciesBox.options[treeSpeciesBox.selectedIndex].value;
  const selectedDistrict = districtBox.options[districtBox.selectedIndex].value;
  state.setLastSelectedTreeSpecies(selectedTreeSpecies);
  if (selectedDistrict) {
    emit('treeFilterChanged', selectedDistrict);
  }
};

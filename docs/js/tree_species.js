import { emit } from './event_bus.js';
import { autoSelectSingleOption } from './select_util.js';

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
  autoSelectSingleOption(document.getElementById('treeSpeciesSelection'), state.getLastSelectedTreeSpecies());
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

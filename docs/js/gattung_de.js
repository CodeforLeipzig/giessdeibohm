import { emit } from './event_bus.js';
import { GATTUNG_DE_MAP } from './gattung_de_map.js';
import { autoSelectSingleOption } from './select_util.js';

export const gattungDeSelectionBox = (state) => {
  let htmlCode = '<select id="gattungDeSelection">';
  htmlCode += '<option value="">Alle</option>';
  const seen = new Set();
  for (const latin of state.getTreeSpecieses()) {
    const de = GATTUNG_DE_MAP[latin];
    if (de && de !== ' ' && !seen.has(de)) {
      seen.add(de);
      htmlCode += '<option value="' + de + '">' + de + '</option>';
    }
  }
  htmlCode += '</select>';
  return htmlCode;
};

export const setGattungDeInSelectionBox = (state) => {
  autoSelectSingleOption(document.getElementById('gattungDeSelection'), state.getLastSelectedGattungDe());
};

export const handleGattungDeChange = (state) => {
  const box = document.getElementById('gattungDeSelection');
  const districtBox = document.getElementById('districtSelection');
  if (!box || box.selectedIndex == -1 || !districtBox || districtBox.selectedIndex == -1) return;
  const selected = box.options[box.selectedIndex].value;
  const district = districtBox.options[districtBox.selectedIndex].value;
  state.setLastSelectedGattungDe(selected);
  if (district) {
    emit('treeFilterChanged', district);
  }
};

export { GATTUNG_DE_MAP };

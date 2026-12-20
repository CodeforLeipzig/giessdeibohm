import { emit } from './event_bus.js';
import { GATTUNG_DE_MAP, germanGattungen } from './gattung_de_map.js';

export const gattungDeSelectionBox = (state) => {
  let htmlCode = '<select id="gattungDeSelection">';
  htmlCode += '<option value="">Alle</option>';
  for (const name of germanGattungen()) {
    htmlCode += '<option value="' + name + '">' + name + '</option>';
  }
  htmlCode += '</select>';
  return htmlCode;
};

export const setGattungDeInSelectionBox = (state) => {
  const sel = document.getElementById('gattungDeSelection');
  if (sel) {
    const val = state.getLastSelectedGattungDe();
    for (let i = 0; i < sel.options.length; i++) {
      if (sel.options[i].value === (val || '')) {
        sel.selectedIndex = i;
        break;
      }
    }
  }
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

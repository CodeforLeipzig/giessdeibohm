import { emit } from './event_bus.js';
import { autoSelectSingleOption } from './select_util.js';

export const streetSelectionBox = (state) => {
  let htmlCode = '<input id="streetSearch" type="text" placeholder="Stra\u00dfe suchen\u2026" style="width:100%; margin-bottom:2px">';
  htmlCode += '<select id="streetSelection">';
  for (const street of state.getStreets()) {
    if (street && street !== ' ') {
      htmlCode += '<option value="' + street + '">' + street + '</option>';
    } else {
      htmlCode += '<option value="">Alle</option>';
    }
  }
  htmlCode += '</select>';
  return htmlCode;
};

export const setStreetInSelectionBox = (state) => {
  const search = document.getElementById('streetSearch');
  if (search) search.value = '';
  applyStreetFilter();
  autoSelectSingleOption(document.getElementById('streetSelection'), state.getLastSelectedStreet());
};

export const applyStreetFilter = () => {
  const search = document.getElementById('streetSearch');
  const sel = document.getElementById('streetSelection');
  if (!sel) return;
  const term = search ? search.value.toLowerCase() : '';
  for (let i = 0; i < sel.options.length; i++) {
    const opt = sel.options[i];
    if (opt.value === '') continue;
    opt.hidden = term !== '' && !opt.value.toLowerCase().includes(term);
  }
};

export const handleStreetChange = (state) => {
  const streetBox = document.getElementById('streetSelection');
  const districtBox = document.getElementById('districtSelection');
  if (!streetBox || streetBox.selectedIndex == -1 || !districtBox || districtBox.selectedIndex == -1) return;
  const selectedStreet = streetBox.options[streetBox.selectedIndex].value;
  const selectedDistrict = districtBox.options[districtBox.selectedIndex].value;
  state.setLastSelectedStreet(selectedStreet);
  if (selectedDistrict) {
    emit('treeFilterChanged', selectedDistrict);
  }
};

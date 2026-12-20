import { emit } from './event_bus.js';
import { autoSelectSingleOption } from './select_util.js';

export const streetSelectionBox = (state) => {
  let htmlCode = '<select id="streetSelection">';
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
  autoSelectSingleOption(document.getElementById('streetSelection'), state.getLastSelectedStreet());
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

import { emit } from './event_bus.js';

export const streetSelectionBox = (state) => {
  let htmlCode = '<select id="streetSelection">';
  for (const index in state.getStreets()) {
    const street = state.getStreets()[index];
    if (street) {
      htmlCode += '<option id="' + index + '">' + street + '</option>';
    }
  }
  htmlCode += '</select>';
  return htmlCode;
};

export const setStreetInSelectionBox = (state) => {
  const selectionBox = document.getElementById('streetSelection');
  if (selectionBox) {
    for (let index = 0; index < selectionBox.options.length; index++) {
      const option = selectionBox.options[index];
      if (option.attributes['id'].value == state.getLastSelectedStreet()) {
        selectionBox.selectedIndex = index;
        break;
      }
    }
  }
};

export const handleStreetChange = (state) => {
  const streetBox = document.getElementById('streetSelection');
  const districtBox = document.getElementById('districtSelection');
  if (!streetBox || streetBox.selectedIndex == -1 || !districtBox || districtBox.selectedIndex == -1) return;
  const selectedStreet = streetBox.options[streetBox.selectedIndex].attributes['id'].value;
  const selectedDistrict = districtBox.options[districtBox.selectedIndex].attributes['id'].value;
  state.setLastSelectedStreet(selectedStreet);
  if (selectedStreet != '' && selectedDistrict != '') {
    emit('treeFilterChanged', selectedDistrict);
  }
};

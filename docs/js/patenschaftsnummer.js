import { emit } from './event_bus.js';

export const patenschaftsnummerInputBox = (state) => {
  return '<input id="patenschaftsnummerInput" type="text" value="' + state.getLastSelectedPatenschaftsnummer() + '" style="width:140px">';
};

export const setPatenschaftsnummerInInputBox = (state) => {
  const el = document.getElementById('patenschaftsnummerInput');
  if (el) el.value = state.getLastSelectedPatenschaftsnummer() || '';
};

export const handlePatenschaftsnummerChange = (state) => {
  const el = document.getElementById('patenschaftsnummerInput');
  state.setLastSelectedPatenschaftsnummer(el ? el.value : '');
  const districtBox = document.getElementById('districtSelection');
  const district = districtBox && districtBox.selectedIndex != -1
    ? districtBox.options[districtBox.selectedIndex].value
    : state.getLastSelectedDistrict();
  if (district) emit('treeFilterChanged', district);
};

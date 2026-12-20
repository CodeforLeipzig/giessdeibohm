import { emit } from './event_bus.js';

export const baumnummerInputBox = (state) => {
  return '<input id="baumnummerInput" type="text" value="' + state.getLastSelectedBaumnummer() + '" style="width:140px">';
};

export const setBaumnummerInInputBox = (state) => {
  const el = document.getElementById('baumnummerInput');
  if (el) el.value = state.getLastSelectedBaumnummer() || '';
};

export const handleBaumnummerChange = (state) => {
  const el = document.getElementById('baumnummerInput');
  state.setLastSelectedBaumnummer(el ? el.value : '');
  const districtBox = document.getElementById('districtSelection');
  const district = districtBox && districtBox.selectedIndex != -1
    ? districtBox.options[districtBox.selectedIndex].value
    : state.getLastSelectedDistrict();
  if (district) emit('treeFilterChanged', district);
};

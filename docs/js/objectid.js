import { emit } from './event_bus.js';

export const objectidInputBox = (state) => {
  return '<input id="objectidInput" type="text" value="' + state.getLastSelectedObjectid() + '" style="width:140px">';
};

export const setObjectidInInputBox = (state) => {
  const el = document.getElementById('objectidInput');
  if (el) el.value = state.getLastSelectedObjectid() || '';
};

export const handleObjectidChange = (state) => {
  const el = document.getElementById('objectidInput');
  state.setLastSelectedObjectid(el ? el.value : '');
  const districtBox = document.getElementById('districtSelection');
  const district = districtBox && districtBox.selectedIndex != -1
    ? districtBox.options[districtBox.selectedIndex].value
    : state.getLastSelectedDistrict();
  if (district) emit('treeFilterChanged', district);
};

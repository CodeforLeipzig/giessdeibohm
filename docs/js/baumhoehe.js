import { emit } from './event_bus.js';

export const baumhoeheRangeBox = (state) => {
  return rangeInputs('baumhoehe', state.getLastSelectedBaumhoeheFrom(), state.getLastSelectedBaumhoeheTo());
};

export const setBaumhoeheInRangeBox = (state) => {
  setRangeValues('baumhoehe', state.getLastSelectedBaumhoeheFrom(), state.getLastSelectedBaumhoeheTo());
};

export const handleBaumhoeheChange = (state) => {
  const fromEl = document.getElementById('baumhoeheFrom');
  const toEl = document.getElementById('baumhoeheTo');
  if (fromEl) state.setLastSelectedBaumhoeheFrom(fromEl.value);
  if (toEl) state.setLastSelectedBaumhoeheTo(toEl.value);
  reloadTrees(state);
};

const rangeInputs = (prefix, fromVal, toVal) =>
  '<input id="' + prefix + 'From" type="number" value="' + fromVal + '" placeholder="von" style="width:70px" step="any"> &ndash; ' +
  '<input id="' + prefix + 'To" type="number" value="' + toVal + '" placeholder="bis" style="width:70px" step="any">';

const setRangeValues = (prefix, fromVal, toVal) => {
  const fromEl = document.getElementById(prefix + 'From');
  const toEl = document.getElementById(prefix + 'To');
  if (fromEl) fromEl.value = fromVal || '';
  if (toEl) toEl.value = toVal || '';
};

const reloadTrees = (state) => {
  const districtBox = document.getElementById('districtSelection');
  const district = districtBox && districtBox.selectedIndex != -1
    ? districtBox.options[districtBox.selectedIndex].value
    : state.getLastSelectedDistrict();
  if (district) emit('treeFilterChanged', district);
};

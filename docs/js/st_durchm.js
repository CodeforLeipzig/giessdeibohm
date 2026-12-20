import { emit } from './event_bus.js';

export const stDurchmRangeBox = (state) => {
  return '<input id="stDurchmFrom" type="number" value="' + state.getLastSelectedStDurchmFrom() + '" placeholder="von" style="width:70px" step="any"> &ndash; ' +
    '<input id="stDurchmTo" type="number" value="' + state.getLastSelectedStDurchmTo() + '" placeholder="bis" style="width:70px" step="any">';
};

export const setStDurchmInRangeBox = (state) => {
  const fromEl = document.getElementById('stDurchmFrom');
  const toEl = document.getElementById('stDurchmTo');
  if (fromEl) fromEl.value = state.getLastSelectedStDurchmFrom() || '';
  if (toEl) toEl.value = state.getLastSelectedStDurchmTo() || '';
};

export const handleStDurchmChange = (state) => {
  const fromEl = document.getElementById('stDurchmFrom');
  const toEl = document.getElementById('stDurchmTo');
  if (fromEl) state.setLastSelectedStDurchmFrom(fromEl.value);
  if (toEl) state.setLastSelectedStDurchmTo(toEl.value);
  const districtBox = document.getElementById('districtSelection');
  const district = districtBox && districtBox.selectedIndex != -1
    ? districtBox.options[districtBox.selectedIndex].value
    : state.getLastSelectedDistrict();
  if (district) emit('treeFilterChanged', district);
};

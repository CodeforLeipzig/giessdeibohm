import { emit } from './event_bus.js';

export const krDurchmRangeBox = (state) => {
  return '<input id="krDurchmFrom" type="number" value="' + state.getLastSelectedKrDurchmFrom() + '" placeholder="von" style="width:70px" step="any"> &ndash; ' +
    '<input id="krDurchmTo" type="number" value="' + state.getLastSelectedKrDurchmTo() + '" placeholder="bis" style="width:70px" step="any">';
};

export const setKrDurchmInRangeBox = (state) => {
  const fromEl = document.getElementById('krDurchmFrom');
  const toEl = document.getElementById('krDurchmTo');
  if (fromEl) fromEl.value = state.getLastSelectedKrDurchmFrom() || '';
  if (toEl) toEl.value = state.getLastSelectedKrDurchmTo() || '';
};

export const handleKrDurchmChange = (state) => {
  const fromEl = document.getElementById('krDurchmFrom');
  const toEl = document.getElementById('krDurchmTo');
  if (fromEl) state.setLastSelectedKrDurchmFrom(fromEl.value);
  if (toEl) state.setLastSelectedKrDurchmTo(toEl.value);
  const districtBox = document.getElementById('districtSelection');
  const district = districtBox && districtBox.selectedIndex != -1
    ? districtBox.options[districtBox.selectedIndex].value
    : state.getLastSelectedDistrict();
  if (district) emit('treeFilterChanged', district);
};

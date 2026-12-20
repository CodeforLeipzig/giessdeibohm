import { emit } from './event_bus.js';

export const stUmfangRangeBox = (state) => {
  return '<input id="stUmfangFrom" type="number" value="' + state.getLastSelectedStUmfangFrom() + '" placeholder="von" style="width:70px" step="any"> &ndash; ' +
    '<input id="stUmfangTo" type="number" value="' + state.getLastSelectedStUmfangTo() + '" placeholder="bis" style="width:70px" step="any">';
};

export const setStUmfangInRangeBox = (state) => {
  const fromEl = document.getElementById('stUmfangFrom');
  const toEl = document.getElementById('stUmfangTo');
  if (fromEl) fromEl.value = state.getLastSelectedStUmfangFrom() || '';
  if (toEl) toEl.value = state.getLastSelectedStUmfangTo() || '';
};

export const handleStUmfangChange = (state) => {
  const fromEl = document.getElementById('stUmfangFrom');
  const toEl = document.getElementById('stUmfangTo');
  if (fromEl) state.setLastSelectedStUmfangFrom(fromEl.value);
  if (toEl) state.setLastSelectedStUmfangTo(toEl.value);
  const districtBox = document.getElementById('districtSelection');
  const district = districtBox && districtBox.selectedIndex != -1
    ? districtBox.options[districtBox.selectedIndex].value
    : state.getLastSelectedDistrict();
  if (district) emit('treeFilterChanged', district);
};

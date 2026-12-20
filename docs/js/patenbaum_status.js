import { emit } from './event_bus.js';

export const patenbaumStatusSelectionBox = (state) => {
  let htmlCode = '<select id="patenbaumStatusSelection">';
  for (const status of state.getPatenbaumStatuses()) {
    if (status && status !== ' ') {
      htmlCode += '<option value="' + status + '">' + status + '</option>';
    } else {
      htmlCode += '<option value="">Alle</option>';
    }
  }
  htmlCode += '</select>';
  return htmlCode;
};

export const setPatenbaumStatusInSelectionBox = (state) => {
  const sel = document.getElementById('patenbaumStatusSelection');
  if (sel) {
    const val = state.getLastSelectedPatenbaumStatus();
    for (let i = 0; i < sel.options.length; i++) {
      if (sel.options[i].value === (val || '')) {
        sel.selectedIndex = i;
        break;
      }
    }
  }
};

export const handlePatenbaumStatusChange = (state) => {
  const statusBox = document.getElementById('patenbaumStatusSelection');
  const districtBox = document.getElementById('districtSelection');
  if (!statusBox || statusBox.selectedIndex == -1 || !districtBox || districtBox.selectedIndex == -1) return;
  const selectedStatus = statusBox.options[statusBox.selectedIndex].value;
  const selectedDistrict = districtBox.options[districtBox.selectedIndex].value;
  state.setLastSelectedPatenbaumStatus(selectedStatus);
  if (selectedDistrict) {
    emit('treeFilterChanged', selectedDistrict);
  }
};

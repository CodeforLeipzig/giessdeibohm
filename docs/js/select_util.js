export const autoSelectSingleOption = (sel, currentVal) => {
  if (!sel) return;
  const val = currentVal || '';
  for (let i = 0; i < sel.options.length; i++) {
    if (sel.options[i].value === val) {
      sel.selectedIndex = i;
      return;
    }
  }
  // Current value not found (e.g. "Alle" not in filtered subset).
  // If exactly one non-empty option exists, select it instead.
  const nonEmpty = [];
  for (let i = 0; i < sel.options.length; i++) {
    if (sel.options[i].value !== '') nonEmpty.push(i);
  }
  if (nonEmpty.length === 1) {
    sel.selectedIndex = nonEmpty[0];
  } else {
    sel.selectedIndex = 0;
  }
};

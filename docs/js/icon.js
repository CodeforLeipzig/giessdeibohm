export const changeIcon = (state, e) => {
  const prev = state.getHoveredLayer();
  if (prev && prev !== e.layer) {
    const isSelected = state.getSelectedTree() === prev.feature.properties['standortnr'];
    prev.setStyle({ fillColor: isSelected ? '#FEFF01' : 'lightgreen' });
  }
  state.setHoveredLayer(e.layer);
  e.layer.setStyle({ fillColor: '#FEFF01' });
};

export const resetIcon = (state, e) => {
  const isSelected = state.getSelectedTree() === e.layer.feature.properties['standortnr'];
  e.layer.setStyle({ fillColor: isSelected ? '#FEFF01' : 'lightgreen' });
  if (state.getHoveredLayer() === e.layer) {
    state.setHoveredLayer(undefined);
  }
};

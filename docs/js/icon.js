export const changeIcon = (state, e) => {
  const lastTreeLayer = state.getLastTreeLayer();
  const keys = Object.keys(lastTreeLayer._layers);
  keys.forEach((key) => {
    const layerCoord = lastTreeLayer._layers[key]._latlng;
    const currentCoord = e.layer.feature.geometry.coordinates;
    state.setLastHoveredCoords(currentCoord);
    if (layerCoord.lat === currentCoord[1] &&
      layerCoord.lng === currentCoord[0]) {
      lastTreeLayer._layers[key].setStyle({
        fillColor: '#FEFF01'
      });
    }
  });
};

export const resetIcon = (state) => {
  const lastTreeLayer = state.getLastTreeLayer();
  const keys = Object.keys(lastTreeLayer._layers);
  keys.forEach((key) => {
    const layerCoord = lastTreeLayer._layers[key]._latlng;
    const currentCoord = state.getLastHoveredCoords();
    if (currentCoord && layerCoord.lat === currentCoord[1] &&
      layerCoord.lng === currentCoord[0]) {
      lastTreeLayer._layers[key].setStyle({
        fillColor: 'lightgreen'
      });
    }
  });
};

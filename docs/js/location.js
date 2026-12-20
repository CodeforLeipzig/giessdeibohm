import L from 'leaflet';

const getJSON = async (url) => {
  const response = await fetch(url);
  return response.json();
};

export const fillTreeLocations = async (state) => {
  if (!state.hasTreeLocs()) {
    const geojsonData = await getJSON('geojsons/trees/alle.geojson');
    geojsonData.features.forEach((feature) => {
      const id = feature.properties['standortnr'];
      state.setTreeLoc({
        id,
        district: feature.properties['ortsteil'],
        x: feature.properties['xcoord'],
        y: feature.properties['ycoord']
      });
    });
  }
};

export const setNearestDistrict = (state, data) => {
  const latLng = state.getCurrentPosition();
  if (latLng) {
    const tree = state.getNearestTreeLoc(latLng);
    if (tree) {
      const sel = document.querySelector('select[id="districtSelection"]');
      if (sel) {
        const matchingOption = Array.from(sel.options).find((o) => o.text === tree.district);
        if (matchingOption) {
          matchingOption.selected = true;
          sel.dispatchEvent(new Event('change'));
        }
      }
    }
  }
};

export const setLocation = (state, centroid) => {
  const position = state.getCurrentPosition() || centroid;
  state.getTreeMap().setView(position, state.getZoomLevel());
  if (state.getCurrentPosition()) {
    L.marker(position).addTo(state.getTreeMap());
  }
};

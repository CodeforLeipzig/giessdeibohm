import L from 'leaflet';
import * as map from './map.js';
import * as location from './location.js';

export const showDistrictBorderLayer = (state, geojsonData) => {
  const style = {
    weight: 2,
    color: 'blue',
    fillOpacity: 0.0
  };
  const geoJsonLayer = L.geoJson(geojsonData, style);
  state.setLastDistrictLayer(geoJsonLayer);
  const treeMap = state.getTreeMap();
  treeMap.addLayer(geoJsonLayer);
  geoJsonLayer.eachLayer((layer) => {
    const centroid = (geojsonData.name == 'alle')
      ? [51.3406321, 12.3747329]
      : (() => {
          const coords = layer.feature.geometry.coordinates[0];
          return map.districtCenter(coords);
        })();
    location.setLocation(state, centroid);
  });
};

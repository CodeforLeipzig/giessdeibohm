import L from 'leaflet';
import 'leaflet.markercluster';
import { updateProgressBar } from './progress.js';
import * as map from './map.js';
import * as icon from './icon.js';
import * as info from './info.js';
import * as district from './district.js';

export const showTreeLayer = (state, data) => {
  state.setMatchCount(0);
  const clusterLayer = L.markerClusterGroup({ chunkedLoading: true, chunkProgress: updateProgressBar, maxClusterRadius: () => 25 });
  state.setLastClusterLayer(clusterLayer);
  const geoJsonLayer = L.geoJson(data, { pointToLayer: map.createCircleMarker(state) });
  state.setLastTreeLayer(geoJsonLayer);
  clusterLayer.addLayer(geoJsonLayer);
  state.getTreeMap().addLayer(clusterLayer);
  geoJsonLayer.eachLayer((layer) => {
    layer.on('mouseover', () => {
      const e = { target: layer, layer };
      icon.changeIcon(state, e);
      info.highlightFeature(state, e);
    });
    layer.on('mouseout', () => {
      const e = { target: layer, layer };
      icon.resetIcon(state, e);
      const selectedLayer = state.getOldLayer();
      if (selectedLayer) {
        info.highlightFeature(state, { target: selectedLayer, layer: selectedLayer });
      } else {
        info.resetHighlight(state, e);
      }
    });
    layer.on('click', () => {
      const e = { target: layer, layer };
      const coordinates = layer.feature.geometry.coordinates;
      if (state.getLastCoordinates() !== coordinates) {
        const oldLayer = state.getOldLayer();
        if (oldLayer) {
          oldLayer.setStyle({ fillColor: 'lightgreen' });
        }
        layer.setStyle({ fillColor: '#FEFF01' });
        state.setSelectedTree(layer.feature.properties['standortnr']);
        info.highlightFeature(state, e);
        state.setLastCoordinates(coordinates);
        state.setOldLayer(layer);
      } else {
        layer.setStyle({ fillColor: 'lightgreen' });
        state.setLastCoordinates(undefined);
        state.setSelectedTree(undefined);
        state.setOldLayer(undefined);
        info.resetHighlight(state, e);
      }
    });
  });
  state.getInfo().update();
  showTreeForId(geoJsonLayer, state, icon, info, district);
};

function showTreeForId(geoJsonLayer, state, icon, info, districts) {
  if (!state.getTreeId()) return;
  const featureKeys = Object.keys(geoJsonLayer._layers);
  const keys = featureKeys.filter((key) => geoJsonLayer._layers[key].feature.properties['standortnr'] === state.getTreeId());
  const newFeature = keys.length > 0 ? geoJsonLayer._layers[keys[0]] : null;
  if (!newFeature) return;
  const coordinates = newFeature.feature.geometry.coordinates;
  const position = [coordinates[1], coordinates[0]];
  state.getTreeMap().setView(position, 21);
  if (state.getLastCoordinates() !== coordinates) {
    const districtKey = districts.resolveDistrictKeyByName(newFeature.feature.properties['ortsteil']);
    state.setLastSelectedDistrict(districtKey);
    state.setSelectedTree(newFeature.feature.properties['standortnr']);
    newFeature.setStyle({ fillColor: '#FEFF01' });
    state.getInfo().update(newFeature.feature.id, newFeature.feature.properties);
    state.setLastCoordinates(coordinates);
    state.setOldLayer(newFeature);
  }
}

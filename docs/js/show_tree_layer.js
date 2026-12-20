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
  registerLayerMouseOver(state, icon, info, geoJsonLayer);
  registerLayerMouseOut(state, icon, info, geoJsonLayer);
  geoJsonLayer.on('click', registerLayerMouseClick(state, icon, info));
  state.getInfo().update();
  showTreeForId(geoJsonLayer, state, icon, info, district);
};

function registerLayerMouseOver(state, icon, info, geoJsonLayer) {
  geoJsonLayer.on('mouseover', (e) => {
    if (!state.getLastCoordinates()) {
      state.setSelectedTree(e.layer.feature.properties['standortnr']);
      icon.changeIcon(state, e);
      info.highlightFeature(state, e);
    }
  });
}

function registerLayerMouseOut(state, icon, info, geoJsonLayer) {
  geoJsonLayer.on('mouseout', (e) => {
    if (!state.getLastCoordinates()) {
      info.resetHighlight(state, e);
      icon.resetIcon(state);
    }
  });
}

function registerLayerMouseClick(state, icon, info) {
  return (e) => {
    const coordinates = e.layer.feature.geometry.coordinates;
    const layer = e.layer;
    if (state.getLastCoordinates() != coordinates) {
      if (state.getLastCoordinates()) {
        icon.resetIcon(state);
        icon.changeIcon(state, e);
      }
      info.highlightFeature(state, e);
      state.setLastCoordinates(coordinates);
    } else {
      icon.resetIcon(state);
      state.setLastCoordinates(undefined);
      state.setSelectedTree(undefined);
    }
    state.setOldLayer(layer);
  };
}

function showTreeForId(geoJsonLayer, state, icon, info, districts) {
  if (!state.getTreeId()) return;
  const featureKeys = Object.keys(geoJsonLayer._layers);
  const keys = featureKeys.filter((key) => geoJsonLayer._layers[key].feature.properties['standortnr'] === state.getTreeId());
  const newFeature = keys.length > 0 ? geoJsonLayer._layers[keys[0]] : null;
  if (!newFeature) return;
  const e = {
    target: geoJsonLayer,
    layer: newFeature
  };
  const coordinates = newFeature.feature.geometry.coordinates;
  const position = [coordinates[1], coordinates[0]];
  state.getTreeMap().setView(position, 21);
  const layer = e.layer;
  if (state.getLastCoordinates() != coordinates) {
    if (state.getLastCoordinates()) {
      icon.resetIcon(state);
      icon.changeIcon(state, e);
    }
    const districtKey = districts.resolveDistrictKeyByName(e.layer.feature.properties['ortsteil']);
    state.setLastSelectedDistrict(districtKey);
    state.setSelectedTree(e.layer.feature.properties['standortnr']);
    icon.changeIcon(state, e);
    info.highlightFeature(state, e);
    state.setLastCoordinates(coordinates);
  }
  state.setOldLayer(layer);
}

import { showDistrictBorderLayer } from './show_district_border_layer.js';
import { showTreeLayer } from './show_tree_layer.js';

const getJSON = async (url) => {
  const response = await fetch(url);
  return response.json();
};

export const loadData = async (state, district) => {
  const [districtData, treeData] = await Promise.all([
    getJSON(`geojsons/districts/${district}.geojson`),
    getJSON(`geojsons/trees/${district}.geojson`)
  ]);
  showDistrictBorderLayer(state, districtData);
  showTreeLayer(state, treeData);
};

export const loadTreeData = async (state, district) => {
  const treeData = await getJSON(`geojsons/trees/${district}.geojson`);
  showTreeLayer(state, treeData);
};

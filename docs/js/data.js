import { showDistrictBorderLayer } from './show_district_border_layer.js';
import { showTreeLayer } from './show_tree_layer.js';
import { fetchBinaryTrees } from './binary_trees.js';

const getJSON = async (url) => {
  const response = await fetch(url);
  return response.json();
};

const showLoading = () => {
  document.getElementById('loading-overlay')?.classList.add('visible');
};

const hideLoading = () => {
  document.getElementById('loading-overlay')?.classList.remove('visible');
};

export const loadData = async (state, district) => {
  showLoading();
  try {
    const [districtData, treeData] = await Promise.all([
      getJSON(`geojsons/districts/${district}.geojson`),
      fetchBinaryTrees(`geojsons/trees/${district}.bin`)
    ]);
    showDistrictBorderLayer(state, districtData);
    showTreeLayer(state, treeData);
  } finally {
    hideLoading();
  }
};

export const loadTreeData = async (state, district) => {
  showLoading();
  try {
    const treeData = await fetchBinaryTrees(`geojsons/trees/${district}.bin`);
    showTreeLayer(state, treeData);
  } finally {
    hideLoading();
  }
};

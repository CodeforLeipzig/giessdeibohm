import * as map from './map.js';
import * as data from './data.js';
import * as state from './shared_state.js';
import * as info from './info.js';
import * as district from './district.js';
import { initFilterHandler } from './filter_handler.js';
import 'leaflet';

const getQueryStringValue = (uri, key) => {
  const regex = new RegExp('[\\?&]' + key + '=([^&#]*)');
  const matches = uri.match(regex);
  return matches == null ? null : matches[1];
};

const treeMap = map.create();
const globalState = state.state();
globalState.setTreeId(getQueryStringValue(window.location.href, 'treeId'));
globalState.setTreeMap(treeMap);
const infoBox = info.configureInfo(globalState, data);
initFilterHandler(globalState, data);
data.loadData(globalState, globalState.getTreeId() ? 'alle' : district.allDistricts[0]);
infoBox.addTo(treeMap);

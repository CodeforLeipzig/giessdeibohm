import L from 'leaflet';
import * as district from './district.js';
import * as street from './street.js';
import * as treeType from './tree_type.js';
import * as treeSpecies from './tree_species.js';
import * as yearFrom from './year_from.js';
import * as yearTo from './year_to.js';
import * as location from './location.js';
import { emit } from './event_bus.js';

const handlers = {
  districtSelection: (state) => {
    district.handleDistrictChange(state);
    state.getInfo().update();
  },
  streetSelection: (state) => {
    state.setStreetExplicitySet(true);
    street.handleStreetChange(state);
    state.setStreetExplicitySet(!!state.getLastSelectedStreet());
  },
  treeTypeSelection: (state) => {
    state.setTreeTypeExplicitySet(true);
    treeType.handleTreeTypeChange(state);
    state.setTreeTypeExplicitySet(!!state.getLastSelectedTreeType());
  },
  treeSpeciesSelection: (state) => {
    state.setTreeSpeciesExplicitySet(true);
    treeSpecies.handleTreeSpeciesChange(state);
    state.setTreeSpeciesExplicitySet(!!state.getLastSelectedTreeSpecies());
  },
  yearFromSelection: (state) => {
    state.setYearFromExplicitySet(true);
    yearFrom.handleYearFromChange(state);
    state.setYearFromExplicitySet(!!state.getLastSelectedYearFrom());
  },
  yearToSelection: (state) => {
    state.setYearToExplicitySet(true);
    yearTo.handleYearToChange(state);
    state.setYearToExplicitySet(!!state.getLastSelectedYearTo());
  },
};

export const configureInfo = (state, data) => {
  const info = L.control();
  info.onAdd = function () {
    this._div = L.DomUtil.create('div', 'info');
    this.update();
    return this._div;
  };
  info.update = function (id, props) {
    let htmlInner = '<div>';
    htmlInner += '<input id="shareLocation" type="button" value="Teile Standort" />';
    htmlInner += ' <input id="resetFilters" type="button" value="Filter zur\u00fccksetzen" />';
    htmlInner += '<br /><br />';
    if (!props) {
      htmlInner += '<h4>Hovere &uuml;ber einen Baum</h4>';
    } else {
      htmlInner += '<h4>Infos</h4>';
    }
    htmlInner += '<br />';
    htmlInner += '<b>Suchtreffer:</b> ';
    htmlInner += state.getMatchCount();
    htmlInner += '<br /><br />';
    htmlInner += '<b>Ortsteil:</b> ';
    htmlInner += district.districtSelectionBox(state);
    htmlInner += '<br /><br />';
    htmlInner += '<b>Standortnummer:</b> ';
    if (props) {
      htmlInner += props['standortnr'];
    }
    htmlInner += '<br /><br />';
    htmlInner += '<b>Straßenname:</b> ';
    htmlInner += street.streetSelectionBox(state);
    if (props) {
      state.setLastSelectedStreet(props['strasse']);
    } else if (!state.getStreetExplicitySet()) {
      state.setLastSelectedStreet('');
    }
    htmlInner += '<br /><br />';
    htmlInner += '<b>Gattung:</b> ';
    htmlInner += treeSpecies.treeSpeciesSelectionBox(state);
    if (props) {
      state.setLastSelectedTreeSpecies(props['gattung']);
    } else if (!state.getTreeSpeciesExplicitySet()) {
      state.setLastSelectedTreeSpecies('');
    }
    htmlInner += '<br /><br />';
    htmlInner += '<b>Baumart:</b> ';
    htmlInner += treeType.treeTypeSelectionBox(state);
    if (props) {
      state.setLastSelectedTreeType(props['baumart_de']);
    } else if (!state.getTreeTypeExplicitySet()) {
      state.setLastSelectedTreeType('');
    }
    htmlInner += '<br /><br />';
    htmlInner += '<b>Baumart (wissenschaftlich):</b> ';
    if (props) {
      htmlInner += props['baumart_wi'];
    }
    htmlInner += '<br /><br />';
    htmlInner += '<b>Pflanzjahr:</b> zwischen ';
    htmlInner += yearFrom.yearFromSelectionBox(state);
    if (props) {
      state.setLastSelectedYearFrom(String(props['pflanzjahr']));
    } else {
      state.setLastSelectedYearFrom(state.getYearFromExplicitySet() ? state.getLastSelectedYearFrom() : '');
    }
    htmlInner += ' und ';
    htmlInner += yearTo.yearToSelectionBox(state);
    if (props) {
      state.setLastSelectedYearTo(String(props['pflanzjahr']));
    } else {
      state.setLastSelectedYearTo(state.getYearToExplicitySet() ? state.getLastSelectedYearTo() : '');
    }
    htmlInner += '</div>';
    this._div.innerHTML = htmlInner;
    district.setDistrictInSelectionBox(state);
    street.setStreetInSelectionBox(state);
    treeType.setTreeTypeInSelectionBox(state);
    treeSpecies.setTreeSpeciesInSelectionBox(state);
    yearFrom.setYearFromInSelectionBox(state);
    yearTo.setYearToInSelectionBox(state);

    for (const [id, handler] of Object.entries(handlers)) {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('change', () => handler(state));
      }
    }

    const shareBtn = document.getElementById('shareLocation');
    if (shareBtn) {
      shareBtn.addEventListener('click', () => {
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition((position) => {
            state.setShareLocation(true);
            location.fillTreeLocations(state).then(() => {
              state.setCurrentPosition(position);
              location.setNearestDistrict(state);
            });
          });
        }
      });
    }

    const resetBtn = document.getElementById('resetFilters');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        emit('resetFilters');
      });
    }
  };
  state.setInfo(info);
  return info;
};

export const highlightFeature = (state, e) => {
  const layer = e.target;
  if (!L.Browser.ie && !L.Browser.opera && !L.Browser.edge) {
    layer.bringToFront();
  }
  state.getInfo().update(e.layer.feature.id, e.layer.feature.properties);
};

export const resetHighlight = (state, e) => {
  state.getInfo().update();
};

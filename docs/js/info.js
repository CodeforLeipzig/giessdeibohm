import L from 'leaflet';
import * as district from './district.js';
import * as street from './street.js';
import * as treeType from './tree_type.js';
import * as treeSpecies from './tree_species.js';
import * as yearFrom from './year_from.js';
import * as yearTo from './year_to.js';
import * as gebiet from './gebiet.js';
import * as patenbaumStatus from './patenbaum_status.js';
import * as baumhoehe from './baumhoehe.js';
import * as krDurchm from './kr_durchm.js';
import * as stDurchm from './st_durchm.js';
import * as stUmfang from './st_umfang.js';
import * as objectid from './objectid.js';
import * as baumnummer from './baumnummer.js';
import * as patenschaftsnummer from './patenschaftsnummer.js';
import * as gattungDe from './gattung_de.js';
import * as location from './location.js';
import { emit } from './event_bus.js';

const handlers = {
  districtSelection: (state) => {
    district.handleDistrictChange(state);
    state.getInfo().update();
  },
  streetSearch: () => street.applyStreetFilter(),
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
    const latin = state.getLastSelectedTreeSpecies();
    const de = gattungDe.GATTUNG_DE_MAP[latin] || '';
    state.setLastSelectedGattungDe(de);
    state.setGattungDeExplicitySet(!!de);
    gattungDe.setGattungDeInSelectionBox(state);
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
  gebietSelection: (state) => {
    state.setGebietExplicitySet(true);
    gebiet.handleGebietChange(state);
    state.setGebietExplicitySet(!!state.getLastSelectedGebiet());
  },
  patenbaumStatusSelection: (state) => {
    state.setPatenbaumStatusExplicitySet(true);
    patenbaumStatus.handlePatenbaumStatusChange(state);
    state.setPatenbaumStatusExplicitySet(!!state.getLastSelectedPatenbaumStatus());
  },
  gattungDeSelection: (state) => {
    state.setGattungDeExplicitySet(true);
    gattungDe.handleGattungDeChange(state);
    state.setGattungDeExplicitySet(!!state.getLastSelectedGattungDe());
    const de = state.getLastSelectedGattungDe();
    const latin = Object.keys(gattungDe.GATTUNG_DE_MAP).find(k => gattungDe.GATTUNG_DE_MAP[k] === de) || '';
    state.setLastSelectedTreeSpecies(latin);
    state.setTreeSpeciesExplicitySet(!!latin);
    treeSpecies.setTreeSpeciesInSelectionBox(state);
  },
};

const setExplicit = (state, flag, val) => state[flag](!!val);

handlers.baumhoeheFrom = (state) => { baumhoehe.handleBaumhoeheChange(state); setExplicit(state, 'setBaumhoeheExplicitySet', state.getLastSelectedBaumhoeheFrom() || state.getLastSelectedBaumhoeheTo()); };
handlers.baumhoeheTo = (state) => { baumhoehe.handleBaumhoeheChange(state); setExplicit(state, 'setBaumhoeheExplicitySet', state.getLastSelectedBaumhoeheFrom() || state.getLastSelectedBaumhoeheTo()); };
handlers.krDurchmFrom = (state) => { krDurchm.handleKrDurchmChange(state); setExplicit(state, 'setKrDurchmExplicitySet', state.getLastSelectedKrDurchmFrom() || state.getLastSelectedKrDurchmTo()); };
handlers.krDurchmTo = (state) => { krDurchm.handleKrDurchmChange(state); setExplicit(state, 'setKrDurchmExplicitySet', state.getLastSelectedKrDurchmFrom() || state.getLastSelectedKrDurchmTo()); };
handlers.stDurchmFrom = (state) => { stDurchm.handleStDurchmChange(state); setExplicit(state, 'setStDurchmExplicitySet', state.getLastSelectedStDurchmFrom() || state.getLastSelectedStDurchmTo()); };
handlers.stDurchmTo = (state) => { stDurchm.handleStDurchmChange(state); setExplicit(state, 'setStDurchmExplicitySet', state.getLastSelectedStDurchmFrom() || state.getLastSelectedStDurchmTo()); };
handlers.stUmfangFrom = (state) => { stUmfang.handleStUmfangChange(state); setExplicit(state, 'setStUmfangExplicitySet', state.getLastSelectedStUmfangFrom() || state.getLastSelectedStUmfangTo()); };
handlers.stUmfangTo = (state) => { stUmfang.handleStUmfangChange(state); setExplicit(state, 'setStUmfangExplicitySet', state.getLastSelectedStUmfangFrom() || state.getLastSelectedStUmfangTo()); };
handlers.objectidInput = (state) => { objectid.handleObjectidChange(state); setExplicit(state, 'setObjectidExplicitySet', state.getLastSelectedObjectid()); };
handlers.baumnummerInput = (state) => { baumnummer.handleBaumnummerChange(state); setExplicit(state, 'setBaumnummerExplicitySet', state.getLastSelectedBaumnummer()); };
handlers.patenschaftsnummerInput = (state) => { patenschaftsnummer.handlePatenschaftsnummerChange(state); setExplicit(state, 'setPatenschaftsnummerExplicitySet', state.getLastSelectedPatenschaftsnummer()); };

export const configureInfo = (state, data) => {
  const info = L.control();
  info.onAdd = function () {
    this._div = L.DomUtil.create('div', 'info');
    L.DomEvent.disableScrollPropagation(this._div);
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
    htmlInner += '<b>Straßenname:</b> ';
    htmlInner += street.streetSelectionBox(state);
    if (props) {
      state.setLastSelectedStreet(props['strasse']);
    } else if (!state.getStreetExplicitySet()) {
      state.setLastSelectedStreet('');
    }
    htmlInner += '<br /><br />';
    htmlInner += '<b>Gattung:</b> ';
    htmlInner += gattungDe.gattungDeSelectionBox(state);
    if (props) {
      const de = gattungDe.GATTUNG_DE_MAP[props['gattung']] || '';
      state.setLastSelectedGattungDe(de);
    } else if (!state.getGattungDeExplicitySet()) {
      state.setLastSelectedGattungDe('');
    }
    htmlInner += '<br /><br />';
    htmlInner += '<b>Gattung (wissenschaftlich):</b> ';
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
    htmlInner += '<br /><br />';
    htmlInner += '<b>Gebiet:</b> ';
    htmlInner += gebiet.gebietSelectionBox(state);
    if (props) {
      state.setLastSelectedGebiet(props['gebiet']);
    } else if (!state.getGebietExplicitySet()) {
      state.setLastSelectedGebiet('');
    }
    htmlInner += '<br /><br />';
    htmlInner += '<b>Patenbaum-Status:</b> ';
    htmlInner += patenbaumStatus.patenbaumStatusSelectionBox(state);
    if (props) {
      state.setLastSelectedPatenbaumStatus(props['status_patenbaum']);
    } else if (!state.getPatenbaumStatusExplicitySet()) {
      state.setLastSelectedPatenbaumStatus('');
    }
    htmlInner += '<br /><br />';
    htmlInner += '<b>Baumh&ouml;he (m):</b> ';
    htmlInner += baumhoehe.baumhoeheRangeBox(state);
    if (props && props['baumhoehe'] != null) {
      state.setLastSelectedBaumhoeheFrom(String(props['baumhoehe']));
      state.setLastSelectedBaumhoeheTo(String(props['baumhoehe']));
    } else if (!props && !state.getBaumhoeheExplicitySet()) {
      state.setLastSelectedBaumhoeheFrom('');
      state.setLastSelectedBaumhoeheTo('');
    }
    htmlInner += '<br /><br />';
    htmlInner += '<b>Kronendurchmesser (m):</b> ';
    htmlInner += krDurchm.krDurchmRangeBox(state);
    if (props && props['kr_durchm'] != null) {
      state.setLastSelectedKrDurchmFrom(String(props['kr_durchm']));
      state.setLastSelectedKrDurchmTo(String(props['kr_durchm']));
    } else if (!props && !state.getKrDurchmExplicitySet()) {
      state.setLastSelectedKrDurchmFrom('');
      state.setLastSelectedKrDurchmTo('');
    }
    htmlInner += '<br /><br />';
    htmlInner += '<b>Stammdurchmesser (cm):</b> ';
    htmlInner += stDurchm.stDurchmRangeBox(state);
    if (props && props['st_durchm'] != null) {
      state.setLastSelectedStDurchmFrom(String(props['st_durchm']));
      state.setLastSelectedStDurchmTo(String(props['st_durchm']));
    } else if (!props && !state.getStDurchmExplicitySet()) {
      state.setLastSelectedStDurchmFrom('');
      state.setLastSelectedStDurchmTo('');
    }
    htmlInner += '<br /><br />';
    htmlInner += '<b>Stammumfang (cm):</b> ';
    htmlInner += stUmfang.stUmfangRangeBox(state);
    if (props && props['st_umfang'] != null) {
      state.setLastSelectedStUmfangFrom(String(props['st_umfang']));
      state.setLastSelectedStUmfangTo(String(props['st_umfang']));
    } else if (!props && !state.getStUmfangExplicitySet()) {
      state.setLastSelectedStUmfangFrom('');
      state.setLastSelectedStUmfangTo('');
    }
    htmlInner += '<br /><br />';
    htmlInner += '<b>Objekt-ID:</b> ';
    htmlInner += objectid.objectidInputBox(state);
    if (props && props['objectid']) {
      state.setLastSelectedObjectid(props['objectid']);
    } else if (!props && !state.getObjectidExplicitySet()) {
      state.setLastSelectedObjectid('');
    }
    htmlInner += '<br /><br />';
    htmlInner += '<b>Baumnummer:</b> ';
    htmlInner += baumnummer.baumnummerInputBox(state);
    if (props && props['standortnr']) {
      state.setLastSelectedBaumnummer(props['standortnr']);
    } else if (!props && !state.getBaumnummerExplicitySet()) {
      state.setLastSelectedBaumnummer('');
    }
    htmlInner += '<br /><br />';
    htmlInner += '<b>Patenschaftsnummer:</b> ';
    htmlInner += patenschaftsnummer.patenschaftsnummerInputBox(state);
    if (props && props['patenschaftsnummer']) {
      state.setLastSelectedPatenschaftsnummer(props['patenschaftsnummer']);
    } else if (!props && !state.getPatenschaftsnummerExplicitySet()) {
      state.setLastSelectedPatenschaftsnummer('');
    }
    htmlInner += '</div>';
    this._div.innerHTML = htmlInner;
    district.setDistrictInSelectionBox(state);
    street.setStreetInSelectionBox(state);
    treeType.setTreeTypeInSelectionBox(state);
    treeSpecies.setTreeSpeciesInSelectionBox(state);
    gattungDe.setGattungDeInSelectionBox(state);
    yearFrom.setYearFromInSelectionBox(state);
    yearTo.setYearToInSelectionBox(state);
    gebiet.setGebietInSelectionBox(state);
    patenbaumStatus.setPatenbaumStatusInSelectionBox(state);
    baumhoehe.setBaumhoeheInRangeBox(state);
    krDurchm.setKrDurchmInRangeBox(state);
    stDurchm.setStDurchmInRangeBox(state);
    stUmfang.setStUmfangInRangeBox(state);
    objectid.setObjectidInInputBox(state);
    baumnummer.setBaumnummerInInputBox(state);
    patenschaftsnummer.setPatenschaftsnummerInInputBox(state);

    for (const [id, handler] of Object.entries(handlers)) {
      const el = document.getElementById(id);
      if (el) {
        const eventType = id === 'streetSearch' ? 'input' : 'change';
        el.addEventListener(eventType, () => handler(state));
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

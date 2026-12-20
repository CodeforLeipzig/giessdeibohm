const districtDict = {
  'althen-kleinpoesna': 'Althen-Kleinpösna',
  'altlindenau': 'Altlindenau',
  'anger-crottendorf': 'Anger-Crottendorf',
  'baalsdorf': 'Baalsdorf',
  'burghausen-rueckmarsdorf': 'Burghausen-Rückmarsdorf',
  'boehlitz-ehrenberg': 'Böhlitz-Ehrenberg',
  'connewitz': 'Connewitz',
  'doelitz-doesen': 'Dölitz-Dösen',
  'engelsdorf': 'Engelsdorf',
  'eutritzsch': 'Eutritzsch',
  'gohlis-mitte': 'Gohlis-Mitte',
  'gohlis-nord': 'Gohlis-Nord',
  'gohlis-sued': 'Gohlis-Süd',
  'grosszschocher': 'Großzschocher',
  'gruenau-mitte': 'Grünau-Mitte',
  'gruenau-nord': 'Grünau-Nord',
  'gruenau-ost': 'Grünau-Ost',
  'gruenau-siedlung': 'Grünau-Siedlung',
  'hartmannsdorf-knautnaundorf': 'Hartmannsdorf-Knautnaundorf',
  'heiterblick': 'Heiterblick',
  'holzhausen': 'Holzhausen',
  'kleinzschocher': 'Kleinzschocher',
  'knautkleeberg-knauthain': 'Knautkleeberg-Knauthain',
  'lausen-gruenau': 'Lausen-Grünau',
  'leutzsch': 'Leutzsch',
  'liebertwolkwitz': 'Liebertwolkwitz',
  'lindenau': 'Lindenau',
  'lindenthal': 'Lindenthal',
  'loessnig': 'Lößnig',
  'luetzschena-stahmeln': 'Lützschena-Stahmeln',
  'marienbrunn': 'Marienbrunn',
  'meusdorf': 'Meusdorf',
  'miltitz': 'Miltitz',
  'mockau-nord': 'Mockau-Nord',
  'mockau-sued': 'Mockau-Süd',
  'moeckern': 'Möckern',
  'moelkau': 'Mölkau',
  'neulindenau': 'Neulindenau',
  'neustadt-neuschoenefeld': 'Neustadt-Neuschönefeld',
  'paunsdorf': 'Paunsdorf',
  'plagwitz': 'Plagwitz',
  'plaussig-portitz': 'Plaußig-Portitz',
  'probstheida': 'Probstheida',
  'reudnitz-thonberg': 'Reudnitz-Thonberg',
  'schleussig': 'Schleußig',
  'schoenau': 'Schönau',
  'schoenefeld-abtnaundorf': 'Schönefeld-Abtnaundorf',
  'schoenefeld-ost': 'Schönefeld-Ost',
  'seehausen': 'Seehausen',
  'sellerhausen-stuenz': 'Sellerhausen-Stünz',
  'stoetteritz': 'Stötteritz',
  'suedvorstadt': 'Südvorstadt',
  'thekla': 'Thekla',
  'volkmarsdorf': 'Volkmarsdorf',
  'wahren': 'Wahren',
  'wiederitzsch': 'Wiederitzsch',
  'zentrum': 'Zentrum',
  'zentrum-nord': 'Zentrum-Nord',
  'zentrum-nordwest': 'Zentrum-Nordwest',
  'zentrum-ost': 'Zentrum-Ost',
  'zentrum-sued': 'Zentrum-Süd',
  'zentrum-suedost': 'Zentrum-Südost',
  'zentrum-west': 'Zentrum-West',
  'alle': 'Alle',
};
import { emit } from './event_bus.js';

const districts = Object.keys(districtDict);

export const allDistricts = districts;

export const resolveDistrictKeyByName = (name) => districts.find((d) => districtDict[d] == name);

export const districtSelectionBox = (state) => {
  let htmlCode = '<select id="districtSelection">';
  for (const district of districts) {
    if (district) {
      htmlCode += '<option value="' + district + '">' + districtDict[district] + '</option>';
    }
  }
  htmlCode += '</select>';
  return htmlCode;
};

export const selectedDistrict = () => {
  const selectionBox = document.getElementById('districtSelection');
  if (selectionBox && selectionBox.selectedIndex != -1) {
    const option = selectionBox.options[selectionBox.selectedIndex];
    if (option) {
      return option.value;
    }
  }
  return '';
};

export const setDistrictInSelectionBox = (state) => {
  const selectionBox = document.getElementById('districtSelection');
  if (selectionBox) {
    for (let i = 0; i < selectionBox.options.length; i++) {
      if (selectionBox.options[i].value == state.getLastSelectedDistrict()) {
        selectionBox.selectedIndex = i;
        break;
      }
    }
  }
};

export const handleDistrictChange = (state) => {
  const selectionBox = document.getElementById('districtSelection');
  if (!selectionBox || selectionBox.selectedIndex == -1) return;
  const selectedDistrict = selectionBox.options[selectionBox.selectedIndex].value;
  state.setLastSelectedDistrict(selectedDistrict);
  if (selectedDistrict != '') {
    emit('districtChanged', selectedDistrict);
    for (const id of ['streetSelection', 'treeTypeSelection', 'treeSpeciesSelection', 'yearFromSelection', 'yearToSelection', 'gebietSelection', 'patenbaumStatusSelection', 'gattungDeSelection']) {
      const sel = document.getElementById(id);
      if (sel) sel.selectedIndex = 0;
    }
    for (const id of ['baumhoeheFrom', 'baumhoeheTo', 'krDurchmFrom', 'krDurchmTo', 'stDurchmFrom', 'stDurchmTo', 'stUmfangFrom', 'stUmfangTo', 'objectidInput', 'baumnummerInput', 'patenschaftsnummerInput']) {
      const el = document.getElementById(id);
      if (el) el.value = '';
    }
  }
};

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
const districts = Object.keys(districtDict);

export const allDistricts = districts;

export const resolveDistrictKeyByName = (name) => districts.find((d) => districtDict[d] == name);

export const districtSelectionBox = (state) => {
  let htmlCode = '<select id="districtSelection">';
  for (const index in districts) {
    const district = districts[index];
    if (district) {
      htmlCode += '<option id="' + district + '">' + districtDict[district] + '</option>';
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
      return option.attributes['id'].value;
    }
  }
  return '';
};

export const setDistrictInSelectionBox = (state) => {
  const selectionBox = document.getElementById('districtSelection');
  if (selectionBox) {
    for (let index = 0; index < selectionBox.options.length; index++) {
      const option = selectionBox.options[index];
      if (option.attributes['id'].value == state.getLastSelectedDistrict()) {
        selectionBox.selectedIndex = index;
        break;
      }
    }
  }
};

export const handleDistrictChange = (doc, data, state) => {
  const selectionBox = doc.getElementById('districtSelection');
  if (selectionBox && selectionBox.selectedIndex != -1) {
    const selectedDistrict = selectionBox.options[selectionBox.selectedIndex].attributes['id'].value;
    state.setLastSelectedDistrict(selectedDistrict);
    if (selectedDistrict != '') {
      if (!state.isShareLocation()) {
        state.setCurrentPosition(undefined);
      } else {
        state.setShareLocation(false);
      }
      state.setLastCoordinates(undefined);
      state.setSelectedTree(undefined);
      state.setOldLayer(undefined);
      state.getLastTreeLayer().clearLayers();
      state.getTreeMap().removeLayer(state.getLastClusterLayer());
      state.getTreeMap().removeLayer(state.getLastDistrictLayer());
      state.resetStreets();
      state.resetTreeTypes();
      state.resetTreeSpecieses();
      state.resetYearFroms();
      state.resetYearTos();
      state.setStreetExplicitySet(false);
      state.setTreeTypeExplicitySet(false);
      state.setTreeSpeciesExplicitySet(false);
      state.setYearFromExplicitySet(false);
      state.setYearToExplicitySet(false);
      state.setLastSelectedStreet(0);
      state.setLastSelectedTreeType(0);
      state.setLastSelectedTreeSpecies(0);
      state.setLastSelectedYearFrom(0);
      state.setLastSelectedYearTo(0);
      data.loadData(state, selectedDistrict);
      const streetSel = doc.getElementById('streetSelection');
      if (streetSel) streetSel.selectedIndex = 0;
      const treeTypeSel = doc.getElementById('treeTypeSelection');
      if (treeTypeSel) treeTypeSel.selectedIndex = 0;
      const treeSpeciesSel = doc.getElementById('treeSpeciesSelection');
      if (treeSpeciesSel) treeSpeciesSel.selectedIndex = 0;
      const yearFromSel = doc.getElementById('yearFromSelection');
      if (yearFromSel) yearFromSel.selectedIndex = 0;
      const yearToSel = doc.getElementById('yearToSelection');
      if (yearToSel) yearToSel.selectedIndex = 0;
    }
  }
};

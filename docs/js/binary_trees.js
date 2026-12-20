const STRING_COLUMNS = ['standortnr', 'strasse', 'ortsteil', 'baumart_wi', 'baumart_de', 'gattung', 'dat_abgabe'];
const textDecoder = new TextDecoder('utf-8');

export const decodeBinaryTrees = (arrayBuffer) => {
  const view = new DataView(arrayBuffer);
  let offset = 0;

  const magic = textDecoder.decode(new Uint8Array(arrayBuffer, 0, 4));
  if (magic !== 'TRB1') throw new Error('Invalid binary tree file: bad magic');
  offset = 4;

  const count = view.getUint32(offset, true);
  offset += 4;

  const columns = {};
  for (const col of STRING_COLUMNS) {
    const tableSize = view.getUint32(offset, true);
    offset += 4;
    const table = new Array(tableSize);
    for (let i = 0; i < tableSize; i++) {
      const len = view.getUint16(offset, true);
      offset += 2;
      table[i] = textDecoder.decode(new Uint8Array(arrayBuffer, offset, len));
      offset += len;
    }
    const indices = new Uint32Array(count);
    for (let i = 0; i < count; i++) {
      indices[i] = view.getUint32(offset, true);
      offset += 4;
    }
    columns[col] = new Array(count);
    for (let i = 0; i < count; i++) {
      columns[col][i] = table[indices[i]];
    }
  }

  const pflanzjahr = new Array(count);
  for (let i = 0; i < count; i++) {
    const v = view.getInt32(offset, true);
    offset += 4;
    pflanzjahr[i] = v === 0 ? null : v;
  }

  const xcoord = new Float64Array(count);
  for (let i = 0; i < count; i++) {
    xcoord[i] = view.getFloat64(offset, true);
    offset += 8;
  }

  const ycoord = new Float64Array(count);
  for (let i = 0; i < count; i++) {
    ycoord[i] = view.getFloat64(offset, true);
    offset += 8;
  }

  const features = new Array(count);
  for (let i = 0; i < count; i++) {
    features[i] = {
      type: 'Feature',
      properties: {
        standortnr: columns.standortnr[i],
        strasse: columns.strasse[i],
        ortsteil: columns.ortsteil[i],
        baumart_wi: columns.baumart_wi[i],
        baumart_de: columns.baumart_de[i],
        gattung: columns.gattung[i],
        pflanzjahr: pflanzjahr[i],
        dat_abgabe: columns.dat_abgabe[i],
        xcoord: xcoord[i],
        ycoord: ycoord[i],
      },
      geometry: { type: 'Point', coordinates: [xcoord[i], ycoord[i]] },
    };
  }

  return { type: 'FeatureCollection', features };
};

export const fetchBinaryTrees = async (url) => {
  const response = await fetch(url);
  const buffer = await response.arrayBuffer();
  return decodeBinaryTrees(buffer);
};

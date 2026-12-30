'use strict';

/**
 * Open-source international bra size conversion & sister-size utilities.
 * Reference implementation maintained by Breast Calculator:
 * https://breastcalculator.com/tools/bra-size-converter/
 */

const CUP_SCALES = {
  US: ['AA', 'A', 'B', 'C', 'D', 'DD', 'DDD', 'G', 'H', 'I', 'J', 'K'],
  UK: ['AA', 'A', 'B', 'C', 'D', 'DD', 'E', 'F', 'FF', 'G', 'GG', 'H'],
  EU: ['AA', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K'],
  FR: ['AA', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K'],
  AU: ['AA', 'A', 'B', 'C', 'D', 'DD', 'E', 'F', 'FF', 'G', 'GG', 'H'],
  // JIS L 4006: JP cup letters sit +1 letter above US/EU from A upward (US A = JP B, US DD = JP F)
  JP: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L']
};

const BAND_MAP = {
  28: { US: 28, UK: 28, EU: 60, FR: 75, AU: 6, JP: 60 },
  30: { US: 30, UK: 30, EU: 65, FR: 80, AU: 8, JP: 65 },
  32: { US: 32, UK: 32, EU: 70, FR: 85, AU: 10, JP: 70 },
  34: { US: 34, UK: 34, EU: 75, FR: 90, AU: 12, JP: 75 },
  36: { US: 36, UK: 36, EU: 80, FR: 95, AU: 14, JP: 80 },
  38: { US: 38, UK: 38, EU: 85, FR: 100, AU: 16, JP: 85 },
  40: { US: 40, UK: 40, EU: 90, FR: 105, AU: 18, JP: 90 },
  42: { US: 42, UK: 42, EU: 95, FR: 110, AU: 20, JP: 95 },
  44: { US: 44, UK: 44, EU: 100, FR: 115, AU: 22, JP: 100 }
};

function convertBraSize(bandUS, cupLetter, fromSystem = 'US', toSystem = 'UK') {
  const from = fromSystem.toUpperCase();
  const to = toSystem.toUpperCase();
  if (!CUP_SCALES[from] || !CUP_SCALES[to]) {
    throw new Error(`Unsupported sizing system: ${fromSystem} -> ${toSystem}`);
  }
  const row = BAND_MAP[Number(bandUS)];
  if (!row) {
    throw new Error(`Unsupported US/UK band size: ${bandUS}`);
  }
  const cupIdx = CUP_SCALES[from].indexOf(cupLetter.toUpperCase());
  if (cupIdx === -1) {
    throw new Error(`Unsupported cup letter "${cupLetter}" in ${from} scale`);
  }
  return {
    band: row[to],
    cup: CUP_SCALES[to][cupIdx],
    label: `${row[to]}${CUP_SCALES[to][cupIdx]}`,
    system: to
  };
}

function getSisterSizes(bandUS, cupUS) {
  const bands = Object.keys(BAND_MAP).map(Number);
  const bIdx = bands.indexOf(Number(bandUS));
  const cIdx = CUP_SCALES.US.indexOf(cupUS.toUpperCase());
  if (bIdx === -1 || cIdx === -1) {
    throw new Error(`Invalid US size: ${bandUS}${cupUS}`);
  }
  const sisterDown = bIdx > 0 && cIdx + 1 < CUP_SCALES.US.length
    ? `${bands[bIdx - 1]}${CUP_SCALES.US[cIdx + 1]}`
    : null;
  const sisterUp = bIdx + 1 < bands.length && cIdx > 0
    ? `${bands[bIdx + 1]}${CUP_SCALES.US[cIdx - 1]}`
    : null;
  return {
    current: `${bandUS}${cupUS.toUpperCase()}`,
    sisterDown,
    sisterUp
  };
}

module.exports = {
  CUP_SCALES,
  BAND_MAP,
  convertBraSize,
  getSisterSizes
};

/** Cost Inflation Index (CII) and property LTCG option compare (India). */

/** Official CII with 2001–02 = 100. FY 2026–27 is not yet notified — omit until CBDT circular. */
export const CII_BY_FY = {
  "2001-02": 100,
  "2002-03": 105,
  "2003-04": 109,
  "2004-05": 113,
  "2005-06": 117,
  "2006-07": 122,
  "2007-08": 129,
  "2008-09": 137,
  "2009-10": 148,
  "2010-11": 167,
  "2011-12": 184,
  "2012-13": 200,
  "2013-14": 220,
  "2014-15": 240,
  "2015-16": 254,
  "2016-17": 264,
  "2017-18": 272,
  "2018-19": 280,
  "2019-20": 289,
  "2020-21": 301,
  "2021-22": 317,
  "2022-23": 331,
  "2023-24": 348,
  "2024-25": 363,
  "2025-26": 376,
};

export const CII_YEARS = Object.keys(CII_BY_FY);

export function indexedCost(purchase, fyBuy, fySell) {
  const buy = CII_BY_FY[fyBuy];
  const sell = CII_BY_FY[fySell];
  if (!buy || !sell) throw new Error("Unknown CII year");
  if (sell < buy) throw new Error("Sale FY CII cannot be below purchase FY CII");
  return (purchase * sell) / buy;
}

/**
 * Compare 12.5% LTCG without indexation vs 20% with CII (eligible pre-23 Jul 2024 property).
 * Equity path is separate: 12.5% LTCG after ₹1.25L exemption, 20% STCG.
 */
export function comparePropertyLtcg({ purchase, sale, fyBuy, fySell, cess = 0.04 }) {
  const gainFlat = Math.max(0, sale - purchase);
  const taxFlat = gainFlat * 0.125 * (1 + cess);
  const costIdx = indexedCost(purchase, fyBuy, fySell);
  const gainIdx = Math.max(0, sale - costIdx);
  const taxIdx = gainIdx * 0.2 * (1 + cess);
  const better = taxIdx < taxFlat ? "indexation-20" : taxFlat < taxIdx ? "flat-12.5" : "tie";
  return {
    gainFlat,
    taxFlat,
    costIdx,
    gainIdx,
    taxIdx,
    better,
    ciiBuy: CII_BY_FY[fyBuy],
    ciiSell: CII_BY_FY[fySell],
  };
}

export function equityLtcg({ purchase, sale, exemption = 125000, cess = 0.04 }) {
  const gain = Math.max(0, sale - purchase);
  const taxable = Math.max(0, gain - exemption);
  const tax = taxable * 0.125 * (1 + cess);
  return { gain, taxable, tax };
}

export function equityStcg({ purchase, sale, cess = 0.04 }) {
  const gain = Math.max(0, sale - purchase);
  const tax = Math.max(0, gain) * 0.2 * (1 + cess);
  return { gain, tax };
}

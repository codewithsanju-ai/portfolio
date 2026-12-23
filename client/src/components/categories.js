export const CAT = {
  Excel: { icon: 'grid', color: '#22a559' },
  Python: { icon: 'terminal', color: '#f2c94c' },
  'Power BI': { icon: 'chart', color: '#f2a20c' },
  Tableau: { icon: 'pie', color: '#5b8def' },
  SQL: { icon: 'database', color: '#3cc2e0' },
  ML: { icon: 'cpu', color: '#b57bff' },
  Web: { icon: 'globe', color: '#ff5c6c' },
  Other: { icon: 'layers', color: '#9aa0a6' },
};
export const CATEGORIES = Object.keys(CAT);
export const catOf = (c) => CAT[c] || CAT.Other;

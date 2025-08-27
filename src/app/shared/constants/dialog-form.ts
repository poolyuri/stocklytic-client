const COLUMNS_THREE: string = '850px';
const COLUMNS_FOUR: string = '950px';
const ROWS_SIX: string = '560px';
const ROWS_THREE: string = '280px';

const widthGrid: Array<[string | number, string]> = [
  ['default', 'auto'],
  [3, COLUMNS_THREE], // ejemplo: código 3 -> 850px
  [4, COLUMNS_FOUR], // ejemplo: código 4 -> 950px
];

const heightGrid: Array<[string | number, string]> = [
  ['default', 'auto'],
  [3, ROWS_THREE], // ejemplo: código 3 -> 280px
  [6, ROWS_SIX], // ejemplo: código 6 -> 560px
];

function lookup(grid: Array<[string | number, string]>, code: string | number, fallback = 'auto'): string {
  const isMobile = window.innerWidth <= 768;
  if (isMobile) return 'auto';
  const found = grid.find(([k]) => String(k) === String(code));
  return found ? found[1] : fallback;
}

// funciones públicas que recibes un "código" y devuelven el valor del arreglo
const minWidthDialogByCode = (code: string | number) => lookup(widthGrid, code, 'auto');
const minHeightDialogByCode = (code: string | number) => lookup(heightGrid, code, 'auto');

// compatibilidad con las funciones anteriores (opcional)
export const minWidthDialog = (numCols: number) => minWidthDialogByCode(numCols);
export const minHeightDialog = (numRows: number) => minHeightDialogByCode(numRows);

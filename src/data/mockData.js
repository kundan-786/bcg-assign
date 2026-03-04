// Mock city data for inventory/sales dashboard (Historical & Forecast)
// Coordinates [longitude, latitude] for map markers
export const cities = [
  {
    id: 'city-1',
    name: 'City 1',
    coordinates: [-74.006, 40.7128], // New York
    forecastValue: 45.7,
    forecastUnit: 'M',
    forecastPercent: 65,
    trend: 'up',
    chartData: [32, 38, 42, 40, 45, 48, 45.7],
    chartDataPercent: [55, 58, 60, 62, 61, 63, 65],
  },
  {
    id: 'city-2',
    name: 'City 2',
    coordinates: [-0.1276, 51.5074], // London
    forecastValue: 79.2,
    forecastUnit: 'T',
    forecastPercent: 62,
    trend: 'down',
    chartData: [82, 80, 78, 79, 77, 80, 79.2],
    chartDataPercent: [65, 64, 63, 62, 63, 62, 62],
  },
  {
    id: 'city-3',
    name: 'City 3',
    coordinates: [-74.0721, 4.711], // Bogotá
    forecastValue: 567.5,
    forecastUnit: 'M',
    forecastPercent: 56,
    trend: 'up',
    chartData: [420, 480, 520, 510, 540, 555, 567.5],
    chartDataPercent: [48, 50, 52, 54, 53, 55, 56],
  },
  {
    id: 'city-4',
    name: 'City 4',
    coordinates: [3.3792, 6.5244], // Lagos
    forecastValue: 567.9,
    forecastUnit: 'M',
    forecastPercent: 23,
    trend: 'down',
    chartData: [600, 580, 570, 565, 568, 569, 567.9],
    chartDataPercent: [28, 26, 25, 24, 24, 23, 23],
  },
  {
    id: 'city-5',
    name: 'City 5',
    coordinates: [139.6917, 35.6895], // Tokyo
    forecastValue: 23.5,
    forecastUnit: 'T',
    forecastPercent: 85,
    trend: 'up',
    chartData: [18, 19, 20, 21, 22, 23, 23.5],
    chartDataPercent: [78, 80, 82, 83, 84, 84, 85],
  },
  {
    id: 'city-6',
    name: 'City 6',
    coordinates: [-87.6298, 41.8781], // Chicago
    forecastValue: 814.1,
    forecastUnit: 'M',
    forecastPercent: 39,
    trend: 'up',
    chartData: [720, 750, 780, 790, 800, 810, 814.1],
    chartDataPercent: [35, 36, 37, 38, 38, 39, 39],
  },
  // Extra cities for scroll demo (when > 6)
  {
    id: 'city-7',
    name: 'City 7',
    coordinates: [-99.1332, 19.4326], // Mexico City
    forecastValue: 412.3,
    forecastUnit: 'M',
    forecastPercent: 71,
    trend: 'up',
    chartData: [380, 395, 405, 408, 410, 412, 412.3],
    chartDataPercent: [68, 69, 70, 70, 71, 71, 71],
  },
  {
    id: 'city-8',
    name: 'City 8',
    coordinates: [77.209, 28.6139], // Delhi
    forecastValue: 923.4,
    forecastUnit: 'M',
    forecastPercent: 44,
    trend: 'down',
    chartData: [950, 940, 930, 925, 924, 924, 923.4],
    chartDataPercent: [46, 45, 45, 44, 44, 44, 44],
  },
];

// Cities to show as points on the map (subset with coordinates used by map)
export const mapCities = cities.filter((_, i) => i < 4); // First 4 for map points (min 2 required)

export const actionItemsCount = 2;

// Quarter helpers: based on current date — 6 historical + 5 forecast (including current quarter)
function getCurrentQuarter() {
  const d = new Date();
  const year = d.getFullYear();
  const month = d.getMonth();
  const quarter = Math.floor(month / 3) + 1;
  return { year, quarter };
}

function quarterLabel(year, quarter) {
  return `Q${quarter} ${year}`;
}

export function getQuartersFromCurrentDate() {
  const { year: currY, quarter: currQ } = getCurrentQuarter();
  const historical = [];
  for (let i = 6; i >= 1; i--) {
    let q = currQ - i;
    let y = currY;
    while (q <= 0) {
      q += 4;
      y -= 1;
    }
    historical.push(quarterLabel(y, q));
  }
  const forecast = [];
  for (let i = 0; i < 5; i++) {
    let q = currQ + i;
    let y = currY;
    while (q > 4) {
      q -= 4;
      y += 1;
    }
    forecast.push(quarterLabel(y, q));
  }
  return { historical, forecast, all: [...historical, ...forecast] };
}

const { historical: QUARTERS_HISTORICAL, forecast: QUARTERS_FORECAST, all: ALL_QUARTERS } = getQuartersFromCurrentDate();
export { QUARTERS_HISTORICAL, QUARTERS_FORECAST, ALL_QUARTERS };

// Stack categories for Details page sidebar
export const STACK_CATEGORIES = [
  { id: 'BACKLOG', label: 'BACKLOG', count: 218 },
  { id: 'PENDING', label: 'PENDING', count: 7 },
  { id: 'FINAL_SIGNOFF', label: 'FINAL SIGN-OFF', count: 3 },
];

// Generate chart + table data for a stack (placeholder pattern per stack index)
function buildStackChartData(index) {
  const base = 400 + index * 80;
  const hist = QUARTERS_HISTORICAL.map((q, i) => ({
    quarter: q,
    consumption: Math.round(base + i * 45 + (index % 3) * 20),
    aiForecast: null,
    finalForecast: null,
    prevQuarterFinalForecast: null,
    isHistorical: true,
  }));
  const fcast = QUARTERS_FORECAST.map((q, i) => {
    const c = base + 6 * 45 + i * 35 + (index % 2) * 25;
    return {
      quarter: q,
      consumption: i === 0 ? hist[hist.length - 1].consumption : null,
      aiForecast: Math.round(c * (0.92 + (index % 5) * 0.02)),
      finalForecast: Math.round(c * (0.88 + (index % 4) * 0.02)),
      prevQuarterFinalForecast: Math.round(c * (0.85 + (index % 3) * 0.02)),
      isHistorical: false,
    };
  });
  return [...hist, ...fcast];
}

function buildStackTableRows(index) {
  const base = 500000 + index * 80000;
  return [
    {
      label: 'Data 1',
      values: ALL_QUARTERS.map((_, i) => Math.round(base + i * 45000 + (index % 4) * 10000)),
    },
    {
      label: 'Data 2',
      values: ALL_QUARTERS.map((_, i) => Math.round(base * 0.55 + i * 38000 + (index % 3) * 8000)),
    },
    {
      label: 'Data 3',
      values: ALL_QUARTERS.map((_, i) => Math.round(base * 0.48 + i * 32000 + (index % 2) * 6000)),
    },
  ];
}

// Stack cards for Details page sidebar (mock data)
export const stacks = [
  {
    id: 'stack-1',
    stackId: '099837465721',
    name: 'Sample Stack',
    category: 'BACKLOG',
    tags: ['↑ FCAST STAB.', '↑ FCAST ACC.'],
    forecastPercent: 80,
    chartData: buildStackChartData(0),
    tableRows: buildStackTableRows(0),
  },
  {
    id: 'stack-2',
    stackId: '099837465722',
    name: 'Sample Stack',
    category: 'BACKLOG',
    tags: ['↑ FCAST STAB.', '↑ FCAST ACC.'],
    forecastPercent: 78,
    chartData: buildStackChartData(1),
    tableRows: buildStackTableRows(1),
  },
  {
    id: 'stack-3',
    stackId: '099837465723',
    name: 'Sample Stack',
    category: 'BACKLOG',
    tags: ['↑ FCAST STAB.', '↓ FCAST ACC.'],
    forecastPercent: 82,
    chartData: buildStackChartData(2),
    tableRows: buildStackTableRows(2),
  },
  {
    id: 'stack-4',
    stackId: '099837465724',
    name: 'Sample Stack',
    category: 'PENDING',
    tags: ['↑ FCAST STAB.', '↑ FCAST ACC.'],
    forecastPercent: 75,
    chartData: buildStackChartData(3),
    tableRows: buildStackTableRows(3),
  },
  {
    id: 'stack-5',
    stackId: '099837465725',
    name: 'Sample Stack',
    category: 'BACKLOG',
    tags: ['↓ FCAST STAB.', '↑ FCAST ACC.'],
    forecastPercent: 88,
    chartData: buildStackChartData(4),
    tableRows: buildStackTableRows(4),
  },
  {
    id: 'stack-6',
    stackId: '099837465726',
    name: 'Sample Stack',
    category: 'FINAL_SIGNOFF',
    tags: ['↑ FCAST STAB.', '↑ FCAST ACC.'],
    forecastPercent: 72,
    chartData: buildStackChartData(5),
    tableRows: buildStackTableRows(5),
  },
  {
    id: 'stack-7',
    stackId: '099837465727',
    name: 'Sample Stack',
    category: 'BACKLOG',
    tags: ['↑ FCAST STAB.', '↑ FCAST ACC.'],
    forecastPercent: 85,
    chartData: buildStackChartData(6),
    tableRows: buildStackTableRows(6),
  },
  {
    id: 'stack-8',
    stackId: '099837465728',
    name: 'Sample Stack',
    category: 'PENDING',
    tags: ['↑ FCAST STAB.', '↑ FCAST ACC.'],
    forecastPercent: 79,
    chartData: buildStackChartData(7),
    tableRows: buildStackTableRows(7),
  },
];

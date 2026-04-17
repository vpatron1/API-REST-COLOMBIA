/* ==========================================================
   main.js — Dashboard Turismo Colombia
   ❤️ por: Valeria Patrón
   ========================================================== */

const deptData = [
  { dept: 'Antioquia',       count: 7, cats: 4, lat:  5.9 },
  { dept: 'Quindío',         count: 5, cats: 3, lat:  4.6 },
  { dept: 'Cundinamarca',    count: 4, cats: 3, lat:  4.9 },
  { dept: 'Boyacá',          count: 3, cats: 2, lat:  5.8 },
  { dept: 'Bolívar',         count: 3, cats: 2, lat: 10.4 },
  { dept: 'Magdalena',       count: 3, cats: 2, lat: 11.2 },
  { dept: 'Huila',           count: 3, cats: 2, lat:  2.5 },
  { dept: 'Nariño',          count: 2, cats: 2, lat:  1.0 },
  { dept: 'Cauca',           count: 2, cats: 2, lat:  2.3 },
  { dept: 'Santander',       count: 2, cats: 2, lat:  6.7 },
  { dept: 'Valle del Cauca', count: 2, cats: 2, lat:  3.7 },
  { dept: 'Atlántico',       count: 1, cats: 1, lat: 11.0 },
  { dept: 'Guaviare',        count: 1, cats: 1, lat:  2.5 },
  { dept: 'La Guajira',      count: 1, cats: 1, lat: 12.2 },
  { dept: 'Meta',            count: 1, cats: 1, lat:  2.3 },
  { dept: 'Caldas',          count: 1, cats: 1, lat:  4.9 },
  { dept: 'San Andrés',      count: 1, cats: 1, lat: 12.6 },
];

const regions = [
  { label: 'Costa Caribe',         value: 10, color: '#b84a2a' },
  { label: 'Andina Centro',        value: 9,  color: '#3d5a3e' },
  { label: 'Eje Cafetero',         value: 8,  color: '#c9923a' },
  { label: 'Andina Sur',           value: 7,  color: '#6b8f71' },
  { label: 'Orinoquía / Amazonía', value: 4,  color: '#8b5e3c' },
  { label: 'Insular',              value: 2,  color: '#9a7b4f' },
  { label: 'Pacífico',             value: 1,  color: '#5c4033' },
];

const cats = [
  { cat: 'Naturaleza / parques', n: 12 },
  { cat: 'Patrimonio histórico', n: 9  },
  { cat: 'Playas / costa',       n: 5  },
  { cat: 'Museos / cultura',     n: 5  },
  { cat: 'Pueblos patrimonio',   n: 5  },
  { cat: 'Parques temáticos',    n: 3  },
  { cat: 'Volcanes / geología',  n: 2  },
].sort((a, b) => b.n - a.n);

const COLORS = [
  '#b84a2a','#c9923a','#3d5a3e','#6b8f71','#8b5e3c','#5c4033',
  '#9a7b4f','#4a6741','#c47a3c','#7b3f2c','#5a8a60','#b06020',
  '#3a5a42','#8a4a30','#c8a060','#4a7a50','#a06840',
];

const CFG = { responsive: true, displayModeBar: false };

/* ── BUBBLE CHART ── */
function renderBubble() {
  Plotly.newPlot('chartBubble', [{
    type: 'scatter',
    mode: 'markers+text',
    x: deptData.map(d => d.cats),
    y: deptData.map(d => d.lat),
    text: deptData.map(d => d.dept),
    textposition: deptData.map((_, i) => i < 3 ? 'top center' : 'middle right'),
    textfont: { size: 10, family: 'DM Sans', color: '#18120e' },
    marker: {
      size: deptData.map(d => d.count * 10 + 8),
      color: COLORS,
      opacity: 0.85,
      line: { width: 2, color: '#f4efe5' },
    },
    hovertemplate: '<b>%{text}</b><br>Atracciones: %{marker.size}<br>Categorías: %{x}<br>Latitud: %{y:.1f}°N<extra></extra>',
  }], {
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(237,231,217,0.35)',
    font: { family: 'DM Sans', color: '#18120e' },
    margin: { t: 16, r: 16, b: 48, l: 52 },
    showlegend: false,
    xaxis: {
      title: { text: 'Diversidad de categorías temáticas', font: { size: 11 }, standoff: 10 },
      tickvals: [1, 2, 3, 4],
      ticktext: ['1 cat.', '2 cats.', '3 cats.', '4 cats.'],
      gridcolor: 'rgba(184,74,42,0.1)',
      zeroline: false,
    },
    yaxis: {
      title: { text: 'Latitud promedio (°N)', font: { size: 11 }, standoff: 8 },
      gridcolor: 'rgba(184,74,42,0.1)',
      zeroline: false,
    },
  }, CFG);
}

/* ── RANKING ── */
function renderRanking() {
  const sorted = [...deptData].sort((a, b) => b.count - a.count);
  const max = sorted[0].count;
  const container = document.getElementById('rankingList');

  sorted.forEach((d, i) => {
    const pct = Math.round((d.count / max) * 100);
    const isTop = i < 3;
    const item = document.createElement('div');
    item.className = 'ranking-item';
    item.innerHTML = `
      <div class="rank-num ${isTop ? 'top' : ''}">${String(i + 1).padStart(2, '0')}</div>
      <div class="rank-info">
        <div class="rank-name">${d.dept}</div>
        <div class="rank-dept">${d.cats} categor${d.cats > 1 ? 'ías' : 'ía'}</div>
      </div>
      <div class="rank-bar-wrap">
        <div class="rank-bar-bg"><div class="rank-bar-fill" style="width:${pct}%"></div></div>
      </div>
      <div class="rank-score">${d.count}</div>
    `;
    container.appendChild(item);
  });
}

/* ── TREEMAP ── */
function renderTreemap() {
  Plotly.newPlot('chartTreemap', [{
    type: 'treemap',
    labels: regions.map(r => r.label),
    values: regions.map(r => r.value),
    parents: regions.map(() => ''),
    marker: { colors: regions.map(r => r.color), pad: { t: 4, b: 4, l: 4, r: 4 } },
    textfont: { size: 13, family: 'DM Sans', color: '#f4efe5' },
    textinfo: 'label+value',
    hovertemplate: '<b>%{label}</b><br>%{value} atracciones<br>%{percentRoot:.0%} del total<extra></extra>',
  }], {
    paper_bgcolor: 'rgba(0,0,0,0)',
    font: { family: 'DM Sans', color: '#18120e' },
    margin: { t: 0, r: 0, b: 0, l: 0 },
  }, CFG);
}

/* ── CATEGORIES ── */
function renderCategories() {
  const barColors = cats.map((_, i) => {
    if (i === 0) return '#b84a2a';
    if (i === 1) return '#c9923a';
    if (i === 2) return '#6b8f71';
    return '#c8c0b0';
  });

  Plotly.newPlot('chartCat', [{
    type: 'bar',
    orientation: 'h',
    y: cats.map(c => c.cat),
    x: cats.map(c => c.n),
    marker: { color: barColors, opacity: 0.9 },
    text: cats.map(c => `${c.n}`),
    textposition: 'outside',
    textfont: { size: 11, color: '#18120e' },
    hovertemplate: '<b>%{y}</b><br>%{x} atracciones<extra></extra>',
  }], {
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(0,0,0,0)',
    font: { family: 'DM Sans', color: '#18120e', size: 11 },
    margin: { t: 8, r: 36, b: 20, l: 160 },
    showlegend: false,
    xaxis: { gridcolor: 'rgba(184,74,42,0.1)', zeroline: false, range: [0, 14] },
    yaxis: { autorange: 'reversed', gridcolor: 'rgba(0,0,0,0)' },
  }, CFG);
}

/* ── BARS (top departamentos) ── */
function renderBars() {
  const top = deptData.filter(d => d.count >= 2).sort((a, b) => b.count - a.count);

  Plotly.newPlot('chartBars', [{
    type: 'bar',
    x: top.map(d => d.dept),
    y: top.map(d => d.count),
    marker: {
      color: top.map((_, i) => COLORS[i]),
      opacity: 0.9,
    },
    text: top.map(d => d.count),
    textposition: 'outside',
    textfont: { size: 12, color: '#18120e' },
    hovertemplate: '<b>%{x}</b><br>%{y} atracciones<extra></extra>',
  }], {
    paper_bgcolor: 'rgba(0,0,0,0)',
    plot_bgcolor: 'rgba(237,231,217,0.3)',
    font: { family: 'DM Sans', color: '#18120e', size: 11 },
    margin: { t: 16, r: 16, b: 48, l: 32 },
    showlegend: false,
    xaxis: {
      tickangle: -25,
      gridcolor: 'rgba(0,0,0,0)',
      zeroline: false,
    },
    yaxis: {
      gridcolor: 'rgba(184,74,42,0.1)',
      zeroline: false,
      range: [0, 9],
    },
  }, CFG);
}

/* ── INIT ── */
renderBubble();
renderRanking();
renderTreemap();
renderCategories();
renderBars();

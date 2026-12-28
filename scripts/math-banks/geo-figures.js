'use strict';

/** Lightweight inline SVG / table figures for geometry & chart lessons. */
function sectorPath(deg) {
  var r = 50;
  var cx = 80;
  var cy = 75;
  var rad = (deg * Math.PI) / 180;
  // From straight up (12 o'clock), sweep clockwise for SVG with sweep-flag 1.
  var x = cx + r * Math.sin(rad);
  var y = cy - r * Math.cos(rad);
  var large = deg > 180 ? 1 : 0;
  return {
    d: 'M' + cx + ' ' + cy + ' L' + cx + ' ' + (cy - r) +
      ' A' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x.toFixed(1) + ' ' + y.toFixed(1) + ' Z',
    labelX: cx + (r * 0.55) * Math.sin(rad / 2),
    labelY: cy - (r * 0.55) * Math.cos(rad / 2)
  };
}

module.exports = {
  angleRight: function () {
    return '<svg viewBox="0 0 160 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="帶直角記號的角">' +
      '<path d="M30 80 H100 V30" fill="none" stroke="#2a6f7a" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M100 80 H80 V60 H100" fill="none" stroke="#e76f51" stroke-width="3"/></svg>';
  },
  angleAcute: function () {
    // Vertex at (100,85); rays left-horizontal and up-left (~55° acute).
    return '<svg viewBox="0 0 160 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="比較尖的角">' +
      '<path d="M30 85 L100 85 L70 35" fill="none" stroke="#2a6f7a" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M82 85 A18 18 0 0 0 88 70" fill="none" stroke="#e76f51" stroke-width="3"/></svg>';
  },
  angleObtuse: function () {
    // Vertex at (50,80); horizontal ray right + ray up-left (~135° obtuse).
    return '<svg viewBox="0 0 180 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="比較張開的角">' +
      '<path d="M150 80 H50 L10 40" fill="none" stroke="#2a6f7a" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M74 80 A24 24 0 0 0 33 63" fill="none" stroke="#e76f51" stroke-width="3"/></svg>';
  },
  circleRD: function () {
    return '<svg viewBox="0 0 180 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="圓心半徑直徑">' +
      '<circle cx="90" cy="75" r="55" fill="#e8f6f4" stroke="#2a6f7a" stroke-width="3"/>' +
      '<circle cx="90" cy="75" r="3.5" fill="#e76f51"/>' +
      '<line x1="90" y1="75" x2="145" y2="75" stroke="#e76f51" stroke-width="3"/>' +
      '<line x1="35" y1="75" x2="145" y2="75" stroke="#457b9d" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<text x="108" y="68" font-size="12" fill="#e76f51">半徑</text>' +
      '<text x="70" y="98" font-size="12" fill="#457b9d">直徑</text>' +
      '<text x="78" y="70" font-size="11" fill="#333">圓心</text></svg>';
  },
  priceTable: function () {
    return '<table><thead><tr><th>品名</th><th>單價（元）</th></tr></thead>' +
      '<tbody><tr><td>果汁</td><td>25</td></tr><tr><td>麵包</td><td>18</td></tr><tr><td>牛奶</td><td>32</td></tr></tbody></table>';
  },
  classTable: function () {
    return '<table><thead><tr><th>星期</th><th>第一節</th><th>第二節</th></tr></thead>' +
      '<tbody><tr><td>一</td><td>國語</td><td>數學</td></tr><tr><td>二</td><td>英語</td><td>體育</td></tr></tbody></table>';
  },
  parallel: function () {
    return '<svg viewBox="0 0 180 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="兩條不相交的線">' +
      '<line x1="20" y1="35" x2="160" y2="35" stroke="#2a6f7a" stroke-width="4"/>' +
      '<line x1="20" y1="70" x2="160" y2="70" stroke="#2a6f7a" stroke-width="4"/></svg>';
  },
  perpendicular: function () {
    return '<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="相交成直角的兩線">' +
      '<line x1="30" y1="90" x2="140" y2="90" stroke="#2a6f7a" stroke-width="4"/>' +
      '<line x1="85" y1="90" x2="85" y2="25" stroke="#2a6f7a" stroke-width="4"/>' +
      '<path d="M85 90 H100 V75 H85" fill="none" stroke="#e76f51" stroke-width="2.5"/></svg>';
  },
  triangleTypes: function () {
    // Equilateral (side 50), isosceles (equal legs), right triangle.
    return '<svg viewBox="0 0 240 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三角形分類">' +
      '<polygon points="30,90 55,46.7 80,90" fill="#e8f6f4" stroke="#2a6f7a" stroke-width="2"/>' +
      '<text x="35" y="108" font-size="11" fill="#333">正三角形</text>' +
      '<polygon points="110,90 140,35 170,90" fill="#fff1df" stroke="#e76f51" stroke-width="2"/>' +
      '<text x="118" y="108" font-size="11" fill="#333">等腰</text>' +
      '<polygon points="190,90 190,35 235,90" fill="#eef3ff" stroke="#457b9d" stroke-width="2"/>' +
      '<path d="M190 90 H202 V78" fill="none" stroke="#e76f51" stroke-width="2"/>' +
      '<text x="195" y="108" font-size="11" fill="#333">直角</text></svg>';
  },
  barChart: function () {
    // Integer headcounts: Mon 6, Tue 8, Wed 5 (10px per person from baseline y=120).
    return '<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="長條圖">' +
      '<line x1="40" y1="20" x2="40" y2="120" stroke="#666" stroke-width="2"/>' +
      '<line x1="40" y1="120" x2="200" y2="120" stroke="#666" stroke-width="2"/>' +
      '<rect x="55" y="60" width="28" height="60" fill="#2a9d8f"/>' +
      '<rect x="100" y="40" width="28" height="80" fill="#e76f51"/>' +
      '<rect x="145" y="70" width="28" height="50" fill="#457b9d"/>' +
      '<text x="58" y="138" font-size="11">一</text>' +
      '<text x="103" y="138" font-size="11">二</text>' +
      '<text x="148" y="138" font-size="11">三</text>' +
      '<text x="8" y="65" font-size="10">人數</text>' +
      '<text x="60" y="55" font-size="11">6</text>' +
      '<text x="105" y="35" font-size="11">8</text>' +
      '<text x="150" y="65" font-size="11">5</text></svg>';
  },
  lineChart: function () {
    return '<svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="折線圖">' +
      '<line x1="30" y1="20" x2="30" y2="110" stroke="#666" stroke-width="2"/>' +
      '<line x1="30" y1="110" x2="200" y2="110" stroke="#666" stroke-width="2"/>' +
      '<polyline points="50,90 90,50 130,70 170,30" fill="none" stroke="#e76f51" stroke-width="3"/>' +
      '<circle cx="50" cy="90" r="4" fill="#2a6f7a"/><circle cx="90" cy="50" r="4" fill="#2a6f7a"/>' +
      '<circle cx="130" cy="70" r="4" fill="#2a6f7a"/><circle cx="170" cy="30" r="4" fill="#2a6f7a"/>' +
      '<text x="42" y="128" font-size="11">一</text><text x="82" y="128" font-size="11">二</text>' +
      '<text x="122" y="128" font-size="11">三</text><text x="162" y="128" font-size="11">四</text>' +
      '<text x="4" y="60" font-size="10">°C</text></svg>';
  },
  triangleAngles: function () {
    return '<svg viewBox="0 0 180 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三角形內角">' +
      '<polygon points="30,110 90,25 155,110" fill="#e8f6f4" stroke="#2a6f7a" stroke-width="3"/>' +
      '<text x="28" y="125" font-size="13">50°</text>' +
      '<text x="145" y="125" font-size="13">60°</text>' +
      '<text x="82" y="20" font-size="13">?</text></svg>';
  },
  symmetry: function () {
    // Equilateral triangle with three symmetry axes.
    return '<svg viewBox="0 0 160 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="正三角形的對稱軸">' +
      '<polygon points="80,18 128,101 32,101" fill="#fff1df" stroke="#e76f51" stroke-width="2"/>' +
      '<line x1="80" y1="12" x2="80" y2="128" stroke="#457b9d" stroke-width="2" stroke-dasharray="5 3"/>' +
      '<line x1="22" y1="48" x2="128" y2="108" stroke="#457b9d" stroke-width="2" stroke-dasharray="5 3"/>' +
      '<line x1="138" y1="48" x2="32" y2="108" stroke="#457b9d" stroke-width="2" stroke-dasharray="5 3"/>' +
      '<text x="88" y="36" font-size="11" fill="#457b9d">對稱軸</text></svg>';
  },
  prism: function () {
    // Triangular prism: front triangle, back triangle, connecting edges.
    return '<svg viewBox="0 0 180 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三角柱">' +
      '<polygon points="40,50 90,20 90,95 40,125" fill="#d8efe9" stroke="#2a6f7a" stroke-width="2"/>' +
      '<polygon points="90,20 140,50 140,125 90,95" fill="#e8f6f4" stroke="#2a6f7a" stroke-width="2"/>' +
      '<polygon points="40,50 90,20 140,50" fill="#fff1df" stroke="#2a6f7a" stroke-width="2"/>' +
      '<line x1="40" y1="125" x2="90" y2="95" stroke="#2a6f7a" stroke-width="2"/>' +
      '<line x1="90" y1="95" x2="140" y2="125" stroke="#2a6f7a" stroke-width="2"/>' +
      '<text x="70" y="16" font-size="12">三角柱</text></svg>';
  },
  scaleFigs: function () {
    // Side-by-side squares; no numeric answer printed on the figure.
    return '<svg viewBox="0 0 220 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="放大縮小">' +
      '<rect x="30" y="50" width="40" height="40" fill="#e8f6f4" stroke="#2a6f7a" stroke-width="2"/>' +
      '<text x="34" y="110" font-size="11">原圖</text>' +
      '<rect x="110" y="30" width="80" height="80" fill="#fff1df" stroke="#e76f51" stroke-width="2"/>' +
      '<text x="118" y="110" font-size="11">放大後</text></svg>';
  },
  /** @param {number} [deg=90] central angle in degrees */
  sector: function (deg) {
    var angle = deg == null ? 90 : Number(deg);
    var p = sectorPath(angle);
    return '<svg viewBox="0 0 160 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="扇形">' +
      '<circle cx="80" cy="75" r="50" fill="none" stroke="#2a6f7a" stroke-width="2"/>' +
      '<path d="' + p.d + '" fill="#fff1df" stroke="#e76f51" stroke-width="2"/>' +
      '<text x="' + p.labelX.toFixed(1) + '" y="' + p.labelY.toFixed(1) + '" font-size="12">' + angle + '°</text>' +
      '<text x="55" y="130" font-size="12">扇形</text></svg>';
  },
  pieChart: function () {
    // 25% (90°) + 25% (90°) + 50% (180%), starting from top, clockwise.
    // End of 90° from top: (135, 80); end of 180°: (80, 135).
    return '<svg viewBox="0 0 180 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="圓形圖">' +
      '<circle cx="80" cy="80" r="55" fill="#2a9d8f"/>' +
      '<path d="M80 80 L80 25 A55 55 0 0 1 135 80 Z" fill="#e76f51"/>' +
      '<path d="M80 80 L135 80 A55 55 0 0 1 80 135 Z" fill="#457b9d"/>' +
      '<text x="100" y="55" font-size="11" fill="#fff">25%</text>' +
      '<text x="100" y="110" font-size="11" fill="#fff">25%</text>' +
      '<text x="48" y="78" font-size="11" fill="#fff">50%</text>' +
      '<text x="20" y="155" font-size="11">喜歡的水果調查（40人）</text></svg>';
  }
};

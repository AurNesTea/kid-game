'use strict';

/** Lightweight inline SVG & table figures for 108-curriculum science lessons. */
module.exports = {
  plantParts: function () {
    return '<svg viewBox="0 0 220 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="植物的身體構造示意圖">' +
      '<rect x="0" y="115" width="220" height="55" fill="#e9d8c4"/>' +
      '<line x1="0" y1="115" x2="220" y2="115" stroke="#9c7a54" stroke-width="2"/>' +
      '<path d="M105 115 C102 135 88 148 72 156 M105 115 C105 138 106 150 106 162 M105 115 C110 135 125 148 140 156" fill="none" stroke="#8d6748" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="105" y1="115" x2="105" y2="42" stroke="#2a9d8f" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M105 88 Q74 72 64 88 Q78 100 105 90 Z" fill="#52b788" stroke="#2a6f5e" stroke-width="1.8"/>' +
      '<path d="M105 74 Q138 58 148 74 Q134 86 105 76 Z" fill="#52b788" stroke="#2a6f5e" stroke-width="1.8"/>' +
      '<circle cx="105" cy="30" r="14" fill="#ffd166" stroke="#e76f51" stroke-width="2.5"/>' +
      '<circle cx="105" cy="30" r="5" fill="#e76f51"/>' +
      '<text x="158" y="34" font-size="12" fill="#2b2320">花</text>' +
      '<text x="158" y="78" font-size="12" fill="#2b2320">葉</text>' +
      '<text x="120" y="106" font-size="12" fill="#2b2320">莖</text>' +
      '<text x="155" y="148" font-size="12" fill="#2b2320">根</text></svg>';
  },

  insectBody: function () {
    return '<svg viewBox="0 0 240 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="昆蟲身體構造：頭胸腹與六隻腳">' +
      '<ellipse cx="64" cy="65" rx="18" ry="16" fill="#f4a261" stroke="#2b2320" stroke-width="2"/>' +
      '<ellipse cx="106" cy="65" rx="24" ry="20" fill="#e9c46a" stroke="#2b2320" stroke-width="2"/>' +
      '<ellipse cx="164" cy="65" rx="34" ry="22" fill="#2a9d8f" stroke="#2b2320" stroke-width="2"/>' +
      '<path d="M50 53 Q36 34 28 36 M52 57 Q36 48 26 52" fill="none" stroke="#2b2320" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M94 82 L82 108 M106 85 L106 112 M118 82 L130 108" stroke="#2b2320" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M94 48 L82 26 M106 45 L106 22 M118 48 L130 26" stroke="#2b2320" stroke-width="2.4" stroke-linecap="round"/>' +
      '<circle cx="58" cy="60" r="3" fill="#2b2320"/>' +
      '<text x="56" y="122" font-size="12" fill="#2b2320">頭</text>' +
      '<text x="98" y="122" font-size="12" fill="#2b2320">胸（腳長這裡）</text>' +
      '<text x="158" y="102" font-size="12" fill="#2b2320">腹</text></svg>';
  },

  magnetPoles: function () {
    return '<svg viewBox="0 0 260 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="兩塊條形磁鐵 N 極對 N 極示意圖">' +
      '<rect x="18" y="38" width="44" height="32" rx="4" fill="#457b9d" stroke="#2b2320" stroke-width="2"/>' +
      '<rect x="62" y="38" width="44" height="32" rx="4" fill="#e76f51" stroke="#2b2320" stroke-width="2"/>' +
      '<text x="34" y="59" font-size="15" font-weight="700" fill="#fff">S</text>' +
      '<text x="78" y="59" font-size="15" font-weight="700" fill="#fff">N</text>' +
      '<path d="M122 54 L112 48 M122 54 L112 60 M138 54 L148 48 M138 54 L148 60" stroke="#e76f51" stroke-width="2.5" stroke-linecap="round"/>' +
      '<rect x="154" y="38" width="44" height="32" rx="4" fill="#e76f51" stroke="#2b2320" stroke-width="2"/>' +
      '<rect x="198" y="38" width="44" height="32" rx="4" fill="#457b9d" stroke="#2b2320" stroke-width="2"/>' +
      '<text x="170" y="59" font-size="15" font-weight="700" fill="#fff">N</text>' +
      '<text x="214" y="59" font-size="15" font-weight="700" fill="#fff">S</text>' +
      '<text x="86" y="96" font-size="12" fill="#2b2320">同極相對會怎樣？</text></svg>';
  },

  thermometer25: function () {
    return '<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="溫度計液柱停在 25 度 C 處">' +
      '<rect x="74" y="14" width="16" height="100" rx="8" fill="#fff" stroke="#457b9d" stroke-width="2.5"/>' +
      '<circle cx="82" cy="122" r="14" fill="#e76f51" stroke="#457b9d" stroke-width="2.5"/>' +
      '<rect x="78" y="56" width="8" height="62" fill="#e76f51"/>' +
      '<line x1="94" y1="36" x2="108" y2="36" stroke="#2b2320" stroke-width="2"/><text x="114" y="40" font-size="12" fill="#2b2320">30°C</text>' +
      '<line x1="94" y1="56" x2="104" y2="56" stroke="#e76f51" stroke-width="2.5"/><text x="114" y="60" font-size="12" font-weight="700" fill="#e76f51">← 液柱頂端</text>' +
      '<line x1="94" y1="76" x2="108" y2="76" stroke="#2b2320" stroke-width="2"/><text x="114" y="80" font-size="12" fill="#2b2320">20°C</text>' +
      '<line x1="94" y1="96" x2="108" y2="96" stroke="#2b2320" stroke-width="2"/><text x="114" y="100" font-size="12" fill="#2b2320">10°C</text>' +
      '<text x="16" y="60" font-size="12" fill="#457b9d">👀 平視</text></svg>';
  },

  lightShadow: function () {
    return '<svg viewBox="0 0 260 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="手電筒照射物體在右方形成影子">' +
      '<rect x="14" y="50" width="38" height="20" rx="5" fill="#457b9d"/>' +
      '<polygon points="52,46 66,42 66,78 52,74" fill="#e9c46a"/>' +
      '<line x1="68" y1="52" x2="128" y2="38" stroke="#f4a261" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<line x1="68" y1="68" x2="128" y2="82" stroke="#f4a261" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<rect x="128" y="38" width="18" height="44" rx="4" fill="#2a9d8f"/>' +
      '<line x1="146" y1="38" x2="220" y2="20" stroke="#999" stroke-width="1.5" stroke-dasharray="3 3"/>' +
      '<line x1="146" y1="82" x2="220" y2="100" stroke="#999" stroke-width="1.5" stroke-dasharray="3 3"/>' +
      '<rect x="218" y="12" width="10" height="96" fill="#ddd" stroke="#666" stroke-width="1.5"/>' +
      '<rect x="218" y="20" width="10" height="80" fill="#2b2320" opacity=".75"/>' +
      '<text x="16" y="96" font-size="11" fill="#2b2320">光源</text>' +
      '<text x="120" y="102" font-size="11" fill="#2b2320">不透明物</text>' +
      '<text x="206" y="116" font-size="11" fill="#2b2320">影子</text></svg>';
  },

  moonPhases: function () {
    return '<svg viewBox="0 0 280 110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="月相變化示意圖：朔、上弦月、滿月、下弦月">' +
      '<rect x="0" y="0" width="280" height="110" rx="10" fill="#1d3557"/>' +
      '<circle cx="40" cy="48" r="20" fill="#334e68" stroke="#8fb3d9" stroke-width="1.5"/>' +
      '<text x="24" y="90" font-size="11" fill="#fff">農曆初一</text>' +
      '<circle cx="105" cy="48" r="20" fill="#334e68"/>' +
      '<path d="M105 28 A20 20 0 0 1 105 68 Z" fill="#ffd166"/>' +
      '<text x="84" y="90" font-size="11" fill="#fff">上弦(初七八)</text>' +
      '<circle cx="175" cy="48" r="20" fill="#ffd166"/>' +
      '<text x="155" y="90" font-size="11" fill="#fff">滿月(十五)</text>' +
      '<circle cx="240" cy="48" r="20" fill="#334e68"/>' +
      '<path d="M240 28 A20 20 0 0 0 240 68 Z" fill="#ffd166"/>' +
      '<text x="218" y="90" font-size="11" fill="#fff">下弦(廿二三)</text></svg>';
  },

  circuitCompare: function () {
    return '<svg viewBox="0 0 280 125" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="甲為完整通路、乙為電線斷開的斷路">' +
      '<text x="52" y="18" font-size="12" font-weight="700" fill="#2a9d8f">甲電路</text>' +
      '<rect x="24" y="70" width="44" height="22" rx="4" fill="#e9c46a" stroke="#2b2320" stroke-width="2"/>' +
      '<rect x="68" y="75" width="6" height="12" fill="#2b2320"/>' +
      '<text x="34" y="85" font-size="11" fill="#2b2320">−  +</text>' +
      '<circle cx="70" cy="38" r="13" fill="#fff3a0" stroke="#e76f51" stroke-width="2.5"/>' +
      '<path d="M24 81 H14 V38 H57 M74 81 H116 V38 H83" fill="none" stroke="#2a9d8f" stroke-width="2.5"/>' +
      '<text x="186" y="18" font-size="12" font-weight="700" fill="#e76f51">乙電路</text>' +
      '<rect x="164" y="70" width="44" height="22" rx="4" fill="#e9c46a" stroke="#2b2320" stroke-width="2"/>' +
      '<rect x="208" y="75" width="6" height="12" fill="#2b2320"/>' +
      '<text x="174" y="85" font-size="11" fill="#2b2320">−  +</text>' +
      '<circle cx="210" cy="38" r="13" fill="#eee" stroke="#888" stroke-width="2"/>' +
      '<path d="M164 81 H154 V38 H197 M214 81 H256 V62" fill="none" stroke="#e76f51" stroke-width="2.5"/>' +
      '<text x="234" y="54" font-size="11" fill="#e76f51">斷開</text>' +
      '<text x="36" y="114" font-size="11" fill="#2b2320">形成封閉迴路</text>' +
      '<text x="176" y="114" font-size="11" fill="#2b2320">迴路中斷</text></svg>';
  },

  pendulum: function () {
    return '<svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="甲乙兩個單擺比較，甲擺線較短、乙擺線較長">' +
      '<line x1="20" y1="20" x2="200" y2="20" stroke="#2b2320" stroke-width="4"/>' +
      '<line x1="70" y1="20" x2="70" y2="70" stroke="#457b9d" stroke-width="2.5"/>' +
      '<circle cx="70" cy="78" r="10" fill="#e76f51"/>' +
      '<text x="48" y="106" font-size="12" fill="#2b2320">甲（短擺）</text>' +
      '<line x1="155" y1="20" x2="155" y2="108" stroke="#457b9d" stroke-width="2.5"/>' +
      '<circle cx="155" cy="116" r="10" fill="#2a9d8f"/>' +
      '<text x="132" y="136" font-size="12" fill="#2b2320">乙（長擺）</text></svg>';
  },

  sunSeasons: function () {
    return '<svg viewBox="0 0 260 135" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="夏天太陽高度角高影子短，冬天太陽高度角低影子長">' +
      '<line x1="15" y1="110" x2="245" y2="110" stroke="#8d6748" stroke-width="3"/>' +
      '<circle cx="65" cy="24" r="12" fill="#ffd166" stroke="#e76f51" stroke-width="2"/>' +
      '<text x="82" y="28" font-size="11" fill="#e76f51">夏至正午（高）</text>' +
      '<line x1="65" y1="36" x2="88" y2="110" stroke="#f4a261" stroke-width="1.8" stroke-dasharray="4 3"/>' +
      '<circle cx="165" cy="60" r="12" fill="#ffd166" stroke="#457b9d" stroke-width="2"/>' +
      '<text x="182" y="64" font-size="11" fill="#457b9d">冬至正午（低）</text>' +
      '<line x1="165" y1="72" x2="112" y2="110" stroke="#457b9d" stroke-width="1.8" stroke-dasharray="4 3"/>' +
      '<line x1="125" y1="110" x2="125" y2="75" stroke="#2b2320" stroke-width="4"/>' +
      '<text x="115" y="128" font-size="11" fill="#2b2320">直立竹竿</text></svg>';
  },

  flowerParts: function () {
    return '<svg viewBox="0 0 230 145" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="花朵構造：花瓣、雄蕊、雌蕊、花萼">' +
      '<line x1="105" y1="135" x2="105" y2="96" stroke="#2a9d8f" stroke-width="5"/>' +
      '<path d="M105 98 Q82 104 72 92 Q90 88 105 94 Z" fill="#52b788"/>' +
      '<path d="M105 98 Q128 104 138 92 Q120 88 105 94 Z" fill="#52b788"/>' +
      '<ellipse cx="75" cy="66" rx="22" ry="30" transform="rotate(-24 75 66)" fill="#ffb3c1" stroke="#e76f51" stroke-width="2"/>' +
      '<ellipse cx="135" cy="66" rx="22" ry="30" transform="rotate(24 135 66)" fill="#ffb3c1" stroke="#e76f51" stroke-width="2"/>' +
      '<path d="M105 92 V46" stroke="#2a9d8f" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="105" cy="42" r="7" fill="#2a9d8f"/>' +
      '<line x1="92" y1="88" x2="82" y2="52" stroke="#e9c46a" stroke-width="3"/><circle cx="82" cy="50" r="5" fill="#f4a261"/>' +
      '<line x1="118" y1="88" x2="128" y2="52" stroke="#e9c46a" stroke-width="3"/><circle cx="128" cy="50" r="5" fill="#f4a261"/>' +
      '<text x="158" y="38" font-size="11" fill="#2b2320">雌蕊（中間）</text>' +
      '<text x="158" y="58" font-size="11" fill="#2b2320">雄蕊（花粉）</text>' +
      '<text x="158" y="80" font-size="11" fill="#2b2320">花瓣</text>' +
      '<text x="158" y="104" font-size="11" fill="#2b2320">花萼</text></svg>';
  },

  litmusTable: function () {
    return '<table><thead><tr><th>水溶液性質</th><th>藍色石蕊試紙</th><th>紅色石蕊試紙</th></tr></thead>' +
      '<tbody><tr><td>酸性（如醋）</td><td>變紅</td><td>不變色（紅）</td></tr>' +
      '<tr><td>中性（如糖水）</td><td>不變色（藍）</td><td>不變色（紅）</td></tr>' +
      '<tr><td>鹼性（如小蘇打水）</td><td>不變色（藍）</td><td>變藍</td></tr></tbody></table>';
  },

  fireTriangle: function () {
    return '<svg viewBox="0 0 240 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="燃燒三要素：可燃物、助燃物氧氣、達到燃點">' +
      '<polygon points="120,18 46,118 194,118" fill="#fff3cd" stroke="#e76f51" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<text x="94" y="88" font-size="14" font-weight="700" fill="#d4573a">燃燒條件</text>' +
      '<text x="90" y="14" font-size="12" font-weight="700" fill="#2b2320">達到燃點</text>' +
      '<text x="10" y="132" font-size="12" font-weight="700" fill="#2b2320">可燃物</text>' +
      '<text x="152" y="132" font-size="12" font-weight="700" fill="#2b2320">助燃物（氧氣）</text></svg>';
  },

  soundWave: function () {
    return '<svg viewBox="0 0 260 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="甲振動慢為低音，乙振動快為高音">' +
      '<text x="10" y="28" font-size="12" font-weight="700" fill="#457b9d">甲（慢）</text>' +
      '<path d="M68 25 Q95 5 122 25 T176 25 T230 25" fill="none" stroke="#457b9d" stroke-width="3"/>' +
      '<text x="10" y="88" font-size="12" font-weight="700" fill="#e76f51">乙（快）</text>' +
      '<path d="M68 85 Q81 65 94 85 T120 85 T146 85 T172 85 T198 85 T224 85" fill="none" stroke="#e76f51" stroke-width="3"/>' +
      '<text x="68" y="112" font-size="11" fill="#2b2320">相同時間內振動次數越多，音調越高</text></svg>';
  },

  weatherMap: function () {
    return '<svg viewBox="0 0 260 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="地面天氣圖符號：高氣壓 H、低氣壓 L、冷鋒、暖鋒">' +
      '<circle cx="48" cy="45" r="24" fill="#e8f6fc" stroke="#457b9d" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<text x="39" y="53" font-size="22" font-weight="700" fill="#2b7cc4">H</text>' +
      '<text x="26" y="84" font-size="11" fill="#2b2320">高氣壓</text>' +
      '<circle cx="122" cy="45" r="24" fill="#ffece7" stroke="#e76f51" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<text x="115" y="53" font-size="22" font-weight="700" fill="#d4573a">L</text>' +
      '<text x="100" y="84" font-size="11" fill="#2b2320">低氣壓</text>' +
      '<line x1="168" y1="36" x2="246" y2="36" stroke="#2b7cc4" stroke-width="3"/>' +
      '<polygon points="184,36 192,46 200,36" fill="#2b7cc4"/>' +
      '<polygon points="216,36 224,46 232,36" fill="#2b7cc4"/>' +
      '<text x="192" y="60" font-size="11" fill="#2b7cc4">冷鋒</text>' +
      '<line x1="168" y1="92" x2="246" y2="92" stroke="#d4573a" stroke-width="3"/>' +
      '<path d="M184 92 A8 8 0 0 1 200 92 Z" fill="#d4573a"/>' +
      '<path d="M216 92 A8 8 0 0 1 232 92 Z" fill="#d4573a"/>' +
      '<text x="192" y="114" font-size="11" fill="#d4573a">暖鋒</text></svg>';
  },

  heatTransfer: function () {
    return '<svg viewBox="0 0 260 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="熱的傳播三方式：傳導、對流、輻射">' +
      '<rect x="14" y="20" width="70" height="80" rx="10" fill="#fff1df" stroke="#e76f51" stroke-width="2"/>' +
      '<text x="34" y="45" font-size="13" font-weight="700" fill="#d4573a">傳導</text>' +
      '<text x="22" y="70" font-size="11" fill="#2b2320">固體接觸</text>' +
      '<text x="22" y="88" font-size="11" fill="#2b2320">鐵湯匙變燙</text>' +
      '<rect x="95" y="20" width="70" height="80" rx="10" fill="#e8f6fc" stroke="#457b9d" stroke-width="2"/>' +
      '<text x="115" y="45" font-size="13" font-weight="700" fill="#2b7cc4">對流</text>' +
      '<text x="103" y="70" font-size="11" fill="#2b2320">液氣體流動</text>' +
      '<text x="103" y="88" font-size="11" fill="#2b2320">熱升冷降</text>' +
      '<rect x="176" y="20" width="70" height="80" rx="10" fill="#fff8d6" stroke="#e9c46a" stroke-width="2"/>' +
      '<text x="196" y="45" font-size="13" font-weight="700" fill="#b37b00">輻射</text>' +
      '<text x="184" y="70" font-size="11" fill="#2b2320">不需介質</text>' +
      '<text x="184" y="88" font-size="11" fill="#2b2320">陽光曬暖</text></svg>';
  },

  riverBend: function () {
    return '<svg viewBox="0 0 240 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="彎曲河道示意圖：外側凹岸侵蝕、內側凸岸堆積">' +
      '<path d="M15 24 Q130 16 140 60 Q150 104 225 96" fill="none" stroke="#7ec8e3" stroke-width="34" stroke-linecap="round"/>' +
      '<path d="M15 24 Q130 16 140 60 Q150 104 225 96" fill="none" stroke="#2b7cc4" stroke-width="2" stroke-dasharray="6 4"/>' +
      '<text x="155" y="40" font-size="12" font-weight="700" fill="#d4573a">外側（凹岸）</text>' +
      '<text x="155" y="56" font-size="11" fill="#2b2320">水流快→侵蝕</text>' +
      '<text x="20" y="84" font-size="12" font-weight="700" fill="#2a9d8f">內側（凸岸）</text>' +
      '<text x="20" y="100" font-size="11" fill="#2b2320">水流慢→堆積</text></svg>';
  },

  electromagnet: function () {
    return '<svg viewBox="0 0 260 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="漆包線纏繞鐵棒連接電池組成電磁鐵">' +
      '<rect x="65" y="34" width="130" height="18" rx="6" fill="#9ea3a8" stroke="#2b2320" stroke-width="2"/>' +
      '<path d="M88 30 Q94 56 100 30 Q106 56 112 30 Q118 56 124 30 Q130 56 136 30 Q142 56 148 30 Q154 56 160 30 Q166 56 172 30" fill="none" stroke="#e76f51" stroke-width="3"/>' +
      '<path d="M88 34 V86 H108 M172 34 V86 H156" fill="none" stroke="#e76f51" stroke-width="2.5"/>' +
      '<rect x="108" y="76" width="44" height="20" rx="4" fill="#e9c46a" stroke="#2b2320" stroke-width="2"/>' +
      '<rect x="152" y="80" width="5" height="12" fill="#2b2320"/>' +
      '<text x="118" y="90" font-size="11" fill="#2b2320">電池</text>' +
      '<text x="16" y="47" font-size="11" fill="#2b2320">軟鐵棒</text>' +
      '<text x="198" y="47" font-size="11" fill="#2b2320">吸引迴紋針</text></svg>';
  },

  lever: function () {
    return '<svg viewBox="0 0 260 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="槓桿示意圖：支點在中間偏左，施力臂比抗力臂長">' +
      '<line x1="28" y1="68" x2="232" y2="52" stroke="#2b2320" stroke-width="5" stroke-linecap="round"/>' +
      '<polygon points="88,63 74,94 102,94" fill="#e76f51" stroke="#2b2320" stroke-width="2"/>' +
      '<rect x="26" y="44" width="24" height="22" rx="4" fill="#457b9d"/>' +
      '<text x="20" y="38" font-size="11" fill="#457b9d">抗力點(重物)</text>' +
      '<text x="76" y="110" font-size="11" font-weight="700" fill="#d4573a">支點</text>' +
      '<path d="M222 24 V48 M216 40 L222 48 L228 40" fill="none" stroke="#2a9d8f" stroke-width="2.5" stroke-linecap="round"/>' +
      '<text x="184" y="20" font-size="11" font-weight="700" fill="#2a9d8f">施力點（力臂長）</text></svg>';
  },

  pulley: function () {
    return '<svg viewBox="0 0 260 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="左為定滑輪、右為動滑輪">' +
      '<line x1="16" y1="16" x2="244" y2="16" stroke="#2b2320" stroke-width="4"/>' +
      '<line x1="65" y1="16" x2="65" y2="42" stroke="#2b2320" stroke-width="3"/>' +
      '<circle cx="65" cy="48" r="14" fill="#e9c46a" stroke="#2b2320" stroke-width="2"/>' +
      '<line x1="51" y1="48" x2="51" y2="92" stroke="#457b9d" stroke-width="2.5"/>' +
      '<line x1="79" y1="48" x2="79" y2="96" stroke="#e76f51" stroke-width="2.5"/>' +
      '<rect x="40" y="92" width="22" height="18" rx="3" fill="#457b9d"/>' +
      '<text x="36" y="124" font-size="11" font-weight="700" fill="#2b2320">定滑輪</text>' +
      '<line x1="176" y1="16" x2="176" y2="66" stroke="#457b9d" stroke-width="2.5"/>' +
      '<circle cx="190" cy="66" r="14" fill="#7bd389" stroke="#2b2320" stroke-width="2"/>' +
      '<line x1="204" y1="66" x2="204" y2="24" stroke="#e76f51" stroke-width="2.5"/>' +
      '<line x1="190" y1="80" x2="190" y2="94" stroke="#2b2320" stroke-width="2.5"/>' +
      '<rect x="179" y="94" width="22" height="18" rx="3" fill="#457b9d"/>' +
      '<text x="164" y="124" font-size="11" font-weight="700" fill="#2b2320">動滑輪</text></svg>';
  },

  foodChain: function () {
    return '<svg viewBox="0 0 280 95" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="食物鏈：綠色植物到蝗蟲到青蛙到老鷹">' +
      '<rect x="8" y="26" width="54" height="36" rx="10" fill="#d8f3dc" stroke="#2a9d8f" stroke-width="2"/>' +
      '<text x="17" y="49" font-size="12" fill="#2b2320">🌿植物</text>' +
      '<text x="65" y="49" font-size="14" fill="#e76f51">→</text>' +
      '<rect x="82" y="26" width="54" height="36" rx="10" fill="#fff3cd" stroke="#e9c46a" stroke-width="2"/>' +
      '<text x="91" y="49" font-size="12" fill="#2b2320">🦗蝗蟲</text>' +
      '<text x="139" y="49" font-size="14" fill="#e76f51">→</text>' +
      '<rect x="156" y="26" width="54" height="36" rx="10" fill="#e8f6fc" stroke="#457b9d" stroke-width="2"/>' +
      '<text x="165" y="49" font-size="12" fill="#2b2320">🐸青蛙</text>' +
      '<text x="213" y="49" font-size="14" fill="#e76f51">→</text>' +
      '<rect x="230" y="26" width="44" height="36" rx="10" fill="#ffece7" stroke="#e76f51" stroke-width="2"/>' +
      '<text x="235" y="49" font-size="12" fill="#2b2320">🦅鷹</text>' +
      '<text x="12" y="80" font-size="11" fill="#2a9d8f">生產者</text>' +
      '<text x="130" y="80" font-size="11" fill="#457b9d">消費者（能量往箭頭方向傳遞）</text></svg>';
  }
};

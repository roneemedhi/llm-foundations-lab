import assert from "node:assert";
// WCAG AA contrast for the semantic text pairs used in both themes.
function lum(hex) {
  const c = hex.replace('#','').match(/../g).map((v) => { v = parseInt(v,16)/255;
    return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
  return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
}
function ratio(a,b) { const x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
const pairs = [
  ["#243024", "#fdf6e3"],
  ["#243024", "#fffaf0"],
  ["#44543e", "#fdf6e3"],
  ["#44543e", "#fffaf0"],
  ["#ffffff", "#b34a08"],
  ["#b34a08", "#fdf6e3"],
  ["#eef5e4", "#17211a"],
  ["#eef5e4", "#1d2a20"],
  ["#c9d8bc", "#17211a"],
  ["#c9d8bc", "#1d2a20"],
  ["#2a1500", "#ffb454"],
  ["#ffb454", "#17211a"],
  ["#4a3b00", "#ffe98a"]
];
for (const [fg,bg] of pairs) assert.ok(ratio(fg,bg) >= 4.5, `${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("llm-foundations-lab theme contrast tests passed");

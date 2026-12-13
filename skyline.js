/* Providence at night, drawn in code: State House dome, Biltmore, 50 Kennedy,
   the Superman Building, Turks Head, One Financial, Textron, the river and WaterFire. */
(function () {
  var host = document.querySelector(".world");
  if (!host) return;
  var seed = 11;
  function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  function ri(a, b) { return a + Math.floor(rnd() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(rnd() * a.length)]; }
  var o = [], G = 400;
  var FAR = "#5a3aa0", FAR2 = "#4a2f8c", MID = "#2c1a5e", NEAR = "#1b0f3d", LIT = "#8c6ad6", COL = "#7a58c4";
  var WIN = ["#ff8fe0", "#ffb36b", "#c9a7ff", "#7fe3ff"];
  function R(x, y, w, h, f, ex) { o.push('<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (ex || "") + "/>"); }
  function P(d, f, ex) { o.push('<path d="' + d + '" fill="' + f + '"' + (ex || "") + "/>"); }
  function win(x, y, w, h, dens, cols, sx, sy) {
    sx = sx || 8; sy = sy || 11;
    for (var yy = y + 6; yy < y + h - 6; yy += sy)
      for (var xx = x + 4; xx < x + w - 4; xx += sx)
        if (rnd() < dens) R(xx, yy, 3, 4, pick(cols || WIN));
  }
  // far haze skyline
  o.push('<g opacity=".7">');
  for (var x = -1000; x < 2600;) {
    var w = ri(30, 70), h = (x > 480 && x < 1140) ? ri(40, 90) : ri(60, 170);
    R(x, G - h, w, h, "#6b48b4"); x += w + ri(-6, 4);
  }
  o.push("</g>");
  // State House on Smith Hill
  P("M470 " + G + " Q610 300 750 " + G + "Z", "#3b2478");
  R(520, 322, 180, 40, FAR); R(505, 345, 210, 20, FAR);
  for (var c = 530; c < 700; c += 12) R(c, 326, 5, 30, COL);
  R(590, 300, 40, 24, FAR); P("M590 300 L610 288 L630 300Z", FAR);
  R(585, 262, 50, 38, FAR); for (c = 589; c < 632; c += 7) R(c, 268, 3, 26, COL);
  P("M580 264 Q580 214 610 210 Q640 214 640 264Z", LIT);
  R(604, 194, 12, 18, LIT); P("M604 194 Q610 184 616 194Z", LIT);
  R(609, 174, 2, 12, "#ffd6f4"); o.push('<circle cx="610" cy="172" r="3" fill="#ffd6f4" class="glint"/>');
  [532, 676].forEach(function (t) { R(t, 300, 14, 22, FAR); P("M" + t + " 300 Q" + (t + 7) + " 288 " + (t + 14) + " 300Z", LIT); });
  // Biltmore + rooftop sign frame
  R(760, 236, 62, G - 236, FAR2); win(760, 240, 62, G - 240, .4);
  R(772, 214, 38, 16, "none", ' stroke="#ff2bd6" stroke-width="2" class="sign"'); R(778, 230, 2, 6, FAR2); R(802, 230, 2, 6, FAR2);
  // 50 Kennedy Plaza
  R(830, 190, 44, G - 190, FAR2); P("M830 190 L852 168 L874 190Z", FAR2); win(830, 195, 44, G - 195, .35);
  // Superman Building
  var S = "#4b2f90";
  R(880, 150, 84, G - 150, S); R(870, 200, 10, G - 200, S); R(964, 200, 10, G - 200, S);
  R(892, 118, 60, 32, S); R(902, 92, 40, 26, S);
  for (var ax = 906; ax < 940; ax += 9) P("M" + ax + " 116 v-14 q3.5 -5 7 0 v14z", "#ffb36b", ' opacity=".9"');
  R(912, 74, 20, 18, S); P("M912 74 L922 58 L932 74Z", S); R(921, 44, 2, 14, S);
  o.push('<circle cx="922" cy="44" r="2.6" fill="#ff2a3d" class="beacon"/>');
  for (var vx = 888; vx < 960; vx += 10) R(vx, 156, 3, G - 170, "#5b3ba6");
  win(880, 160, 84, G - 170, .22, ["#ffb36b", "#ff8fe0"], 10, 12);
  // Turks Head
  P("M978 " + G + " L978 214 L1000 204 L1010 214 L1010 " + G + "Z", FAR2); win(978, 218, 32, G - 218, .4);
  // One Financial Plaza
  R(1018, 150, 52, G - 150, "#3f2780"); R(1024, 140, 40, 10, "#3f2780");
  for (var yy = 158; yy < G - 8; yy += 9) R(1022, yy, 44, 2, pick(["#7fe3ff", "#5b3ba6", "#5b3ba6"]));
  // Textron
  R(1078, 176, 42, G - 176, FAR2); win(1078, 182, 42, G - 182, .45, ["#7fe3ff", "#c9a7ff"]);
  // mid layer either side
  [[-1000, 470], [1130, 2600]].forEach(function (span) {
    for (var x = span[0]; x < span[1];) {
      var w = ri(34, 80), h = ri(70, 190);
      R(x, G - h, w, h, MID); win(x, G - h, w, h, .42);
      if (rnd() < .25) { R(x + (w >> 1) - 1, G - h - 12, 2, 12, MID); o.push('<circle cx="' + (x + (w >> 1)) + '" cy="' + (G - h - 13) + '" r="2" fill="#ff2a3d" class="beacon"/>'); }
      if (rnd() < .2) { var tx = x + 8, ty = G - h; R(tx, ty - 16, 3, 16, MID); R(tx + 16, ty - 16, 3, 16, MID); P("M" + (tx - 2) + " " + (ty - 16) + " h23 v-12 q-11.5 -8 -23 0z", MID); }
      x += w + ri(2, 10);
    }
  });
  // river walk row
  for (x = 470; x < 1130;) { var w2 = ri(40, 70), h2 = ri(26, 52); R(x, G - h2, w2, h2, NEAR); win(x, G - h2, w2, h2, .5, ["#ffb36b", "#ff8fe0"]); x += w2 + ri(4, 14); }
  // river + reflections + bridge
  R(-1000, G, 3600, 100, "url(#river)");
  for (var i = 0; i < 150; i++) R(ri(-1000, 2600), ri(G + 6, 495), ri(10, 46), 2, pick(WIN), ' opacity="' + pick([.25, .4, .55]) + '"');
  P("M300 " + G + " h220 v16 h-220z", NEAR);
  for (ax = 306; ax < 520; ax += 44) P("M" + ax + " " + (G + 16) + " q16 -14 32 0z", "#2a1a55");
  // WaterFire braziers
  var k = 0;
  for (var fx = -940; fx < 2600; fx += 96, k++) {
    var fy = G + 34 + (k % 2) * 22;
    o.push('<g class="fire" style="animation-delay:' + ((k % 5) * .37).toFixed(2) + 's"><circle cx="' + fx + '" cy="' + (fy - 6) + '" r="16" fill="url(#fg)"/>' +
      '<path d="M' + (fx - 6) + " " + fy + ' h12 l-3 7 h-6z" fill="#120a26"/><path d="M' + (fx - 5) + " " + fy + ' q5 -16 10 0z" fill="#ffb36b"/><path d="M' + (fx - 2.5) + " " + fy + ' q2.5 -9 5 0z" fill="#fff1d6"/></g>');
  }
  var svg = '<svg class="city" viewBox="0 0 1600 500" preserveAspectRatio="xMidYMax slice"><defs>' +
    '<linearGradient id="river" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1f73"/><stop offset="1" stop-color="#120a2a"/></linearGradient>' +
    '<radialGradient id="fg"><stop offset="0" stop-color="#ff9a3d" stop-opacity=".9"/><stop offset="1" stop-color="#ff2bd6" stop-opacity="0"/></radialGradient>' +
    "</defs>" + o.join("") + "</svg>";
  var fog = host.querySelector(".fog");
  if (fog) fog.insertAdjacentHTML("beforebegin", svg); else host.insertAdjacentHTML("beforeend", svg);

  // Phones: landmarks sit in the middle. Wide screens: slide the view so the
  // State House and the Superman Building stand to the right of the content column.
  var el = host.querySelector(".city");
  function frame() {
    var W = window.innerWidth;
    if (W < 1000) { el.setAttribute("viewBox", "0 0 1600 500"); el.setAttribute("preserveAspectRatio", "xMidYMax slice"); return; }
    var s = Math.max(W / 1600, el.getBoundingClientRect().height / 500);
    var x0 = Math.round(752 - (W / 2 + 300) / s);
    el.setAttribute("preserveAspectRatio", "xMinYMax slice");
    el.setAttribute("viewBox", x0 + " 0 " + Math.round(W / s) + " 500");
  }
  frame();
  window.addEventListener("resize", frame);
})();

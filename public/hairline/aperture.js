/* Aperture figure drawn for this portfolio on the Hairline engine
 * (@lucasmarkes/hairline by Lucas Marques, MIT License). */
/**
 * Aperture: an isometric camera that answers the pointer as one machine.
 * Pointer near the lens closes the blades toward f/16; pointer far opens
 * them toward f/1.8. The body leans a breath toward the hand, the barrel
 * breathes out as the iris opens, the aperture ring turns with the f-stop,
 * and very near the lens the shutter button presses and the finder dot
 * lights. Continuous input, so springs drive every number; the hit test
 * reads distance to the lens centre in screen space, a fixed point that
 * never moves, so nothing can flicker under the pointer.
 * The slider scales how far the blades sweep.
 */
const {
  Cam, clamp, facing, fit, hull, lerp, open, poly, prism, proj, rad, ringAt,
  rings, seg, spring, stepS, disposer, mk, pointer, reflect, register,
} = HL;

const REST = 0.78;              // rest openness: about f/2.9, composed, not flat
const BLADES = 8;
const LC = [0, 40, 50];         // lens centre, world: x, y (front), z
const LR = 27;                  // lens barrel radius
const IR = 21;                  // iris rim radius inside the barrel

/** f-stop for an openness 0..1, on the real geometric scale f/1.8 to f/16. */
const fstop = (o) => 1.8 * Math.pow(16 / 1.8, 1 - o);
const flabel = (o) => "f/" + (fstop(o) < 10 ? fstop(o).toFixed(1) : Math.round(fstop(o)));

/** A point on the lens face: angle a, radius r, at depth y. */
const face = (P, a, r, y) => P(LC[0] + r * Math.cos(a), y, LC[2] + r * Math.sin(a));

/** Circle samples on the lens face. */
const disc = (P, r, y, n = 40) => {
  const pts = [];
  for (let i = 0; i < n; i++) pts.push(face(P, (i / n) * Math.PI * 2, r, y));
  return pts;
};

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let sweep = value;

  const C = Cam(45, 0.5, 1.9);
  fit(C, [[-52, -20, 0], [52, 44, 0], [-52, 44, 0], [52, -20, 0],
          [-52, -20, 92], [52, -20, 92], [0, 44, 80]], 200, 166);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg);

  // ground shadow plate and reflection under the body
  const [bodyRing, bodyInner] = rings(-52, -20, 52, 20, 10, 2);
  reflect(svg, g, P, front, bodyRing, 0, 12);

  const cam = mk("g", {}, g);

  // camera body: one rounded solid, plus a top plate step and a grip crease
  const body = mk("g", {}, cam);
  const bodySil = mk("path", { class: "sil" }, body);
  const bodyCr = mk("path", { class: "nf lo" }, body);
  const b = prism(P, front, bodyRing, bodyInner, 14, 86);
  bodySil.setAttribute("d", b.sil);
  bodyCr.setAttribute("d", b.crease);
  const [topRing, topInner] = rings(-30, -16, 6, 14, 6, 1.6);
  const top = prism(P, front, topRing, topInner, 86, 94);
  mk("path", { d: top.sil, class: "sil" }, body);
  mk("path", { d: top.crease, class: "nf lo" }, body);
  // viewfinder window on the front
  const vf = [[-44, 20, 74], [-30, 20, 74], [-30, 20, 64], [-44, 20, 64]]
    .map(([x, y, z]) => P(x, y, z));
  mk("path", { d: poly(vf), class: "nf lo" }, body);
  const vfC = P(-37, 20, 69);
  const vfDot = mk("circle", { cx: vfC[0], cy: vfC[1], r: 1.8, class: "dot off" }, body);
  const shutC = P(-8, 4, 94);
  const shutter = mk("g", {}, body);
  mk("path", { d: poly([[-13, -1, 94], [-3, -1, 94], [-3, 9, 94], [-13, 9, 94]]
    .map(([x, y, z]) => P(x, y, z))), class: "sil" }, shutter);
  mk("circle", { cx: shutC[0], cy: shutC[1], r: 2.4, class: "nf lo" }, shutter);

  // lens barrel: hull of back and front discs, front rim, inner rim.
  // The front face breathes with openness, so these redraw in draw().
  const barrel = mk("g", {}, cam);
  const barrelSil = mk("path", { class: "sil" }, barrel);
  const rim = mk("path", { class: "nf sil hi" }, barrel);
  const innerRim = mk("path", { class: "nf lo" }, barrel);
  const ticks = [];
  for (let i = 0; i < BLADES; i++) ticks.push(mk("path", { class: "nf lo" }, barrel));

  // iris blades: opaque plates from the rim to the opening edge
  const blades = [];
  for (let i = 0; i < BLADES; i++) blades.push(mk("path", { class: "sil" }, barrel));
  const opening = mk("path", { class: "nf" }, barrel);
  const pupil = mk("circle", { r: 2.2, class: "dot" }, barrel);

  const centre = face(P, 0, 0, LC[1]);
  pupil.setAttribute("cx", centre[0]);
  pupil.setAttribute("cy", centre[1]);

  const openSp = spring(REST);
  const leanSp = spring(0);    // body lean toward the hand, -1..1
  const liftSp = spring(0);    // body rise/fall with pointer height, -1..1
  const pressSp = spring(0);   // shutter press, 0..1
  let drawn = "", active = false;

  function draw(o) {
    const key = [o, leanSp.x, liftSp.x, pressSp.x]
      .map((v) => v.toFixed(4)).join(",");
    if (key === drawn) return;
    drawn = key;
    const tx = leanSp.x * 5, ty = liftSp.x * 3.5;
    const tilt = leanSp.x * 1.6;
    cam.setAttribute("transform",
      `translate(${tx.toFixed(2)} ${ty.toFixed(2)}) rotate(${tilt.toFixed(2)} 200 190)`);
    shutter.setAttribute("transform",
      `translate(0 ${(pressSp.x * 2.6).toFixed(2)})`);
    vfDot.setAttribute("class", pressSp.x > 0.55 ? "dot" : "dot off");
    const fy = LC[1] + (o - REST) * 9;
    barrelSil.setAttribute("d",
      poly(hull(disc(P, LR, 18).concat(disc(P, LR, fy)))));
    rim.setAttribute("d", poly(disc(P, LR, fy)));
    innerRim.setAttribute("d", poly(disc(P, IR + 2.5, fy)));
    const ringTurn = lerp(0.55, -0.25, o);
    for (let i = 0; i < BLADES; i++) {
      const a = (i / BLADES) * Math.PI * 2 + ringTurn;
      ticks[i].setAttribute("d",
        seg(face(P, a, LR - 4.6, fy), face(P, a, LR - 1.6, fy)));
    }
    // opening radius on the f-scale: area halves per stop, radius follows sqrt
    const rOpen = IR * Math.sqrt(Math.pow(1.8 / fstop(o), 2)) * sweep;
    const r = clamp(rOpen, 2.6, IR - 0.5);
    const twist = lerp(0.9, 0.12, o);   // blades rotate as they close
    for (let i = 0; i < BLADES; i++) {
      const a0 = (i / BLADES) * Math.PI * 2;
      const a1 = ((i + 1.6) / BLADES) * Math.PI * 2;
      const pts = [];
      for (let k = 0; k <= 6; k++) pts.push(face(P, lerp(a0, a1, k / 6), IR, fy));
      pts.push(face(P, a1 + twist, r, fy));
      pts.push(face(P, a0 + twist, r, fy));
      blades[i].setAttribute("d", poly(pts));
    }
    const edge = [];
    for (let i = 0; i < BLADES; i++) {
      edge.push(face(P, (i / BLADES) * Math.PI * 2 + twist, r, fy));
    }
    opening.setAttribute("d", poly(edge));
    opening.classList.toggle("hi", active);
    rim.classList.toggle("hi", !active);
    pupil.setAttribute("class", o < 0.18 ? "dot" : "dot m");
    const pc = face(P, 0, 0, fy);
    pupil.setAttribute("cx", pc[0]);
    pupil.setAttribute("cy", pc[1]);
    read.textContent = active ? flabel(o) : "rest";
  }

  const B = register(stage, (dt) => {
    const moving = [openSp, leanSp, liftSp, pressSp]
      .map((sp) => stepS(sp, dt)).some(Boolean);
    draw(openSp.x);
    return moving;
  });
  bag.add(B.unregister);
  draw(REST);

  bag.add(pointer(stage, {
    move: ([x, y]) => {
      active = true;
      const d = Math.hypot(x - centre[0], y - centre[1]);
      openSp.t = clamp((d - 26) / 190, 0, 1);
      leanSp.t = clamp((x - 200) / 170, -1, 1);
      liftSp.t = clamp((y - 170) / 150, -1, 1);
      pressSp.t = d < 62 ? 1 : 0;
      drawn = "";
      B.wake();
    },
    leave: () => {
      active = false;
      openSp.t = REST;
      leanSp.t = 0;
      liftSp.t = 0;
      pressSp.t = 0;
      drawn = "";
      B.wake();
    },
  }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { sweep = v; drawn = ""; draw(openSp.x); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "aperture",
  means: "A camera lens whose iris closes toward f/16 as the pointer nears, and opens to f/1.8 as it leaves.",
  rules: [1, 3, 4, 5, 8],
  range: [0.7, 1, 1.25],
  tour: [[340, 70], [162, 178], [300, 250], null],
  mount,
});

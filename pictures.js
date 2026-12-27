// Simple drawings for the steps. Each entry is [description, drawing].
const PICTURES = (() => {
  const INK = "#16293d";
  const body = `<path d="M84 14C112 10 128 34 122 64c-2 12-8 18-14 20l-16-4c0-14 8-28 2-38-4-8-14-6-22-6-6-6 0-20 12-22Z" fill="#c9d3da" stroke="${INK}" stroke-width="3"/><circle cx="108" cy="42" r="4" fill="${INK}"/>`;
  const drawer = (turn = 0) => `<path transform="rotate(${turn} 107 84)" d="M92 80l16 4c-2 13-12 18-20 14-3-6 1-12 4-18Z" fill="#7d94a3" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
  const tube = (colour = "#5b8fb9", width = 5) => `<path d="M72 26C50 20 36 34 36 60" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round"/>`;
  const mould = `<path d="M29 58h14c12 8 11 28-3 34-14 5-29-2-27-17 1-8 8-14 16-17Z" fill="#f2c9ad" stroke="${INK}" stroke-width="3"/>`;
  const dome = (x, y) => `<path d="M${x - 13} ${y + 16}c0-22 26-22 26 0Z" fill="#dfe7ec" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
  const battery = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e6d9a8" stroke="${INK}" stroke-width="3"/><path d="M${x - 6} ${y}h12M${x} ${y - 6}v12" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  const arrow = (d, hx, hy, turn) => `<path d="${d}" fill="none" stroke="#17605b" stroke-width="5" stroke-linecap="round"/><path transform="translate(${hx} ${hy}) rotate(${turn})" d="M-9-8 5 0-9 8Z" fill="#17605b"/>`;
  const ear = `<path d="M62 104C52 92 60 84 50 72 34 52 42 16 76 14c32-2 44 28 32 50-8 14-16 16-18 28-2 14-18 22-28 12Z" fill="#f2c9ad" stroke="${INK}" stroke-width="3"/><path d="M60 52c0-20 30-24 34-4 2 12-14 14-14 26" fill="none" stroke="#b97f5c" stroke-width="4" stroke-linecap="round"/>`;

  return {
    drawerOpen: ["Hearing aid with its battery drawer swung open and the battery coming out", body + drawer(-70) + tube() + mould + battery(82, 104, 11)],
    drawerClosed: ["Hearing aid with its battery drawer closed", body + drawer() + tube() + mould + arrow("M66 108c6 4 12 2 16-2", 86, 101, -50)],
    peel: ["Sticker being peeled off a small round battery", battery(66, 68, 32) + `<path d="M66 36c18 0 32 14 32 32 14-2 24-14 26-32-20-14-42-12-58 0Z" fill="#f08c3a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` + arrow("M112 74c12-4 20-14 22-26", 135, 44, -82)],
    batteryIn: ["Battery with a plus sign going into the open drawer", body + drawer(-70) + battery(66, 92, 14) + arrow("M86 100c8 2 14 1 20-3", 112, 94, -30)],
    newTube: ["New thin tubes with soft tips already on, one marked red for right and one marked blue for left", ["#c22f22", "#2c59c0"].map((c, i) => `<g transform="translate(${i * 74} 0)"><path d="M16 22c34-4 34 14 34 44" fill="none" stroke="#9fb9cc" stroke-width="6" stroke-linecap="round"/><circle cx="17" cy="22" r="10" fill="${c}" stroke="${INK}" stroke-width="3"/>${dome(50, 66)}</g>`).join("")],
    tubeOn: ["Hearing aid with a new thin tube and soft tip attached", body + drawer() + tube() + dome(36, 60)],
    attachTube: ["Thin tube separated from the top of the hearing aid", `<g transform="translate(18 0)">${body}${drawer()}</g><path d="M58 22C38 20 28 34 28 62" fill="none" stroke="#5b8fb9" stroke-width="5" stroke-linecap="round"/>${dome(28, 62)}` + arrow("M84 52H68", 62, 52, 180)],
    wipe: ["Cloth wiping the ear mould", body + drawer() + tube() + mould + `<path d="M4 88c14-10 26 4 40-6 12-8 22 0 26 8l-6 24c-18 6-40 6-56 0Z" fill="#9fd3cd" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`],
    checkTube: ["Magnifying glass over the hearing aid tube", body + drawer() + tube() + mould + `<circle cx="44" cy="36" r="22" fill="#fff" fill-opacity=".35" stroke="#17605b" stroke-width="5"/><path d="M28 52 10 72" stroke="#17605b" stroke-width="8" stroke-linecap="round"/>`],
    overnight: ["Hearing aid with its drawer open, resting overnight under a moon", body + drawer(-70) + tube() + mould + `<path d="M146 10a14 14 0 1 0 8 24 16 16 0 0 1-8-24Z" fill="#e8c65a" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M8 114h144" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`],
    domeOff: ["Soft tip that has come off its tube, with a cross to show it should not be pushed back on", `<path d="M30 14c38-4 50 14 50 38" fill="none" stroke="#5b8fb9" stroke-width="6" stroke-linecap="round"/>` + dome(80, 82) + `<path d="m108 48 26 26m0-26-26 26" stroke="#b23421" stroke-width="8" stroke-linecap="round"/>`],
    mould: ["Ear mould with its tip pointing towards the ear", `<g transform="translate(-6 -30) scale(1.2)">${mould}</g>` + `<g transform="translate(66 14) scale(.8)">${ear}</g>` + arrow("M58 58h10", 74, 58, 0)],
    aidOnEar: ["Hearing aid sitting behind the ear, with its tube going into the ear", `<path d="M84 8c36 0 48 34 32 62-6 10-14 16-20 16" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="M84 8c36 0 48 34 32 62-6 10-14 16-20 16" fill="none" stroke="#c9d3da" stroke-width="11" stroke-linecap="round"/>` + ear + `<path d="M80 9C62 14 58 40 72 60" fill="none" stroke="#5b8fb9" stroke-width="5" stroke-linecap="round"/>`],
    phone: ["Phone held near the top of the ear, next to the hearing aid", `<g transform="translate(-22 0)"><path d="M84 8c36 0 48 34 32 62" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="M84 8c36 0 48 34 32 62" fill="none" stroke="#c9d3da" stroke-width="11" stroke-linecap="round"/>${ear}</g>` + `<rect x="112" y="4" width="34" height="74" rx="7" transform="rotate(14 129 40)" fill="#17605b" stroke="${INK}" stroke-width="3"/><path d="m129 14 10 2" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`],
  };
})();

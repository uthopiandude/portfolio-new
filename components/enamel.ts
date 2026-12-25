import { Matrix4, Euler, MathUtils } from 'three';
type Context = CanvasRenderingContext2D;
function ramp(g: CanvasGradient, colors: string[]) {
  colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
  return g;
}
function circle(x: number, y: number, r: number) {
  const path = new Path2D();
  path.arc(x, y, r, 0, Math.PI * 2);
  return path;
}
function round(x: number, y: number, w: number, h: number, r: number) {
  const path = new Path2D();
  path.roundRect(x, y, w, h, r);
  return path;
}
const chrome = [
  '#484037',
  '#d4cdc3',
  '#ffffff',
  '#9f9c98',
  '#6b625b',
  '#fffef8',
  '#bfb8a8',
  '#554b45',
];
const gold = [
  '#a3440a',
  '#ffc285',
  '#fff1bf',
  '#d36b1a',
  '#8d360b',
  '#ffae55',
  '#ffedbd',
  '#ab490f',
];
function wire(c: Context, p: Path2D, w: number, warm = false) {
  const colors = warm ? gold : chrome;
  const g = ramp(c.createLinearGradient(-42, -28, 42, 24), colors);
  c.save();
  c.lineJoin = 'round';
  c.lineCap = 'round';
  c.strokeStyle = warm ? '#773005' : '#514c47';
  c.lineWidth = w + 1;
  c.stroke(p);
  c.strokeStyle = g;
  c.lineWidth = w;
  c.stroke(p);
  c.translate(-w * 0.13, -w * 0.12);
  c.strokeStyle = warm ? '#ffbb70' : '#deddd8';
  c.lineWidth = w * 0.53;
  c.stroke(p);
  c.translate(-w * 0.09, -w * 0.06);
  c.strokeStyle = '#fffdeb';
  c.lineWidth = w * 0.16;
  c.stroke(p);
  c.restore();
}
export function clasp(c: Context) {
  c.save();
  c.translate(250, 91);
  const loop = circle(0, 119, 57);
  wire(c, loop, 6);
  const clip = new Path2D(
    'M-44 -21C-61 -104 64 -102 45 -17L21 70C15 98 -18 98 -24 71Z',
  );
  wire(c, clip, 13);
  c.save();
  c.translate(-34, 24);
  c.rotate(-0.215);
  const gate = round(-8, -43, 16, 86, 4);
  c.fillStyle = ramp(c.createLinearGradient(-8, 0, 8, 0), chrome);
  c.fill(gate);
  c.strokeStyle = '#716963';
  c.lineWidth = 1;
  c.stroke(gate);
  c.fillStyle = '#69635b';
  c.fill(circle(0, 33, 3.2));
  c.fillStyle = '#eee';
  c.fill(circle(-0.5, 32.5, 2));
  c.fillStyle = '#736c62';
  c.fillRect(-8, -39, 16, 2);
  c.fillRect(-8, 39, 16, 2);
  c.restore();
  const arch = new Path2D();
  arch.arc(0, 119, 57, -1.37, -0.46);
  wire(c, arch, 6);
  c.restore();
}
const badge = circle(0, 0, 93);
const camera = new Path2D(
  'M-85 -53H-76V-63Q-76 -67 -71 -67H-49Q-44 -67 -44 -62V-53H-37L-23 -72H23L37 -53H53V-61H78V-53H85Q98 -53 98 -40V49Q98 62 85 62H-85Q-98 62 -98 49V-40Q-98 -53 -85 -53Z',
);
const pen = new Path2D(
  'M-33 -26Q-35 -34 -26 -33L6 -23Q13 -21 14 -13L17 7L7 17L-13 14Q-21 13 -23 6ZM5 20L20 5Q23 2 26 5L32 11Q35 14 32 17L17 32Q14 35 11 32L5 26Q2 23 5 20Z',
);
const matrix = new Matrix4(),
  rotation = new Euler();
export function enamel(
  c: Context,
  isCamera: boolean,
  yaw: number,
  pitch: number,
) {
  const shape = isCamera ? camera : badge;
  const y = isCamera ? 119 : 139;
  const eye = isCamera ? -80 : -101;
  c.save();
  c.translate(0, y);
  matrix.makeRotationFromEuler(rotation.set(pitch, yaw, 0, 'YXZ'));
  const m = matrix.elements;
  const shift = MathUtils.clamp(yaw * 115, -45, 45);
  c.save();
  c.translate(-m[8] * 8, 3 - m[9] * 8);
  c.transform(m[0], m[1], m[4], m[5], 0, 0);
  c.lineJoin = 'round';
  c.strokeStyle = '#8c370c';
  c.lineWidth = 6;
  c.shadowColor = '#6e380c55';
  c.shadowBlur = 16;
  c.shadowOffsetY = 8;
  c.fillStyle = '#aa490e';
  c.fill(shape);
  c.stroke(shape);
  c.restore();
  c.transform(m[0], m[1], m[4], m[5], 0, 0);
  const metal = ramp(
    c.createLinearGradient(-98 + shift, -75, 97 + shift, 76),
    gold,
  );
  const orange = ramp(c.createLinearGradient(-50, -80, 20, 96), [
    '#ff851f',
    '#ed5c09',
    '#d94803',
  ]);
  const ivory = ramp(c.createLinearGradient(-90, -80, 64, 80), [
    '#fffdf5',
    '#f8f4ed',
    '#fffdf8',
    '#e9decd',
  ]);
  c.lineJoin = 'round';
  c.lineCap = 'round';
  function cell(path: Path2D, color: CanvasGradient | string, w = 3) {
    c.fillStyle = color;
    c.fill(path);
    c.lineWidth = w + 1;
    c.strokeStyle = '#9d410f';
    c.stroke(path);
    c.lineWidth = w;
    c.strokeStyle = metal;
    c.stroke(path);
    c.save();
    c.translate(0, -0.7);
    c.lineWidth = 0.85;
    c.strokeStyle = '#fff0b4';
    c.stroke(path);
    c.restore();
  }
  cell(shape, ivory, 5);
  if (isCamera) {
    cell(round(-94, -25, 188, 71, 5), orange, 2.2);
    cell(round(-19, -64, 38, 14, 3), orange, 2);
    cell(circle(0, 7, 50), ivory, 3);
    cell(circle(0, 7, 40), orange, 3);
    cell(circle(0, 7, 28), ivory, 2);
    cell(circle(0, 7, 21), orange, 2);
    cell(circle(69, -7, 8), ivory, 2);
    c.strokeStyle = '#fffaf3';
    c.lineWidth = 4;
    c.beginPath();
    c.arc(0, 7, 14, 3.47, 4.64);
    c.stroke();
    c.fillStyle = orange;
    c.fill(round(-84, -43, 33, 9, 2));
  } else {
    cell(circle(0, 0, 63), orange, 3);
    cell(pen, ivory, 3.4);
    c.beginPath();
    c.moveTo(-30, -30);
    c.lineTo(-7, -7);
    c.lineWidth = 4;
    c.strokeStyle = '#cb5309';
    c.stroke();
    cell(circle(-3, -3, 7), orange, 2);
    c.font = '600 13px Arial, sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#c74b06';
    const words = 'Product Designer';
    const widths = Array.from(words, (t) => c.measureText(t).width + 1);
    const arc = widths.reduce((v, w) => v + w, 0) / 76;
    for (let k = 0; k < 3; k++) {
      let a = (k * 2 * Math.PI) / 3 - arc / 2;
      widths.forEach((w, i) => {
        c.save();
        c.rotate(a + w / 152);
        c.fillText(words[i], 0, -76);
        c.restore();
        a += w / 76;
      });
      c.save();
      c.rotate(((k + 0.5) * 2 * Math.PI) / 3);
      c.fill(circle(0, -76, 2.6));
      c.restore();
    }
  }
  c.save();
  c.clip(shape);
  const shine = c.createLinearGradient(-100 + shift, -70, 100 + shift, 70);
  for (const [at, alpha] of [
    [0, 0.05],
    [0.21, 0],
    [0.32, 0.24],
    [0.36, 0.07],
    [0.6, 0],
    [0.89, 0.14],
    [1, 0],
  ])
    shine.addColorStop(at, 'rgba(255,255,255,' + alpha + ')');
  c.fillStyle = shine;
  c.fillRect(-105, -105, 210, 210);
  c.restore();
  wire(c, circle(0, eye, 10), 5, true);
  const pinX = m[4] * eye,
    pinY = y + m[5] * eye;
  c.restore();
  c.save();
  c.translate(pinX / 2, pinY / 2);
  c.rotate(-Math.atan2(pinX, pinY));
  const link = new Path2D();
  link.ellipse(0, 0, 6.5, Math.hypot(pinX, pinY) / 2 + 3, 0, 0, Math.PI * 2);
  wire(c, link, 5, true);
  c.restore();
}

// Rolled ends and a narrow reflection across the cylindrical steel connector.
export function connector(c: Context, x: number, y: number, px: number, py: number, swing: number) {
  const length = Math.hypot(px-x, py-y);
  c.save();
  c.translate(x,y);
  c.rotate(Math.atan2(x-px, py-y));
  c.lineCap = 'round';
  const rod = new Path2D();
  rod.moveTo(2,-2);
  rod.bezierCurveTo(-1,-6,-3,0,-1,4);
  rod.quadraticCurveTo(0,6,0,10);
  rod.lineTo(0,length-6);
  rod.quadraticCurveTo(0,length+2,2,length);
  c.shadowColor = '#14273855';
  c.shadowBlur = 4;
  c.shadowOffsetY = 3;
  c.lineWidth = 4.5;
  c.strokeStyle = '#4a4948';
  c.stroke(rod);
  c.shadowColor = 'transparent';
  c.lineWidth = 3.6;
  const shift = swing * 2;
  c.strokeStyle = ramp(c.createLinearGradient(-2+shift,0,2+shift,0),
    ['#716e69','#fff','#f9f8f3','#abaeaf','#48494c','#ecebea']);
  c.stroke(rod);
  for (const h of [6,length-8]) {
    c.fillStyle = ramp(c.createLinearGradient(-3,0,3,0),chrome);
    c.fill(round(-3,h,6,6,1.5));
  }
  c.restore();
}

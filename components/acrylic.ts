import {
  LatheGeometry,
  Vector2,
  Vector3,
  Matrix4,
  Euler,
  MathUtils,
} from 'three';

// Orthographic projection into the shared charm canvas keeps acrylic layers
// composited with the camera even on devices that lack WebGL.
export function acrylicBadge(print: HTMLImageElement) {
  const segments = 128;
  const profile = [
    [97, -7],
    [106, -7],
    [109, -4],
    [109, 4],
    [106, 7],
    [97, 7],
  ];
  const rim = new LatheGeometry(
    profile.map(([r, z]) => new Vector2(r, z)),
    segments,
  );
  rim.rotateX(Math.PI / 2);
  const vertices = rim.getAttribute('position'),
    normals = rim.getAttribute('normal');
  const points = Array.from({ length: vertices.count }, () => new Vector3());
  const matrix = new Matrix4(),
    normal = new Vector3(),
    tilt = new Euler();
  const light = new Vector3(-0.55, -0.75, 0.42).normalize();
  function render(ctx: CanvasRenderingContext2D, swing: number, speed: number, frost: (shape: Path2D) => void) {
    const yaw = MathUtils.clamp(
      -0.16 + swing * 1.45 + speed * 0.15,
      -0.68,
      0.58,
    );
    const pitch = 0.115 + MathUtils.clamp(speed * 0.065, -0.2, 0.2);
    matrix.makeRotationFromEuler(tilt.set(pitch, yaw, -0.115, 'YXZ'));
    matrix.setPosition(164, 363, 0);
    const m = matrix.elements;
    points.forEach((v, i) =>
      v.fromBufferAttribute(vertices, i).applyMatrix4(matrix),
    );
    function face(z: number) {
      ctx.transform(m[0], m[1], m[4], m[5], 164 + m[8] * z, 363 + m[9] * z);
    }
    function circle(x: number, y: number, r: number) {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
    }
    ctx.save();
    face(0);
    const disc = new Path2D();
    disc.arc(0,0,106,0,Math.PI*2);
    frost(disc);
    ctx.restore();
    ctx.save();
    face(-7);
    circle(0, 0, 106);
    ctx.shadowColor = 'rgba(30,56,100,.23)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 9;
    ctx.fillStyle = 'rgba(226,224,220,.23)';
    ctx.fill();
    ctx.restore();
    // The turned edge has separate polished bevels and a thicker clear wall.
    const stride = profile.length;
    for (let j = 0; j < stride - 1; j++) {
      for (let i = 0; i < segments; i++) {
        const a = i * stride + j;
        normal.fromBufferAttribute(normals, a).transformDirection(matrix);
        const highlight = Math.pow(Math.max(0,normal.dot(light)), 3);
        const v = points[a],
          w = points[a + stride],
          u = points[a + stride + 1],
          t = points[a + 1];
        const tone = Math.round(
          (j === 2 ? 132 : 189) + highlight * 110 + normal.z * 18 - v.y * .21,
        );
        ctx.beginPath();
        ctx.moveTo(v.x, v.y);
        ctx.lineTo(w.x, w.y);
        ctx.lineTo(u.x, u.y);
        ctx.lineTo(t.x, t.y);
        ctx.closePath();
        ctx.fillStyle =
          'rgba(' +
          tone +
          ',' +
          (tone + 2) +
          ',' +
          (tone + 6) +
          ',' +
          (0.25 + highlight * 0.65) +
          ')';
        ctx.fill();
        ctx.strokeStyle = ctx.fillStyle;
        ctx.lineWidth = 0.34;
        ctx.stroke();
      }
    }
    ctx.save();
    face(2);
    circle(0, 0, 98);
    ctx.clip();
    ctx.globalCompositeOperation = 'multiply';
    ctx.globalAlpha = 0.96;
    ctx.drawImage(print, -109, -109, 218, 218);
    ctx.restore();
    ctx.save();
    face(7);
    circle(0, 0, 106);
    const shift = yaw * 86 + swing * 32;
    const bevel = ctx.createLinearGradient(-66 + shift,-78,66 + shift,83);
    bevel.addColorStop(0,'#fffffffa');
    bevel.addColorStop(.42,'#ffffff85');
    bevel.addColorStop(.85,'#aaa8b14d');
    bevel.addColorStop(1,'#ffffffb5');
    ctx.strokeStyle = bevel;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.clip();
    const shine = ctx.createRadialGradient(-56+shift,-80,3,-56+shift,-80,124);
    shine.addColorStop(0,'#ffffff49');
    shine.addColorStop(.6,'#ffffff0a');
    shine.addColorStop(1,'#ffffff00');
    ctx.fillStyle = shine;
    ctx.fillRect(-110,-110,220,220);
    const edge = ctx.createRadialGradient(0,0,82,0,0,107);
    edge.addColorStop(0,'#ffffff00');
    edge.addColorStop(.76,'#ffffff24');
    edge.addColorStop(1,'#ffffffa0');
    ctx.fillStyle = edge;
    ctx.fillRect(-110,-110,220,220);
    ctx.restore();
    // Attach the wire to the projected top of the beveled rim.
    const pin = new Vector3(0, -102, 7).applyMatrix4(matrix);
    circle(pin.x, pin.y, 4.6);
    ctx.fillStyle = '#757d86';
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = 'white';
    ctx.stroke();
    return pin;
  }
  return { render, dispose: () => rim.dispose() };
}

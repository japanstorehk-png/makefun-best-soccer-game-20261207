// harbour lights pitch lattice — quay green bands
export const P = { w: 800, h: 500, g: 120 };
export function drawPitch(ctx) {
  const { w, h, g } = P;
  ctx.fillStyle = '#176b34';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#145c2d';
  for (let band = 0; band < 8; band++) {
    if (band % 2 === 1) ctx.fillRect((w / 8) * band, 0, w / 8, h);
  }
  ctx.strokeStyle = '#f1f8e9';
  ctx.lineWidth = 2;
  ctx.strokeRect(10, 10, w - 20, h - 20);
  ctx.beginPath();
  ctx.moveTo(w / 2, 10);
  ctx.lineTo(w / 2, h - 10);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(w / 2, h / 2, 55, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeRect(10, (h - g) / 2, 80, g);
  ctx.strokeRect(w - 90, (h - g) / 2, 80, g);
  ctx.fillStyle = '#b0bec5';
  ctx.fillRect(0, (h - g) / 2, 10, g);
  ctx.fillRect(w - 10, (h - g) / 2, 10, g);
}
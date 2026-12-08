// harbour lights ball physics — quay bounce damp
import { P } from './pitch.js';
export function makeBall() {
  return { x: P.w / 2, y: P.h / 2, vx: 0, vy: 0, r: 8 };
}
export function stepBall(ball) {
  ball.x += ball.vx;
  ball.y += ball.vy;
  ball.vx *= 0.99;
  ball.vy *= 0.99;
  if (ball.y < 18 + ball.r || ball.y > P.h - 18 - ball.r) {
    ball.vy *= -1;
    ball.y = Math.max(18 + ball.r, Math.min(P.h - 18 - ball.r, ball.y));
  }
  if (ball.x < 10 + ball.r) {
    if (ball.y > (P.h - P.g) / 2 && ball.y < (P.h + P.g) / 2) return 'away';
    ball.vx *= -1;
    ball.x = 10 + ball.r;
  }
  if (ball.x > P.w - 10 - ball.r) {
    if (ball.y > (P.h - P.g) / 2 && ball.y < (P.h + P.g) / 2) return 'home';
    ball.vx *= -1;
    ball.x = P.w - 10 - ball.r;
  }
  return null;
}
export function drawBall(ctx, ball) {
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
  ctx.fillStyle = '#fafafa';
  ctx.fill();
  ctx.strokeStyle = '#212121';
  ctx.stroke();
}
export function bootBall(ball, from, power) {
  const ang = Math.atan2(ball.y - from.y, ball.x - from.x);
  ball.vx = Math.cos(ang) * power;
  ball.vy = Math.sin(ang) * power;
}
import{P}from'./pitch.js';
export function makeBall(){return{x:P.w/2,y:P.h/2,vx:0,vy:0,r:8};}
export function stepBall(b){b.x+=b.vx;b.y+=b.vy;b.vx*=.99;b.vy*=.99;if(b.y<18+b.r||b.y>P.h-18-b.r){b.vy*=-1;b.y=Math.max(18+b.r,Math.min(P.h-18-b.r,b.y));}if(b.x<10+b.r){if(b.y> (P.h-P.g)/2&&b.y<(P.h+P.g)/2)return'away';b.vx*=-1;b.x=10+b.r;}if(b.x>P.w-10-b.r){if(b.y>(P.h-P.g)/2&&b.y<(P.h+P.g)/2)return'home';b.vx*=-1;b.x=P.w-10-b.r;}return null;}
export function drawBall(c,b){c.beginPath();c.arc(b.x,b.y,b.r,0,7);c.fillStyle='#fff';c.fill();c.strokeStyle='#333';c.stroke();}
export function bootBall(b,from,power){const a=Math.atan2(b.y-from.y,b.x-from.x);b.vx=Math.cos(a)*power;b.vy=Math.sin(a)*power;}
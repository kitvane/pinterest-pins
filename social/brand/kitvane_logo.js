// KitVane logo, exact geometry traced from the official 1000x1000 logo. Never redraw by hand.
// drawLogo(ctx,x,y,size,{bg,fg,dot}) ; defaults = official teal/white/orange. Recolour only.
function kvLogoBg(c,L=247,s=105){c.moveTo(0,L);c.bezierCurveTo(0,s,s,0,L,0);c.lineTo(1000-L,0);c.bezierCurveTo(1000-s,0,1000,s,1000,L);c.lineTo(1000,1000-L);c.bezierCurveTo(1000,1000-s,1000-s,1000,1000-L,1000);c.lineTo(L,1000);c.bezierCurveTo(s,1000,0,1000-s,0,1000-L);c.closePath()}
function drawLogo(c,x,y,size,o={}){o=Object.assign({bg:'#0B6E6E',fg:'#FFFFFF',dot:'#E0911A'},o);
 c.save();c.translate(x,y);c.scale(size/1000,size/1000);
 if(o.bg){c.beginPath();kvLogoBg(c);c.fillStyle=o.bg;c.fill()}
 c.strokeStyle=o.fg;c.lineWidth=85;c.lineCap='round';c.lineJoin='round';
 c.beginPath();c.moveTo(330,270);c.lineTo(330,730);c.moveTo(330,500);c.lineTo(690,300);c.moveTo(330,500);c.lineTo(690,730);c.stroke();
 c.beginPath();c.arc(690,300,75,0,Math.PI*2);c.fillStyle=o.dot;c.fill();c.restore()}

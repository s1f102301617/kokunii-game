function drawFieldMap(canvas, sites, keySite) {
  const ink = canvas.getContext('2d');
  const x = value => 380 + value * 6.1;
  const y = value => 45 + (value + 82) * 2.85;
  let seed = 56242;
  const noise = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  ink.clearRect(0,0,760,440);
  ink.save();
  ink.beginPath();
  ink.moveTo(7,11);
  for (const [px,py] of [[158,3],[247,8],[376,5],[524,1],[632,7],[694,4],[697,16],[709,9],[717,23],[753,38],[759,116],[750,192],[758,299],[751,392],[741,433],[643,438],[572,431],[475,439],[337,434],[297,439],[291,427],[279,437],[172,434],[89,438],[24,427],[9,399],[3,285],[11,177],[2,95]]) {
    ink.lineTo(px,py);
  }
  ink.closePath();
  ink.clip();
  const paper = ink.createLinearGradient(0,0,700,440);
  paper.addColorStop(0,'#9d8662');
  paper.addColorStop(.32,'#c9b78e');
  paper.addColorStop(.71,'#bba67e');
  paper.addColorStop(1,'#8d7452');
  ink.fillStyle = paper;
  ink.fillRect(0,0,760,440);
  for (let i=0; i<8500; i++) {
    ink.fillStyle = i%3 ? '#61492910' : '#fff7cf18';
    ink.fillRect(noise()*760,noise()*440,1+noise()*4,1+noise()*2);
  }
  for (const [cx,cy,radius] of [[43,40,140],[705,126,115],[714,410,112],[136,425,105],[487,271,62]]) {
    const stain = ink.createRadialGradient(cx,cy,4,cx,cy,radius);
    stain.addColorStop(0,'#36291d95');
    stain.addColorStop(.55,'#54432b42');
    stain.addColorStop(.78,'#5b442c55');
    stain.addColorStop(1,'#523b2200');
    ink.fillStyle = stain;
    ink.fillRect(cx-radius,cy-radius,radius*2,radius*2);
  }
  for (let i=0; i<620; i++) {
    const px=652+noise()*122, py=325+noise()*130;
    ink.fillStyle = i%4 ? '#45332231' : '#582e274b';
    ink.fillRect(px,py,1+noise()*3,1+noise()*3);
  }
  ink.strokeStyle = '#7b654628';
  ink.beginPath(); ink.moveTo(248,0); ink.lineTo(252,440);
  ink.moveTo(0,216); ink.lineTo(760,219); ink.stroke();
  function line(points, color, width = 2) {
    ink.beginPath();
    points.forEach(([px,py],i) => {
      if (i) ink.lineTo(px,py); else ink.moveTo(px,py);
    });
    ink.strokeStyle = color;
    ink.lineWidth = width;
    ink.lineJoin = ink.lineCap = 'round';
    ink.stroke();
  }
  line([[245,0],[249,156],[247,216],[252,322],[250,440]],'#e8d5ab65',2.4);
  line([[0,217],[234,216],[479,220],[760,217]],'#3b291c42',1.6);
  const pencil = '#30271e';
  const red = '#863529';
  function sketch(points, width = 2.5) {
    line(points,pencil,width);
  }
  function oval(cx, cy, rx, ry) {
    ink.beginPath();
    ink.ellipse(cx,cy,rx,ry,.04,0,Math.PI*2);
    ink.strokeStyle = pencil;
    ink.lineWidth = 2.4;
    ink.stroke();
  }
  function icon(px, py, tilt, draw) {
    ink.save();
    ink.translate(px,py);
    ink.rotate(tilt);
    draw();
    ink.restore();
  }
  icon(692,41,.06,() => {
    sketch([[0,17],[0,-15],[-6,-4],[0,-15],[6,-4]]);
    sketch([[-9,8],[8,8]],1.3);
  });
  for (const side of [-1,1]) {
    const sx=x(side*2.5);
    line([[sx,y(-49)],[sx+2,y(-17)],[sx-1,y(14)],[sx+1,y(42)],[sx,y(54)]],'#4e4332');
    line([[sx,y(-49)],[sx-1,y(-80)]],'#514236',3);
    for (let i=0; i<17; i++) {
      const tz=-41+noise()*88;
      const tx=side*(5+noise()*34);
      const px=x(tx), py=y(tz);
      line([[px-6,py+5],[px,py-6],[px+6,py+5],[px-6,py+5],[px,py+4],[px,py+9]],'#6f765453',1.4);
    }
  }
  line([[x(-3),y(-79.6)],[x(3),y(-79.6)]],red,4);
  icon(427,51,.02,() => {
    sketch([[-14,13],[-13,-12],[14,-12],[13,13],[-14,13]]);
    for (const bar of [-7,0,7]) sketch([[bar,-11],[bar,12]],1.6);
  });
  icon(426,126,-.05,() => {
    sketch([[-20,12],[-20,0],[-16,-10],[-6,-17],[5,-17],[15,-10],[20,1],[20,12],[-20,12]]);
    sketch([[-12,12],[-12,1],[-7,-7],[6,-7],[12,1],[12,12]],1.7);
  });
  const marks = [
    {dx:-45,dy:27,tilt:-.06, draw() {
      sketch([[-24,6],[-24,-2],[-12,-5],[-5,-14],[12,-13],[20,-4],[26,-2],[25,6],[-24,6]]);
      oval(-13,7,5,5); oval(15,7,5,5);
      sketch([[-6,-7],[9,-7]],1.4);
    }},
    {dx:43,dy:1,tilt:.04, draw() {
      oval(0,-2,18,6);
      sketch([[-18,-2],[-18,11],[-8,16],[9,16],[18,11],[18,-2]]);
      sketch([[-14,-5],[-14,-20],[14,-20],[14,-5]]);
      sketch([[2,-19],[2,-7]],1.5);
    }},
    {dx:-49,dy:-5,tilt:-.10, draw() {
      sketch([[-19,-13],[19,-12],[18,13],[-18,12],[-19,-13]]);
      sketch([[-6,-6],[6,-6],[6,6],[-6,6],[-6,-6]]);
      for (const py of [-4,0,4]) {
        sketch([[-15,py],[-6,py]],1.3);
        sketch([[6,py],[15,py]],1.3);
      }
    }},
    {dx:45,dy:8,tilt:.07, draw() {
      sketch([[-23,-5],[-17,-13],[15,-14],[23,-5],[22,13],[-22,13],[-23,-5],[23,-5]]);
      sketch([[-4,-5],[-4,2],[4,2],[4,-5]],1.6);
    }}
  ];
  sites.forEach((site,i) => {
    const px=x(site.x), py=y(site.z);
    line([[px-7,py-7],[px+7,py+7]],red,3);
    line([[px+6,py-7],[px-7,py+8]],red,2.7);
    const {dx,dy,tilt,draw}=marks[i];
    icon(px+dx,py+dy,tilt,draw);
  });
  const kx=x(keySite.x), ky=y(keySite.z);
  line([[kx,ky],[kx-32,ky-39],[kx-68,ky-38]],red,2);
  icon(kx-88,ky-39,-.12,() => {
    oval(-9,0,8,7);
    sketch([[-1,0],[16,0],[16,6],[11,6],[11,2],[6,2],[6,6]]);
  });
  ink.restore();
}

function drawInventoryIcons(container, map) {
  const drawings = [
    ctx => {
      ctx.fillRect(20,43,39,9);
      ctx.fillRect(35,22,7,25);
      ctx.fillStyle = '#a35449';
      ctx.beginPath(); ctx.arc(38,18,10,0,Math.PI*2); ctx.fill(); ctx.stroke();
    },
    ctx => {
      ctx.fillRect(23,32,33,17);
      ctx.fillStyle = '#996847';
      ctx.beginPath(); ctx.ellipse(40,31,19,10,0,0,Math.PI*2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(38,29,9,4,0,0,Math.PI*2); ctx.stroke();
    },
    ctx => {
      ctx.fillStyle = '#58664c';
      ctx.fillRect(17,15,46,37); ctx.strokeRect(17,15,46,37);
      ctx.fillStyle = '#292c26';
      ctx.fillRect(32,25,16,13);
      ctx.strokeStyle = '#b9a16e';
      for (const y of [25,31,37]) {
        ctx.beginPath(); ctx.moveTo(22,y); ctx.lineTo(32,y);
        ctx.moveTo(48,y); ctx.lineTo(58,y+4); ctx.stroke();
      }
    },
    ctx => {
      for (const [offset, color] of [[0,'#985950'],[6,'#b39b62'],[12,'#718373']]) {
        ctx.strokeStyle = color;
        ctx.beginPath(); ctx.moveTo(19,20+offset);
        ctx.bezierCurveTo(58,9+offset,21,54+offset,61,41+offset); ctx.stroke();
      }
      ctx.fillRect(13,17,10,18); ctx.fillRect(57,38,10,18);
    },
    ctx => {
      ctx.strokeStyle = '#b49b62'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(26,35,10,0,Math.PI*2);
      ctx.moveTo(36,35); ctx.lineTo(64,35); ctx.lineTo(64,43);
      ctx.moveTo(55,35); ctx.lineTo(55,40); ctx.stroke();
    },
    ctx => {
      ctx.drawImage(map,9,16,62,36);
      ctx.strokeRect(9,16,62,36);
    }
  ];
  container.querySelectorAll('canvas').forEach((canvas,index) => {
    const ctx = canvas.getContext('2d');
    ctx.translate(40,34); ctx.rotate(index % 2 ? .09 : -.09); ctx.translate(-40,-34);
    ctx.fillStyle = '#9f9276';
    ctx.strokeStyle = '#514b3a';
    ctx.lineWidth = 2;
    ctx.lineJoin = ctx.lineCap = 'round';
    drawings[index](ctx);
  });
}

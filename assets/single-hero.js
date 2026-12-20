(() => {
  // RMS envelope of The One, scaled to a 0–100 range.
  const levels = [5, 4, 3, 3, 5, 4, 5, 4, 43, 47, 91, 75, 87, 46, 89, 68, 80, 68, 77, 77, 74, 94, 46, 91, 87, 54, 32, 49, 34, 37, 27, 40, 28, 23, 22, 46, 42, 37, 37, 34, 35, 32, 39, 30, 82, 59, 76, 58, 74, 27, 62, 58, 48, 93, 82, 78, 41, 96, 69, 88, 47, 87, 64, 87, 83, 67, 77, 75, 84, 44, 88, 73, 79, 32, 99, 60, 77, 32, 48, 34, 38, 32, 34, 35, 26, 37, 48, 71, 59, 95, 35, 74, 24, 15, 58, 76, 78, 72, 91, 45, 88, 83, 72, 37, 100, 73, 78, 69, 82, 61, 74, 91, 54, 84, 74, 76, 45, 84, 48, 13, 19, 26, 39, 31, 30, 33, 38, 31, 22, 21, 38, 37, 25, 27, 39, 40, 21, 14, 16, 17, 16, 18, 15, 17, 15, 54, 46, 94, 76, 87, 45, 94, 72, 79, 22, 15, 15, 14, 16, 12, 14, 12, 12, 13, 16, 17, 14, 18, 13, 14, 11, 12, 17, 8, 12, 10, 12, 12, 8, 8];
  const canvas = document.querySelector('.hero .sound');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function paint() {
    const {clientWidth:w,clientHeight:h} = canvas;
    const scale = Math.min(devicePixelRatio,2);
    canvas.width = w*scale;
    canvas.height = h*scale;
    ctx.scale(scale,scale);
    const mobile = w <= 760;
    const tint = ctx.createLinearGradient(0,0,w,0);
    for (const [at,alpha] of [[0,.32],[.12,.92],[.28,.15],[.5,.025],[.72,.15],[.9,.94],[1,.32]])
      tint.addColorStop(at,'rgba(255,169,125,'+alpha+')');
    ctx.strokeStyle = tint;
    // Blend overlapping lines without adding light at the intersections.
    ctx.globalCompositeOperation = 'source-over';
    const envelope = i => levels[Math.min(179,Math.max(0,i))]/100;
    const points = Array.from({length:360},(_,i)=>{
      const x=i/359, k=Math.floor(x*179);
      const amplitude=(envelope(k-1)+2*envelope(k)+envelope(k+1))/4;
      return {x,amplitude};
    });
    for(let n=0;n<26;n++){
      const t=n/25;
      ctx.globalAlpha = .18+.17*Math.pow(Math.cos(t*Math.PI),8);
      ctx.lineWidth = 1;
      ctx.beginPath();
      for(const {x,amplitude} of points){
        const phase=x*Math.PI*4.5 + 1.35;
        const wave=Math.sin(phase)*.18 + Math.sin(phase*1.62+.5)*.085;
        const spread=.08+.36*Math.pow(Math.sin(phase+.55),2);
        const y=(mobile ? .39 : .5) + (wave+(t-.5)*spread)*(.65+amplitude*.55)*(mobile ? .65 : .76);
        ctx.lineTo(x*w,y*h);
      }
      ctx.stroke();
    }
  }
  const motion=canvas.animate?.([{transform:'scale(1.04) translateY(-2%)'},{transform:'scale(1.13) translateY(2%)'}],
    {duration:7600,iterations:Infinity,direction:'alternate',easing:'ease-in-out'});
  function sync(){if(reduced.matches || document.hidden) motion?.pause();else motion?.play()}
  reduced.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
  sync();
  new ResizeObserver(paint).observe(canvas);
  paint();
})();

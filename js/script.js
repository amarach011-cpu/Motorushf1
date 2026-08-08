
document.addEventListener("DOMContentLoaded",()=>{
  const toggle=document.querySelector(".nav-toggle"), menu=document.querySelector("nav ul");
  if(toggle) toggle.addEventListener("click",()=>menu.classList.toggle("open"));

  const page=(location.pathname.split("/").pop()||"index.html")||"index.html";
  document.querySelectorAll("nav a").forEach(a=>{
    if(a.getAttribute("href")===page) a.classList.add("active");
  });

  document.querySelectorAll("[data-year]").forEach(x=>x.textContent=new Date().getFullYear());

  // Gallery modal
  const modal=document.querySelector(".modal"), modalImg=document.querySelector(".modal img");
  document.querySelectorAll(".gallery img").forEach(img=>img.addEventListener("click",()=>{
    if(modal){modal.classList.add("show");modalImg.src=img.src;}
  }));
  if(modal) modal.addEventListener("click",e=>{if(e.target===modal||e.target.classList.contains("close")) modal.classList.remove("show")});

  // Countdown
  const countdown=document.querySelector("#countdown");
  if(countdown){
    const target=Date.now()+1000*60*60*24*17;
    setInterval(()=>{
      let s=Math.max(0,Math.floor((target-Date.now())/1000));
      const d=Math.floor(s/86400);s%=86400;
      const h=Math.floor(s/3600);s%=3600;
      const m=Math.floor(s/60);s%=60;
      countdown.textContent=`${d}d ${String(h).padStart(2,"0")}h ${String(m).padStart(2,"0")}m ${String(s).padStart(2,"0")}s`;
    },1000);
  }

  // Car filter
  const filter=document.querySelector("#carFilter"), cards=document.querySelectorAll("[data-car]");
  if(filter) filter.addEventListener("change",()=>{
    cards.forEach(c=>c.style.display=(filter.value==="all"||c.dataset.car===filter.value)?"":"none");
  });

  // Speed calculator
  const calc=document.querySelector("#speedCalc");
  if(calc) calc.addEventListener("click",()=>{
    const km=Number(document.querySelector("#km").value), sec=Number(document.querySelector("#seconds").value);
    const out=document.querySelector("#speedOutput");
    if(km>0&&sec>0) out.textContent=(km/(sec/3600)).toFixed(1)+" km/h";
    else out.textContent="Enter valid values.";
  });

  // Quiz
  const quiz=document.querySelector("#quiz");
  if(quiz) quiz.addEventListener("click",e=>{
    if(!e.target.matches(".quiz-option")) return;
    const q=e.target.parentElement, correct=q.dataset.answer;
    q.querySelectorAll(".quiz-option").forEach(o=>o.style.pointerEvents="none");
    const result=q.querySelector(".quiz-result");
    if(e.target.dataset.value===correct){e.target.style.borderColor="#28d17c";result.textContent="Correct! 🏁";}
    else {e.target.style.borderColor="#ff1e2d";result.textContent="Not quite — try the next one!";}
  });

  // Demo engine sound using Web Audio API
  const engineBtn=document.querySelector("#engineBtn");
  if(engineBtn){
    let ctx, osc, gain, filter, running=false;
    engineBtn.addEventListener("click",()=>{
      if(!running){
        ctx=new (window.AudioContext||window.webkitAudioContext)();
        osc=ctx.createOscillator(); gain=ctx.createGain(); filter=ctx.createBiquadFilter();
        osc.type="sawtooth"; osc.frequency.value=72; filter.type="lowpass"; filter.frequency.value=700;
        gain.gain.value=.0001; osc.connect(filter).connect(gain).connect(ctx.destination); osc.start();
        let t=ctx.currentTime;
        gain.gain.exponentialRampToValueAtTime(.06,t+.15);
        osc.frequency.exponentialRampToValueAtTime(210,t+1.2);
        engineBtn.textContent="■ Stop Engine Sound"; running=true;
        window.engineTimer=setInterval(()=>{
          const now=ctx.currentTime;
          osc.frequency.cancelScheduledValues(now);
          osc.frequency.setValueAtTime(80+Math.random()*35,now);
          osc.frequency.exponentialRampToValueAtTime(180+Math.random()*100,now+.35);
        },350);
      }else{
        clearInterval(window.engineTimer); gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.2);
        setTimeout(()=>ctx.close(),300); engineBtn.textContent="▶ Play Engine Sound"; running=false;
      }
    });
  }

  // Contact/appointment demo forms
  document.querySelectorAll("form[data-demo]").forEach(form=>form.addEventListener("submit",e=>{
    e.preventDefault();
    const msg=form.querySelector(".form-msg"); if(msg){msg.textContent="Submitted successfully for this demo website!";msg.classList.add("red");}
    form.reset();
  }));
});

const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/reader-MkI79EwV.js","assets/explorations-D1KRCBgM.js","assets/panel-dither-CuY8JK4e.js","assets/content-C6ZYkQLD.js","assets/reader-BLIDC5HE.css"])))=>i.map(i=>d[i]);
import{l as e,o as t,s as n,t as r}from"./explorations-D1KRCBgM.js";import{n as i,t as a}from"./preload-helper-By7ZjmwH.js";import{a as o,i as s,n as c,r as l,t as u}from"./content-C6ZYkQLD.js";var d=/prefers-reduced-motion\s*:\s*reduce/,f=window.matchMedia.bind(window);window.matchMedia=e=>{let t=f(e);return d.test(e)?{matches:!1,media:t.media,onchange:null,addEventListener(){},removeEventListener(){},addListener(){},removeListener(){},dispatchEvent(){return!1}}:t};var p=16,m=8,h=[2.5,5.25,8,10.75,13.5],g=[0,1.6,3.6,1.6,0],_=[.6,2,2.6,2,.6],v=6,y=.8;function b(e,t,n,{reduceMotion:r=!1}={}){let i=`http://www.w3.org/2000/svg`,a=document.createElementNS(i,`svg`);a.setAttribute(`class`,`sound-bars`),a.setAttribute(`viewBox`,`0 0 ${p} ${p}`),a.setAttribute(`width`,String(p)),a.setAttribute(`height`,String(p)),a.setAttribute(`aria-hidden`,`true`);let o=h.map(e=>{let t=document.createElementNS(i,`line`);return t.setAttribute(`x1`,String(e)),t.setAttribute(`x2`,String(e)),a.append(t),t});e.prepend(a);let s=new Uint8Array(256),c=h.map(()=>y),l=0,u=0,d=performance.now(),f=0;function b(){return!t.paused&&!t.muted}function x(){o.forEach((e,t)=>{let n=c[t];e.setAttribute(`y1`,(m-n).toFixed(2)),e.setAttribute(`y2`,(m+n).toFixed(2))})}function S(e){f=0;let t=Math.min(.05,(e-d)/1e3);d=e;let r=b();if(r){n(s);let e=0;for(let t of s)e+=Math.abs(t-128);let r=e/s.length/128;l+=(r-l)*Math.min(1,t*8)}else l+=(0-l)*Math.min(1,t*8);u+=t*(4+l*24);let i=!1;c.forEach((e,n)=>{let a=.5+.5*Math.sin(u*(1+n*.37)+n*1.9),o=Math.min(1,l*v)*a,s=e+((r?g[n]+_[n]*(.25+.75*o):y)-e)*Math.min(1,t*(r?10:8));c[n]=s,Math.abs(s-y)>.02&&(i=!0)}),x(),r||i?f=requestAnimationFrame(S):(c.fill(y),x())}function C(){if(r){let e=b();c.forEach((t,n)=>{c[n]=e?g[n]+_[n]*.4:y}),x()}else f||=(d=performance.now(),requestAnimationFrame(S))}for(let e of[`play`,`pause`,`volumechange`,`ended`])t.addEventListener(e,C);return x(),C(),{wake:C}}var x=1.45,S=.04,C=.28,w=5,T=2,E=4,D=.3,O={active:!1,pulse:0,level:0,beats:0},k=new Set,A=null,j=null,M=null,N=0,P=0,ee=0,te=-1/0;function F(){return O}function ne(e){return k.add(e),()=>k.delete(e)}function re(){return!(!j||!A||j.paused||j.muted)}function ie(e){O.active!==e&&(O.active=e,k.forEach(t=>t(e)))}function ae(e){N=0;let t=P?Math.min(.05,(e-P)/1e3):0;if(P=e,re()){A.getFloatTimeDomainData(M);let n=0;for(let e=0;e<M.length;e+=1)n+=M[e]*M[e];let r=Math.sqrt(n/M.length),i=e/1e3;r>ee*x&&r>S&&i-te>C&&(te=i,O.pulse=1,O.beats+=1),ee+=(r-ee)*Math.min(1,t*T),O.level+=(Math.min(1,r/D)-O.level)*Math.min(1,t*E)}else O.level+=(0-O.level)*Math.min(1,t*E);O.pulse*=Math.exp(-t*w),ie(re()),O.active||O.pulse>.01||O.level>.01?N=requestAnimationFrame(ae):(O.pulse=0,O.level=0,P=0)}function oe(){N||=requestAnimationFrame(ae)}function se(e,t){A=e,j=t,M=new Float32Array(A.fftSize);for(let e of[`play`,`playing`,`pause`,`ended`,`volumechange`])j.addEventListener(e,oe);oe()}var ce=`portfolio-sfx`,le=.16,ue=`a[href], button, [role="button"]`;function de(e,t,{reduceMotion:n}){let r=window.AudioContext||window.webkitAudioContext;if(!r||!e||!t)return;let i=!1,a,o,s,c=!1,l=null,u=-1/0;try{i=localStorage.getItem(ce)!==`off`}catch{i=!0}function d(){e.setAttribute(`aria-pressed`,String(i)),e.title=i?`Mute sound`:`Unmute sound`}function f(e){a=e,t.volume=1,o=a.createGain(),o.gain.value=1,o.connect(a.destination);let n=a.createGain();n.gain.value=le,s=a.createAnalyser(),s.fftSize=256;let r=a.createMediaElementSource(t);r.connect(s).connect(n).connect(a.destination);let i=a.createBiquadFilter();i.type=`lowpass`,i.frequency.value=150;let c=a.createAnalyser();c.fftSize=1024,r.connect(i).connect(c),se(c,t)}async function p(){if(i&&t.paused&&!c){c=!0,t.volume=le;try{if(await t.play(),!i){t.pause(),t.volume=1;return}if(!a){let e=new r;e.state===`running`?f(e):e.close().catch(()=>{})}}catch{t.volume=1}finally{c=!1}}}async function m(){if(!i)return!1;try{a||f(new r);let e=a.state===`running`?null:a.resume();return t.paused&&!c&&(c=!0,t.play().catch(()=>{}).finally(()=>{c=!1})),await e,i&&a.state===`running`}catch{return!1}}let h=null;function g(e,{type:t=`sine`,at:n=0,dur:r=.08,gain:i=.1,to:s=null}={}){let c=a.currentTime+n,l=a.createOscillator(),u=a.createGain();l.type=t,l.frequency.setValueAtTime(e,c),s&&l.frequency.exponentialRampToValueAtTime(s,c+r),u.gain.setValueAtTime(0,c),u.gain.linearRampToValueAtTime(i,c+.004),u.gain.exponentialRampToValueAtTime(1e-4,c+r),l.connect(u).connect(o),l.onended=()=>u.disconnect(),l.start(c),l.stop(c+r+.02)}function _({at:e=0,dur:t=.03,gain:n=.1,freq:r=3e3,q:i=1,type:s=`bandpass`}={}){if(!h){h=a.createBuffer(1,a.sampleRate,a.sampleRate);let e=h.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let c=a.currentTime+e,l=a.createBufferSource(),u=a.createBiquadFilter(),d=a.createGain();l.buffer=h,u.type=s,u.frequency.value=r,u.Q.value=i,d.gain.setValueAtTime(0,c),d.gain.linearRampToValueAtTime(n,c+.003),d.gain.exponentialRampToValueAtTime(1e-4,c+t),l.connect(u).connect(d).connect(o),l.onended=()=>d.disconnect(),l.start(c,Math.random()*.5),l.stop(c+t+.02)}let v={hover:()=>{_({type:`highpass`,freq:5200,q:.7,dur:.022,gain:.05}),g(2200,{type:`triangle`,dur:.05,gain:.03})},press:()=>{g(560,{to:380,dur:.09,gain:.16}),_({freq:2600,q:1.2,dur:.02,gain:.1}),g(1680,{dur:.14,gain:.04,at:.008})},unmute:()=>{g(880,{dur:.14,gain:.07}),g(1320,{dur:.26,gain:.06,at:.08})}};function y(e){i&&a?.state===`running`&&v[e]()}function x(t){let n=t instanceof Element&&t.closest(ue);return!n||n===e||n.closest(`[inert], [aria-disabled="true"], :disabled`)?null:n}e.hidden=!1,b(e,t,e=>{s?s.getByteTimeDomainData(e):e.fill(128)},{reduceMotion:n}),e.addEventListener(`click`,async()=>{if(i&&t.paused)await m()&&(o.gain.value=1,y(`unmute`));else{i=!i,d();try{localStorage.setItem(ce,i?`on`:`off`)}catch{}i?await m()&&(o.gain.value=1,y(`unmute`)):(t.pause(),o&&(o.gain.value=0),a?.suspend().catch(()=>{}))}}),d(),i&&p();function S(e){!i||e.target?.closest?.(`[data-portfolio-sound]`)||e.type===`pointerdown`&&e.pointerType!==`mouse`||e.type===`pointerup`&&e.pointerType===`mouse`||e.type===`keydown`&&e.key===`Escape`||a?.state===`running`&&!t.paused||m()}document.addEventListener(`pointerdown`,S,{capture:!0,passive:!0}),document.addEventListener(`pointerup`,S,{capture:!0,passive:!0}),document.addEventListener(`keydown`,S,{capture:!0,passive:!0}),document.addEventListener(`pointermove`,e=>{if(e.pointerType===`touch`||!i||a?.state!==`running`)return;let t=x(e.target);if(t===l)return;l=t;let n=performance.now();!t||n-u<180||(u=n,y(`hover`))},{passive:!0}),document.documentElement.addEventListener(`pointerleave`,()=>{l=null}),document.addEventListener(`click`,async e=>{x(e.target)&&await m()&&y(`press`)},{capture:!0})}var fe=`https://api.web3forms.com/submit`,pe=`4e05df56-6830-4964-b067-2cde0b3cefde`,me=1800;function he(e){let t=e.querySelector(`[data-mail-status]`),n=e.querySelector(`[data-mail-send]`),r=n.querySelector(`[data-mail-send-label]`),i=[...e.querySelectorAll(`input[name="name"], input[name="email"], textarea`)],a=!1;for(let e of i)e.addEventListener(`input`,()=>e.classList.remove(`is-invalid`));function o(){let e=``;for(let t of i){let n=t.value.trim()===``,r=n||!t.checkValidity();t.classList.toggle(`is-invalid`,r),!e&&n?e=`Please fill in every field marked *.`:!e&&r&&(e=`That email doesn't look right.`)}return t.textContent=e,i.find(e=>e.classList.contains(`is-invalid`))?.focus({preventScroll:!0}),!e}e.addEventListener(`submit`,async i=>{if(i.preventDefault(),a||!o())return;let s=Object.fromEntries(new FormData(e));a=!0,n.disabled=!0,r.textContent=`Sending`,t.textContent=``;try{let n=await fetch(fe,{method:`POST`,headers:{"Content-Type":`application/json`,Accept:`application/json`},body:JSON.stringify({access_key:pe,subject:`New message from ${s.name.trim()} via your portfolio`,from_name:`Prasetyo Aji M. portfolio`,name:s.name.trim(),email:s.email.trim(),message:s.message.trim(),botcheck:s.botcheck?!0:``})}),r=await n.json().catch(()=>({}));if(!n.ok||!r.success)throw Error(r.message||n.statusText);t.textContent=`Message sent. Thank you!`,setTimeout(()=>{e.reset(),t.textContent=``},me)}catch{t.textContent=`Couldn't send it. Please try again in a moment.`}finally{a=!1,n.disabled=!1,r.textContent=`Send message`}})}var ge=`Asia/Jakarta`,_e=8,ve=23;function ye(e){let t=e.querySelector(`[data-clock-time]`),n=e.querySelector(`[data-clock-dot]`),r=new Intl.DateTimeFormat(`en-US`,{timeZone:ge,hour:`numeric`,minute:`2-digit`}),i=new Intl.DateTimeFormat(`en-US`,{timeZone:ge,hour:`numeric`,hourCycle:`h23`});function a(){let e=new Date,a=Number(i.format(e)),o=a>=_e&&a<ve;t.textContent=`Jakarta, ${r.format(e).toLowerCase()}${o?``:`, asleep`}`,n?.classList.toggle(`is-awake`,o)}a();let o=setInterval(a,6e4);return{stop(){clearInterval(o)}}}var be=` .:-=+*#`,xe=5,Se=7,Ce=7,we=3.5,Te=9,Ee=9,De=.3,Oe=[127,212,255],ke=48,Ae=5,je=1.1;function Me(e,{reduceMotion:t=!1,music:n=null}={}){let r=document.createElement(`canvas`);r.className=`sound-ascii`,r.setAttribute(`aria-hidden`,`true`),e.prepend(r);let i=r.getContext(`2d`),a=Math.min(window.devicePixelRatio||1,2),o=0,s=0,c=0,l=0,u=0,d=0,f=[],p=F().beats;function m(){o=e.clientWidth,s=e.clientHeight,r.width=Math.round(o*a),r.height=Math.round(s*a),i.setTransform(a,0,0,a,0,0),i.font=`${Ce}px "Space Mono", ui-monospace, monospace`,i.textAlign=`center`,i.textBaseline=`middle`}function h(){return e.getAttribute(`aria-pressed`)===`true`&&(!n||!n.paused&&!n.muted)}function g(e){if(i.clearRect(0,0,o,s),u<=.001)return;let n=o/2,r=s/2,a=Math.hypot(n,r);for(let c=Se/2;c<s;c+=Se)for(let s=xe/2;s<o;s+=xe){let o=Math.hypot(s-n,c-r),l=we*Te,d=((o-(t?l*.5:e*Te))%l+l)%l,p=Math.min(d,l-d),m=Math.max(0,1-p/Ee),h=1-.6*Math.min(1,o/a),g=0;for(let t of f){let n=e-t,r=(o-n*ke)/Ae;g=Math.max(g,Math.exp(-r*r)*(1-n/je))}let _=1+F().pulse*.35,v=Math.min(1,(De+m*.75*h)*_+g*.8)*u;if(v<.04)continue;let y=be[Math.min(7,Math.round(v*7))];y!==` `&&(i.fillStyle=`rgba(${Oe[0]}, ${Oe[1]}, ${Oe[2]}, ${(.15+v*.65).toFixed(3)})`,i.fillText(y,s,c))}}function _(e){c=0,l||=e;let n=d?Math.min(.05,(e-d)/1e3):0;d=e;let r=+!!h();u+=Math.sign(r-u)*Math.min(Math.abs(r-u),n);let i=(e-l)/1e3,a=F();a.beats!==p&&(p=a.beats,a.active&&f.push(i)),f=f.filter(e=>i-e<je),g(i);let o=u===r;(r!==1||!t||!o||a.active||f.length)&&(r===0&&o?d=0:c=requestAnimationFrame(_))}function v(){c||=requestAnimationFrame(_)}m(),new ResizeObserver(()=>{m(),v()}).observe(e),new MutationObserver(v).observe(e,{attributes:!0,attributeFilter:[`aria-pressed`]});for(let e of[`play`,`playing`,`pause`,`ended`,`volumechange`])n?.addEventListener(e,v);ne(v),document.fonts?.ready.then(()=>{m(),v()}),v()}var I={pushStrength:25,velocityFade:.975,slowWeightFade:.95,fastWeightFade:.8,accelerationFade:.8,minRadius:8,maxRadius:20,radiusRange:40},Ne=4,Pe=.45,Fe=.04,Ie=.14,Le=.25,Re=14,ze=3,Be=.5,Ve=700,He=.92,Ue=.4,We=240,Ge=3e3,Ke=`
  attribute vec2 aPosition;
  varying vec2 vUv;

  void main () {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`,qe=`
  precision highp float;

  varying vec2 vUv;
  uniform sampler2D uPrev;
  uniform sampler2D uLow;
  uniform vec2 uTexel;
  uniform vec4 uFrom;
  uniform vec4 uTo;
  uniform float uPush;
  uniform vec3 uFades;
  uniform vec2 uVelocity;

  // Distance from p to the segment a to b, and how far along it.
  vec2 toSegment (vec2 p, vec2 a, vec2 b) {
    vec2 ap = p - a;
    vec2 ab = b - a;
    float along = clamp(dot(ap, ab) / max(dot(ab, ab), 0.0001), 0.0, 1.0);
    return vec2(length(ap - ab * along), along);
  }

  void main () {
    vec2 hit = toSegment(gl_FragCoord.xy, uFrom.xy, uTo.xy);
    vec2 brush = mix(uFrom.zw, uTo.zw, hit.y);
    float inside = 1.0 - smoothstep(-0.01, brush.x, hit.x);

    vec4 low = texture2D(uLow, vUv);
    vec2 upstream = (0.5 - low.xy) * uPush;
    vec4 paint = texture2D(uPrev, vUv + upstream * uTexel);
    paint.xy -= 0.5;

    vec4 change = (vec4(uFades.x, uFades.x, uFades.y, uFades.z) - 1.0) * paint;
    change += vec4(uVelocity * inside, brush.y * inside, brush.y * inside);
    change.zw = sign(change.zw) * max(vec2(0.004), abs(change.zw));

    paint += change;
    paint.xy += 0.5;
    gl_FragColor = clamp(paint, 0.0, 1.0);
  }
`,Je=`
  precision highp float;

  varying vec2 vUv;
  uniform sampler2D uSource;

  void main () {
    gl_FragColor = texture2D(uSource, vUv);
  }
`,Ye=`
  precision highp float;

  varying vec2 vUv;
  uniform sampler2D uSource;
  uniform vec2 uStep;

  void main () {
    vec4 sum = texture2D(uSource, vUv) * 0.2270270;
    sum += texture2D(uSource, vUv + uStep * 1.3846154) * 0.3162162;
    sum += texture2D(uSource, vUv - uStep * 1.3846154) * 0.3162162;
    sum += texture2D(uSource, vUv + uStep * 3.2307692) * 0.0702703;
    sum += texture2D(uSource, vUv - uStep * 3.2307692) * 0.0702703;
    gl_FragColor = sum;
  }
`,Xe=`
  precision highp float;

  varying vec2 vUv;
  uniform sampler2D uPaint;
  uniform vec2 uTexel;
  uniform float uBump;
  uniform float uShine;
  uniform float uRimLight;
  uniform float uDepth;
  uniform vec3 uRipple;
  uniform float uTime;
  uniform float uMost;
  uniform float uFlick;
  uniform float uRainbow;

  float heightAt (vec2 uv) {
    vec4 paint = texture2D(uPaint, uv);
    return (paint.z + paint.w) * 0.5;
  }

  void main () {
    vec4 paint = texture2D(uPaint, vUv);
    float weight = (paint.z + paint.w) * 0.5;
    vec2 velocity = (0.5 - paint.xy - 0.001) * 2.0 * weight;

    // Two texels apart, so the slope is soft.
    vec2 step = uTexel * 2.0;
    vec2 slope = vec2(
      heightAt(vUv + vec2(step.x, 0.0)) - heightAt(vUv - vec2(step.x, 0.0)),
      heightAt(vUv + vec2(0.0, step.y)) - heightAt(vUv - vec2(0.0, step.y))
    );

    // The ripple: soft rings along the depth, drifting outward, which tilt
    // the surface a little more where they pass.
    float ripple = sin(weight * uRipple.y - uTime * uRipple.z);
    slope *= 1.0 + ripple * uRipple.x;

    vec3 normal = normalize(vec3(-slope * uBump, 1.0));
    vec3 light = normalize(vec3(-0.5, 0.6, 0.65));
    float highlight = pow(max(reflect(-light, normal).z, 0.0), 16.0);
    float rim = (1.0 - normal.z) * smoothstep(0.02, 0.2, weight) * (1.0 - smoothstep(0.35, 0.8, weight));

    float body = smoothstep(0.0, 0.35, weight);
    float light_ = body * (highlight * uShine) + rim * uRimLight;
    float deep = smoothstep(0.3, 0.9, weight) * uDepth;

    float phase = weight * 1.6 + (velocity.x - velocity.y) * 2.0;
    vec3 film = 0.5 + 0.5 * cos(6.28318 * (phase + vec3(0.0, 0.33, 0.67)));
    vec3 colour = mix(vec3(1.0), film, uRainbow * uFlick);

    // Light adds, the deep middle darkens: premultiplied, the dark part
    // only adds alpha.
    float shine = clamp(light_, 0.0, uMost);
    float alpha = clamp(shine + deep, 0.0, uMost);
    gl_FragColor = vec4(colour * shine, alpha);
  }
`;function Ze({zones:e,isActive:t=()=>!0}){let n=document.createElement(`canvas`);n.className=`rainbow-trail`,n.setAttribute(`aria-hidden`,`true`);let r={alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1},i=n.getContext(`webgl2`,r)||n.getContext(`webgl`,r);if(!i)return null;document.body.append(n);let a=typeof WebGL2RenderingContext<`u`&&i instanceof WebGL2RenderingContext,o={internal:i.RGBA,type:i.UNSIGNED_BYTE};a&&i.getExtension(`EXT_color_buffer_float`)&&(o={internal:i.RGBA16F,type:i.HALF_FLOAT});function s(e,t){let n=i.createShader(e);if(i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(i.getShaderInfoLog(n));return n}let c=s(i.VERTEX_SHADER,Ke);function l(e){let t=i.createProgram();if(i.attachShader(t,c),i.attachShader(t,s(i.FRAGMENT_SHADER,e)),i.bindAttribLocation(t,0,`aPosition`),i.linkProgram(t),!i.getProgramParameter(t,i.LINK_STATUS))throw Error(i.getProgramInfoLog(t));let n={},r=i.getProgramParameter(t,i.ACTIVE_UNIFORMS);for(let e=0;e<r;e+=1){let r=i.getActiveUniform(t,e).name;n[r]=i.getUniformLocation(t,r)}return{program:t,uniforms:n}}let u={paint:l(qe),copy:l(Je),blur:l(Ye),display:l(Xe)};i.bindBuffer(i.ARRAY_BUFFER,i.createBuffer()),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),i.STATIC_DRAW),i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,i.createBuffer()),i.bufferData(i.ELEMENT_ARRAY_BUFFER,new Uint16Array([0,1,2,0,2,3]),i.STATIC_DRAW),i.vertexAttribPointer(0,2,i.FLOAT,!1,0,0),i.enableVertexAttribArray(0),i.disable(i.BLEND);function d(e,t){let n=i.createTexture();i.bindTexture(i.TEXTURE_2D,n),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texImage2D(i.TEXTURE_2D,0,o.internal,e,t,0,i.RGBA,o.type,null);let r=i.createFramebuffer();return i.bindFramebuffer(i.FRAMEBUFFER,r),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,n,0),{texture:n,fbo:r,width:e,height:t}}function f(e){i.bindFramebuffer(i.FRAMEBUFFER,e.fbo),i.clearColor(.5,.5,0,0),i.clear(i.COLOR_BUFFER_BIT)}let p,m,h,g;function _(){let e=Math.min(devicePixelRatio||1,2);n.width=Math.round(innerWidth*e),n.height=Math.round(innerHeight*e);let t=Math.max(1,n.width>>2),r=Math.max(1,n.height>>2);for(let e of[p,m,h,g])e&&(i.deleteTexture(e.texture),i.deleteFramebuffer(e.fbo));p=d(t,r),m=d(t,r),h=d(Math.max(1,n.width>>3),Math.max(1,n.height>>3)),g=d(h.width,h.height);for(let e of[p,m,h,g])f(e)}_(),addEventListener(`resize`,_);function v(e,t,r){let a=u[e];i.useProgram(a.program),r(a.uniforms),t?(i.bindFramebuffer(i.FRAMEBUFFER,t.fbo),i.viewport(0,0,t.width,t.height)):(i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,n.width,n.height)),i.drawElements(i.TRIANGLES,6,i.UNSIGNED_SHORT,0)}function y(e,t){return i.activeTexture(i.TEXTURE0+e),i.bindTexture(i.TEXTURE_2D,t.texture),e}let b={x:0,y:0,lastX:0,lastY:0,moved:!1},x=[0,0,0,0],S=[0,0,0,0],C=[0,0],w=0,T=0,E=0,D=0;function O(e){w=0;let t=Math.min((e-(T||e))/1e3,1/30);T=e;let n=Math.hypot(b.x-b.lastX,b.y-b.lastY),r=b.moved&&n<=We?n/Math.max(t,1/240):0,a=Math.min(1,Math.max(0,(r-Ve)/1100));D=Math.max(a,D*He);let o=Math.min(1,n/I.radiusRange),s=I.minRadius+(I.maxRadius-I.minRadius)*o;b.moved||(s=0);let c=n>We;if(c&&(s=0),s=s/innerHeight*p.height,b.moved=!1,b.lastX=b.x,b.lastY=b.y,x[0]=S[0],x[1]=S[1],x[2]=S[2],x[3]=S[3],S[0]=b.x/innerWidth*p.width,S[1]=(1-b.y/innerHeight)*p.height,S[2]=s,S[3]=1,c&&(x[0]=S[0],x[1]=S[1],x[2]=0),C[0]=C[0]*I.accelerationFade+(S[0]-x[0])*t*.8,C[1]=C[1]*I.accelerationFade+(S[1]-x[1])*t*.8,[m,p]=[p,m],v(`paint`,p,e=>{i.uniform1i(e.uPrev,y(0,m)),i.uniform1i(e.uLow,y(1,h)),i.uniform2f(e.uTexel,1/p.width,1/p.height),i.uniform4f(e.uFrom,...x),i.uniform4f(e.uTo,...S),i.uniform1f(e.uPush,I.pushStrength),i.uniform3f(e.uFades,I.velocityFade,I.slowWeightFade,I.fastWeightFade),i.uniform2f(e.uVelocity,...C)}),v(`copy`,h,e=>{i.uniform1i(e.uSource,y(0,p))}),v(`blur`,g,e=>{i.uniform1i(e.uSource,y(0,h)),i.uniform2f(e.uStep,1/h.width,0)}),v(`blur`,h,e=>{i.uniform1i(e.uSource,y(0,g)),i.uniform2f(e.uStep,0,1/h.height)}),v(`display`,null,t=>{i.uniform1i(t.uPaint,y(0,p)),i.uniform2f(t.uTexel,1/p.width,1/p.height),i.uniform1f(t.uBump,Ne),i.uniform1f(t.uShine,Pe),i.uniform1f(t.uRimLight,Fe),i.uniform1f(t.uDepth,Ie),i.uniform3f(t.uRipple,Le,Re,ze),i.uniform1f(t.uTime,e/1e3),i.uniform1f(t.uMost,Be),i.uniform1f(t.uFlick,D),i.uniform1f(t.uRainbow,Ue)}),e-E<Ge)w=requestAnimationFrame(O);else{T=0,C[0]=0,C[1]=0,D=0;for(let e of[p,m,h,g])f(e);i.bindFramebuffer(i.FRAMEBUFFER,null),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT)}}let k=t=>e.some(e=>typeof e==`string`?!!t?.closest?.(e):e.contains(t));return addEventListener(`pointermove`,e=>{if(e.pointerType!==`mouse`)return;let n=t()&&k(e.target);document.documentElement.classList.toggle(`is-rainbow-cursor`,n),n&&(w||(b.lastX=e.clientX,b.lastY=e.clientY,S[0]=e.clientX/innerWidth*p.width,S[1]=(1-e.clientY/innerHeight)*p.height,S[2]=0),b.x=e.clientX,b.y=e.clientY,b.moved=!0,E=performance.now(),w||=requestAnimationFrame(O))},{passive:!0}),document.addEventListener(`pointerleave`,()=>{document.documentElement.classList.remove(`is-rainbow-cursor`)}),document.documentElement.classList.add(`has-rainbow-trail`),{canvas:n}}var Qe=80,$e=6,et=2.5,tt=`#version 300 es
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,nt=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uVideo;
uniform vec2 uResolution;
uniform vec2 uMouse;
// The autopilot's point; far off the frame unless it is on.
uniform vec2 uWander;
uniform float uTime;
uniform float uHover;
uniform float uGrid;

float rand(vec2 co) {
  return fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453);
}

vec3 frameAt(vec2 uv) {
  return texture(uVideo, vec2(uv.x, 1.0 - uv.y)).rgb;
}

// Whether a square shows: a few flicker on at random, and those near the
// cursor light up (most of them; which ones changes only slowly).
// Scattered (his note, same day: "scattered, not all"): near the cursor
// about a third of the squares are lit at any moment, each turning on and
// off at its own pace, thinning out toward the edge of the reach; a few
// more flicker further out.
float isActive(vec2 cell, vec2 aspect) {
  float grid = max(uGrid, 1.0);
  float seed = rand(cell * 37.0);
  float speed = mix(0.8, 3.0, seed);
  float step_ = floor(uTime * speed + seed * 100.0);
  float roll = rand(cell + vec2(step_, seed * 5.0));
  vec2 centre = (cell + 0.5) / grid;
  vec2 mouse = uMouse * aspect;
  // Nearest of the cursor and the autopilot, so both light squares at once.
  float reach = min(distance(centre, mouse), distance(centre, uWander * aspect));
  float near = 1.0 - smoothstep(0.06, 0.2, reach);
  float far = 1.0 - smoothstep(0.2, 0.34, reach);
  return max(step(1.0 - 0.35 * near, roll), step(1.0 - 0.04 * far, roll));
}

void main() {
  float grid = max(uGrid, 1.0);
  vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
  vec2 cell = floor(vUv * aspect * grid);
  vec2 centreUv = (cell + 0.5) / grid / aspect;
  vec3 centre = frameAt(centreUv);
  float onFlower = step(0.08, max(max(centre.r, centre.g), centre.b));
  float lit = isActive(cell, aspect) * onFlower;
  if (lit < 0.5) {
    fragColor = vec4(0.0);
    return;
  }

  // The flower inside, softly blurred and lifted a little toward white.
  vec2 blur = vec2(2.0) / max(uResolution, vec2(1.0));
  vec3 sum = vec3(0.0);
  for (int x = -2; x <= 2; x++) {
    for (int y = -2; y <= 2; y++) {
      sum += frameAt(vUv + vec2(float(x), float(y)) * blur);
    }
  }
  vec3 colour = mix(sum / 25.0, vec3(1.0), 0.1);

  // A light hairline round the square and a soft light along its inside.
  // In pixels, as the squares are small: a 1 px light line, and the soft
  // light over the outer third.
  vec2 inCell = fract(vUv * aspect * grid);
  float cellPixels = uResolution.y / grid;
  float toEdge = min(min(inCell.x, 1.0 - inCell.x), min(inCell.y, 1.0 - inCell.y)) * cellPixels;
  float line = 1.0 - smoothstep(0.5, 1.5, toEdge);
  float halo = smoothstep(cellPixels * 0.35, 0.0, toEdge) * 0.22;
  colour = mix(colour, vec3(1.0), halo);
  colour = mix(colour, vec3(0.75), line * 0.6);

  fragColor = vec4(colour * uHover, uHover);
}`;function rt(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(r));return r}var it=[`top`,`opacity`,`filter`,`scale`,`clipPath`,`transform`,`translate`];function at(e,{auto:t=!1}={}){let n=document.createElement(`canvas`);n.className=`about-lily-highlight`,n.setAttribute(`aria-hidden`,`true`);let r=n.getContext(`webgl2`,{premultipliedAlpha:!0,alpha:!0,antialias:!1});if(!r)return null;let i=r.createProgram();if(r.attachShader(i,rt(r,r.VERTEX_SHADER,tt)),r.attachShader(i,rt(r,r.FRAGMENT_SHADER,nt)),r.bindAttribLocation(i,0,`position`),r.linkProgram(i),!r.getProgramParameter(i,r.LINK_STATUS))throw Error(r.getProgramInfoLog(i));r.useProgram(i);let a={};for(let e of[`uVideo`,`uResolution`,`uMouse`,`uWander`,`uTime`,`uHover`,`uGrid`])a[e]=r.getUniformLocation(i,e);let o=r.createBuffer();r.bindBuffer(r.ARRAY_BUFFER,o),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),r.STATIC_DRAW),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,0,0);let s=r.createTexture();r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,s),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.uniform1i(a.uVideo,0),e.after(n);let c=[-9,-9],l=!1,u=t,d=0,f=0,p=0,m=!1,h=0,g=0,_=null,v=!1,y=!0,b=0,x=`requestVideoFrameCallback`in e;function S(){e.isConnected&&(h=e.offsetWidth,g=e.offsetHeight,_=e.getBoundingClientRect())}let C=typeof ResizeObserver>`u`?null:new ResizeObserver(S);function w(){b=0,y=!0,m&&!e.paused&&e.isConnected&&(b=e.requestVideoFrameCallback(w))}function T(){y=!0,S(),x&&!b&&m&&(b=e.requestVideoFrameCallback(w))}function E(){y=!0}function D(){m||(m=!0,addEventListener(`pointermove`,j,{passive:!0}),addEventListener(`resize`,S,{passive:!0}),e.addEventListener(`play`,T),e.addEventListener(`loadeddata`,E),e.addEventListener(`seeked`,E),C?.observe(e),S(),x&&!b&&!e.paused&&(b=e.requestVideoFrameCallback(w)))}function O(){m&&(m=!1,removeEventListener(`pointermove`,j),removeEventListener(`resize`,S),e.removeEventListener(`play`,T),e.removeEventListener(`loadeddata`,E),e.removeEventListener(`seeked`,E),C?.disconnect(),b&&=(e.cancelVideoFrameCallback?.(b),0))}function k(){O(),l=!1,d=0,f&&=(cancelAnimationFrame(f),0)}function A(){h&&g||S();let e=Math.min(devicePixelRatio||1,1.5),t=Math.max(1,Math.round(h*e)),r=Math.max(1,Math.round(g*e));(n.width!==t||n.height!==r)&&(n.width=t,n.height=r)}function j(t){if(!e.isConnected){k();return}let n=_&&_.width&&_.height?_:e.getBoundingClientRect();if(_=n,!n.width||!n.height){l=!1;return}let r=(t.clientX-n.left)/n.width,i=1-(t.clientY-n.top)/n.height;l=r>=0&&r<=1&&i>=0&&i<=1&&Number(e.style.opacity||1)>.5,l&&(c=[r,i]),l&&!f&&(p=performance.now(),f=requestAnimationFrame(M))}function M(t){if(!e.isConnected){k();return}let i=Math.min(.05,(t-p)/1e3);p=t;let o=[-9,-9];if(u){let e=t/1e3;o=[.5+.11*Math.sin(e*.31)+.04*Math.sin(e*.83),.6+.09*Math.sin(e*.47+1.3)]}let s=l?1:u?.75:0;d=d<s?Math.min(s,d+$e*i):Math.max(s,d-et*i),A();for(let t of it)n.style[t]=e.style[t];r.viewport(0,0,n.width,n.height),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),e.readyState>=2&&(!x||y||!v)&&(r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,e),y=!1,v=!0),r.uniform2f(a.uResolution,n.width,n.height),r.uniform2f(a.uMouse,c[0],c[1]),r.uniform2f(a.uWander,o[0],o[1]),r.uniform1f(a.uTime,t/1e3),r.uniform1f(a.uHover,d);let m=innerWidth>=600?Math.max(innerWidth/Qe,18):Math.max(innerWidth/Qe,12);r.uniform1f(a.uGrid,Math.max(1,g/m)),r.drawArrays(r.TRIANGLE_STRIP,0,4),f=l||d>0||u?requestAnimationFrame(M):0}D();function N(e){u=e,u?(D(),f||=(p=performance.now(),requestAnimationFrame(M))):k()}return N(u),{setAuto:N,stop:k,dispose(){k(),r.getExtension(`WEBGL_lose_context`)?.loseContext(),n.remove()}}}var ot=`#version 300 es
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,st=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D uVideo;
void main() {
  vec3 colour = texture(uVideo, vec2(vUv.x, 1.0 - vUv.y)).rgb;
  float alpha = smoothstep(0.03, 0.3, max(max(colour.r, colour.g), colour.b));
  fragColor = vec4(colour, alpha);
}`;function ct(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(r));return r}function lt(e){let t=document.createElement(`canvas`);t.className=`home-flower-key`,t.setAttribute(`aria-hidden`,`true`);let n=t.getContext(`webgl2`,{premultipliedAlpha:!0,alpha:!0,antialias:!1});if(!n)return null;let r=n.createProgram();if(n.attachShader(r,ct(n,n.VERTEX_SHADER,ot)),n.attachShader(r,ct(n,n.FRAGMENT_SHADER,st)),n.bindAttribLocation(r,0,`position`),n.linkProgram(r),!n.getProgramParameter(r,n.LINK_STATUS))throw Error(n.getProgramInfoLog(r));n.useProgram(r);let i=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,i),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0);let a=n.createTexture();n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,a),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.uniform1i(n.getUniformLocation(r,`uVideo`),0),e.after(t),e.classList.add(`is-keyed`);let o=0,s=0,c=0;function l(){s=e.offsetWidth,c=e.offsetHeight}function u(){s&&c||l();let e=Math.min(devicePixelRatio||1,2),n=Math.round(s*e),r=Math.round(c*e);n>0&&r>0&&(t.width!==n||t.height!==r)&&(t.width=n,t.height=r)}function d(){e.isConnected&&(u(),t.width&&t.height&&(n.viewport(0,0,t.width,t.height),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),e.readyState>=2&&(n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),n.drawArrays(n.TRIANGLE_STRIP,0,4))))}let f=`requestVideoFrameCallback`in e;function p(){o=0,e.isConnected&&(d(),!e.paused&&(o=f?e.requestVideoFrameCallback(p):requestAnimationFrame(p)))}function m(){l(),o||p()}return e.addEventListener(`play`,m),e.addEventListener(`loadeddata`,d),e.addEventListener(`seeked`,d),new ResizeObserver(()=>{l(),d()}).observe(e),m(),t}var ut=`#version 300 es
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,dt=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform vec2 uResolution;
uniform vec2 uCenter;
uniform float uTime;
uniform vec3 uEmber;
uniform vec3 uRed;
uniform vec3 uLight;

float hash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float noise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y),
    f.z
  );
}

float fbm(vec3 p) {
  float sum = 0.0;
  float weight = 0.55;
  for (int i = 0; i < 4; i++) {
    sum += noise(p) * weight;
    p = p * 2.02 + vec3(3.1, 7.7, 1.9);
    weight *= 0.5;
  }
  return sum;
}

void main() {
  float aspect = uResolution.x / uResolution.y;
  // Centred on the lily, wherever it sits on the canvas (uCenter).
  vec2 p = (vUv - uCenter) * vec2(aspect, 1.0);
  float r = length(p);
  vec2 dir = r > 0.0001 ? p / r : vec2(0.0);

  // Noise read along the direction from the centre and the distance from
  // it, with the distance running backward in time: the shapes travel
  // outward. Folded once through itself so they curl like liquid.
  vec3 q = vec3(dir * 1.6, r * 3.2 - uTime * 0.22);
  float fold = fbm(q + vec3(0.0, 0.0, uTime * 0.05));
  float n = fbm(q + vec3(fold * 1.8, fold * 1.2, 0.0));

  // The light: strongest at the centre, its reach pushed out and pulled in
  // by the noise, so the edge is ragged and alive rather than a circle.
  // Sized for the full screen canvas (about the same on screen as when it
  // sat inside the stage).
  // It keeps this calm loop even with the music on: the beat stays on the
  // Sound cell and the ASCII pulses, not here (his call, 2026-12-01).
  float reach = 0.29 + 0.18 * (n - 0.5) * 2.0;
  float light = exp(-pow(r / max(reach, 0.05), 2.0) * 1.6);
  light *= 0.55 + 0.75 * n;
  light = clamp(light, 0.0, 1.0);

  vec3 colour = mix(uEmber, uRed, smoothstep(0.15, 0.6, light));
  colour = mix(colour, uLight, smoothstep(0.7, 1.0, light) * 0.5);
  float alpha = smoothstep(0.02, 0.9, light) * 0.85;

  fragColor = vec4(colour * alpha, alpha);
}`;function ft(e,t,n){let r=e.createShader(t);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(r));return r}function pt(e){let t=parseInt(e.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]}function mt(e,{reduceMotion:t,center:n}){let r=document.createElement(`canvas`);r.className=`home-liquid`,r.setAttribute(`aria-hidden`,`true`);let i=r.getContext(`webgl2`,{premultipliedAlpha:!0,alpha:!0,antialias:!1});if(!i)return null;let a=i.createProgram();if(i.attachShader(a,ft(i,i.VERTEX_SHADER,ut)),i.attachShader(a,ft(i,i.FRAGMENT_SHADER,dt)),i.bindAttribLocation(a,0,`position`),i.linkProgram(a),!i.getProgramParameter(a,i.LINK_STATUS))throw Error(i.getProgramInfoLog(a));i.useProgram(a);let o=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,o),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),i.STATIC_DRAW),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,2,i.FLOAT,!1,0,0);let s={};for(let e of[`uResolution`,`uCenter`,`uTime`,`uEmber`,`uRed`,`uLight`])s[e]=i.getUniformLocation(a,e);i.uniform3fv(s.uEmber,pt(`#7e1b15`)),i.uniform3fv(s.uRed,pt(`#f13729`)),i.uniform3fv(s.uLight,pt(`#ff6a55`)),e.append(r);let c=!1,l=0,u=0,d=8,f=null;function p(){m(),f=r.getBoundingClientRect()}function m(){let t=Math.max(1,Math.round(e.clientWidth*.55)),n=Math.max(1,Math.round(e.clientHeight*.55));(r.width!==t||r.height!==n)&&(r.width=t,r.height=n)}function h(){r.width&&r.height||m(),f&&f.width&&f.height||(f=r.getBoundingClientRect()),i.viewport(0,0,r.width,r.height),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.uniform2f(s.uResolution,r.width,r.height);let e=n?n():null;i.uniform2f(s.uCenter,e&&f.width?(e.x-f.left)/f.width:.5,e&&f.height?1-(e.y-f.top)/f.height:.5),i.uniform1f(s.uTime,d),i.drawArrays(i.TRIANGLE_STRIP,0,4)}function g(e){if(l=0,!c)return;let n=u?Math.min(.05,(e-u)/1e3):0;u=e;let r=!t;r&&(d+=n),h(),r&&(l=requestAnimationFrame(g))}return new ResizeObserver(()=>{p(),h()}).observe(e),{setActive(e){c=e,u=0,c&&p(),c&&!l&&(l=requestAnimationFrame(g)),!c&&l&&(cancelAnimationFrame(l),l=0)}}}var ht=` .:-=+*#%@`,gt=10,_t=16,vt=12,yt=.16,bt=.12,L=[236,235,231],xt=[241,55,41],St=4,Ct=[1.6,3.4],wt=2.8,Tt=180,Et=22,Dt=.85,Ot=2,kt=.8,At=6,jt=36;function Mt(e,{reduceMotion:t=!1,quiet:n=null,track:r=e,avoid:i=null}={}){let a=document.createElement(`canvas`);a.className=`contact-ascii`,a.setAttribute(`aria-hidden`,`true`),e.prepend(a);let o=a.getContext(`2d`),s=Math.min(window.devicePixelRatio||1,2),c=0,l=0,u=0,d=0,f=0,p=!0,m=[],h={x:-9999,y:-9999,strength:0},g={x:-9999,y:-9999,strength:0},_=[],v=0,y=F().beats,b=0;function x(){let n=e.getBoundingClientRect();c=n.width,l=n.height,u=Math.ceil(c/gt),d=Math.ceil(l/_t),a.width=Math.round(c*s),a.height=Math.round(l*s),a.style.width=`${c}px`,a.style.height=`${l}px`,o.setTransform(s,0,0,s,0,0),o.font=`400 ${vt}px 'Space Mono', ui-monospace, monospace`,o.textBaseline=`top`,S(),t&&!f&&T(0)}function S(){if(!n)return;let t=e.getBoundingClientRect();m=[...n.children].map(e=>e.getBoundingClientRect()).filter(e=>e.width>0).map(e=>({x:e.left-t.left+e.width/2,y:e.top-t.top+e.height/2,r:Math.max(e.width,e.height)/2+At}))}function C(e,t){let n=1;for(let r of m){let i=Math.hypot(e-r.x,t-r.y),a=Math.min(1,Math.max(0,(i-r.r)/jt));n=Math.min(n,a*a*(3-2*a))}return n}function w(e,t,n){let r=Math.sin(e*.09+n*.35)*Math.cos(t*.13-n*.22),i=Math.sin((e+t)*.05-n*.18);return(r*.6+i*.4)*.5+.5}function T(e){o.clearRect(0,0,c,l);let t=1+F().pulse*kt,n=Array.from({length:St},()=>Array.from({length:10},()=>[]));for(let r=0;r<d;r+=1){let i=r*_t;for(let a=0;a<u;a+=1){let o=a*gt,s=w(a,r,e)*yt*t,c=1;if(m.length&&(c=C(o+gt/2,i+_t/2),c===0))continue;let l=0;if(g.strength>.01){let t=o-g.x,n=i-g.y;l=Math.exp(-(t*t+n*n)/6400)*g.strength,s+=l*(.55+w(a,r,e*2)*.45)}for(let t of _){let n=(Math.hypot(o-t.x,i-t.y)-t.radius)/Et,c=Math.exp(-n*n)*t.power;c>.01&&(l=Math.max(l,c),s+=c*(.45+w(a,r,e*2)*.55))}s*=c;let u=Math.min(9,Math.floor(s*10)),d=Math.min(3,Math.floor(l*2.4*St));u>0&&n[d][u].push(o,i)}}for(let e=0;e<St;e+=1){let t=e/3,r=Math.round(L[0]+(xt[0]-L[0])*t),i=Math.round(L[1]+(xt[1]-L[1])*t),a=Math.round(L[2]+(xt[2]-L[2])*t);for(let s=1;s<10;s+=1){let c=n[e][s];if(!c.length)continue;let l=.06+s/9*(.36+t*.46);o.fillStyle=`rgb(${r} ${i} ${a} / ${l})`;let u=ht[s];for(let e=0;e<c.length;e+=2)o.fillText(u,c[e],c[e+1])}}}function E(t){if(c<=0)return;let n=e.getBoundingClientRect(),r=i?.getBoundingClientRect();for(let e=0;e<8;e+=1){let e=Math.random()*c,i=Math.random()*l;if(!(r&&e+n.left>r.left&&e+n.left<r.right&&i+n.top>r.top&&i+n.top<r.bottom)&&C(e,i)>.5){_.push({x:e,y:i,born:t,radius:0,power:0});break}}}function D(e){let t=F();t.beats!==y&&(y=t.beats,b+=1,t.active&&b%Ot===0&&E(e)),!t.active&&e>=v&&(E(e),v=e+Ct[0]+Math.random()*(Ct[1]-Ct[0])),_=_.filter(t=>e-t.born<wt);for(let t of _){let n=(e-t.born)/wt;t.radius=Tt*(1-(1-n)**3),t.power=Dt*Math.sin(Math.PI*Math.min(1,n*1.4))*(1-n)}}function O(){let e=F();return!t||e.active||e.pulse>.01||_.length>0}function k(e){f=0,p&&(O()?(g.x+=(h.x-g.x)*bt,g.y+=(h.y-g.y)*bt,g.strength+=(h.strength-g.strength)*bt,D(e/1e3),T(e/1e3),f=requestAnimationFrame(k)):T(0))}let A=ne(()=>{p&&!f&&(f=requestAnimationFrame(k))});function j(n){let r=e.getBoundingClientRect();h.x=n.clientX-r.left,h.y=n.clientY-r.top,g.strength<.01&&(g.x=h.x,g.y=h.y),h.strength=1,t&&!f&&(g.x=h.x,g.y=h.y,g.strength=1,T(0))}function M(){h.strength=0,t&&!f&&(g.strength=0,T(0))}let N=new ResizeObserver(x);return N.observe(e),n&&N.observe(n),r.addEventListener(`pointermove`,j),r.addEventListener(`pointerleave`,M),document.fonts?.ready.then(()=>{p&&x()}),x(),O()&&(f=requestAnimationFrame(k)),{stop(){p=!1,A(),cancelAnimationFrame(f),N.disconnect(),r.removeEventListener(`pointermove`,j),r.removeEventListener(`pointerleave`,M),a.remove()}}}var Nt=`<svg class="work-detail-picker-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9" /></svg>`;function R(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r}function Pt({names:e,go:t,signal:n}){let r=R(`div`,`work-detail-picker`),i=R(`button`,`work-detail-picker-toggle`);i.type=`button`,i.setAttribute(`aria-expanded`,`false`),i.setAttribute(`aria-haspopup`,`true`);let a=R(`span`,`work-detail-picker-name`);i.append(a),i.insertAdjacentHTML(`beforeend`,Nt);let o=R(`ol`,`work-detail-picker-card`);o.setAttribute(`aria-label`,`Sections`),o.hidden=!0;let s=e.map((e,n)=>{let r=R(`li`),i=R(`button`,`work-detail-picker-link`,e);return i.type=`button`,i.addEventListener(`click`,()=>{u(!1),t(n)}),r.append(i),o.append(r),i});r.append(i,o);let c=0;function l(){return i.getAttribute(`aria-expanded`)===`true`}function u(e){clearTimeout(c),i.setAttribute(`aria-expanded`,String(e)),e?(o.hidden=!1,requestAnimationFrame(()=>o.classList.add(`is-open`))):(o.classList.remove(`is-open`),c=setTimeout(()=>o.hidden=!0,300))}i.addEventListener(`click`,()=>u(!l())),window.addEventListener(`pointerdown`,e=>{l()&&!r.contains(e.target)&&u(!1)},{signal:n}),window.addEventListener(`keydown`,e=>{e.key===`Escape`&&l()&&(e.stopImmediatePropagation(),u(!1),i.focus({preventScroll:!0}))},{capture:!0,signal:n});let d=-1;function f(t){t!==d&&(d=t,a.textContent=e[t],i.setAttribute(`aria-label`,`Section: ${e[t]}. Show all sections`),s.forEach((e,n)=>e.toggleAttribute(`aria-current`,n===t)))}return f(0),{element:r,update:f}}function Ft(e){for(let t=0;t<4;t+=1){let t=document.createElement(`i`);t.className=`handle`,t.setAttribute(`aria-hidden`,`true`),e.append(t)}}var z={interval:2800,duration:.42,stagger:.026};function It(e,t){let n=document.createElement(`span`);n.className=`select-line`;let r=!1;for(let i of e){i===` `&&(r=!0);let e=document.createElement(`span`);e.className=t&&r?`select-letter is-serif`:`select-letter`,i===` `&&e.classList.add(`is-space`),e.textContent=i,n.append(e)}return n}function Lt(e,{reduceMotion:t,manual:n=!1}){let r=`cycleSerif`in e.dataset,a=e.dataset.cycle.split(`|`),o=e.querySelector(`.select-text`);Ft(e);let s=document.createElement(`span`);s.className=`sr-only`,s.textContent=a[0],e.append(s),o.setAttribute(`aria-hidden`,`true`);let c=0,l=It(a[0],r);o.replaceChildren(l);let u=e=>{o.style.width=`${Math.ceil(e.getBoundingClientRect().width)}px`};u(l),document.fonts?.ready.then(()=>{e.isConnected&&u(l)});function d(n){if(!e.isConnected||n===c)return;c=n,s.textContent=a[c];let d=It(a[c],r);o.append(d),u(d);let f=l;l=d,t?f.remove():(i.fromTo(d.children,{yPercent:110},{yPercent:0,duration:z.duration,stagger:z.stagger,ease:`power3.out`}),i.to(f.children,{yPercent:-110,duration:z.duration,stagger:z.stagger,ease:`power3.out`,onComplete:()=>f.remove()}))}let f=e=>d(Math.max(0,Math.min(a.length-1,e)));if(n)return{go:f,stop:()=>{}};let p=0,m=new IntersectionObserver(([e])=>{clearInterval(p),p=0,e.isIntersecting&&(p=setInterval(()=>d((c+1)%a.length),z.interval))});return m.observe(e),{go:f,stop(){clearInterval(p),p=0,m.disconnect()}}}function Rt({title:e=`Leave Lite?`,copy:t=`You’ll open the interactive 3D Desk`,stay:n=`Stay here`,go:r=`Enter 3D Desk`,href:i=`/`,trigger:a=`[data-portfolio-switch]`,variant:o=``,onLeave:s}={}){let c=document.createElement(`dialog`);if(typeof c.showModal!=`function`)return;c.className=o?`portfolio-switch portfolio-switch--${o}`:`portfolio-switch`,c.setAttribute(`aria-labelledby`,`portfolio-switch-title`),c.setAttribute(`aria-describedby`,`portfolio-switch-description`),c.setAttribute(`data-lenis-prevent`,``),c.innerHTML=`
    <form method="dialog">
      <h2 id="portfolio-switch-title" tabindex="-1" autofocus>${e}</h2>
      <p id="portfolio-switch-description" class="portfolio-switch-copy">${t}</p>
      <div class="portfolio-switch-actions">
        <button type="submit">${n}</button>
        <a class="portfolio-switch-primary" href="${i}">${r}</a>
      </div>
    </form>
  `,document.body.append(c);let l;for(let e of document.querySelectorAll(a))e.setAttribute(`aria-haspopup`,`dialog`);if(document.addEventListener(`click`,e=>{let t=e.target.closest?.(a);t&&(e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||(e.preventDefault(),l=t,c.showModal()))}),s){let e=c.querySelector(`.portfolio-switch-primary`);e.addEventListener(`click`,t=>{t.ctrlKey||t.metaKey||t.shiftKey||t.altKey||(t.preventDefault(),l=null,c.close(),s(e.href))})}c.addEventListener(`keydown`,e=>{e.key===`Escape`&&e.stopPropagation()}),c.addEventListener(`close`,()=>l?.focus({preventScroll:!0}))}Rt({title:`Leave Lite Portfolio?`});var zt={arrow:`<path d="M7 17 17 7M7 7h10v10" />`,right:`<path d="M5 12h14M12 5l7 7-7 7" />`,left:`<path d="M19 12H5M12 19l-7-7 7-7" />`,close:`<path d="M18 6 6 18M6 6l12 12" />`,linkedin:`<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />`,instagram:`<rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />`,behance:`<path d="M3 18v-12h4.5a3 3 0 0 1 0 6a3 3 0 0 1 0 6h-4.5" /><path d="M3 12h4.5" /><path d="M14 13h7a3.5 3.5 0 0 0-7 0v.5a3.5 3.5 0 0 0 6.5 1.5" /><path d="M16 6h3" />`,dribbble:`<circle cx="12" cy="12" r="10" /><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />`,desk:`<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" />`,home:`<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />`,user:`<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />`,briefcase:`<rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />`,compass:`<circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />`,mail:`<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />`};function B(e){return`<svg class="icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${zt[e]}</svg>`}for(let e of document.querySelectorAll(`[data-icon]`))e.outerHTML=B(e.dataset.icon);var V=[[`LinkedIn`,`https://www.linkedin.com/in/prasetyo-aji-muhammad/`],[`Instagram`,`https://www.instagram.com/prasetyoaji_/`],[`Behance`,`https://www.behance.net/prasetyoaji`],[`Dribbble`,`https://dribbble.com/prasetyoaji4`]],Bt={pegipegi:`#f64001`,shopeemall:`#ee4d2d`,waze:`#33ccff`,"cek-toko-obat":`#0964d7`,reservation:`#b63935`,evcharging:`#0c75eb`,spendwise:`#5ed670`,mocku:`#6f8a4f`},Vt=[...[...s,...c].map(e=>({id:e.slug,name:e.name,type:`Case Study`,domain:e.list.title,line:e.list.line,year:e.year,href:e.href,cover:e.cover})),...l.map(t=>({id:t.slug,name:t.name,type:`Project`,domain:e[t.slug],line:t.problem,year:t.year,href:t.href,cover:t.cover})),{id:`mocku`,name:`Mocku`,type:`Project`,domain:e.mocku,line:`Device mockup studio`,year:`2026`,href:`https://mockustudio.app`,external:!0,poster:`/works/mocku-thumb-poster.jpg`}].sort((e,t)=>Number(t.year)-Number(e.year)||(e.type===`Project`?-1:0)-(t.type===`Project`?-1:0)).map(e=>({...e,tint:Bt[e.id],poster:`/works/${e.id}-card.webp`,clipAv1:`/works/${e.id}-thumb-av1.mp4`,clip:`/works/${e.id}-thumb.mp4`})),H=[{id:`home`,number:`01`,name:`Home`,icon:`home`},{id:`about`,number:`02`,name:`About`,icon:`user`},{id:`work`,number:`03`,name:`Work`,icon:`briefcase`},{id:`explorations`,number:`04`,name:`Explorations`,icon:`compass`},{id:`contact`,number:`05`,name:`Contact`,icon:`mail`}],U=document.querySelector(`[data-app]`),W=document.querySelector(`[data-stage]`),Ht=document.querySelector(`[data-clock]`);Ht&&ye(Ht);var Ut=document.querySelector(`[data-side-social]`);Ut&&(Ut.innerHTML=[[`linkedin`,...V[0],`#0a66c2`],[`behance`,...V[2],`#1769ff`],[`dribbble`,...V[3],`#ea4c89`],[`instagram`,...V[1],`#e1306c`]].map(([e,t,n,r])=>`
    <a class="side-social-link" href="${n}" target="_blank" rel="noopener" aria-label="${t}" style="--brand: ${r}">
      ${B(e).replace(`width="14" height="14"`,`width="20" height="20"`)}
    </a>
  `).join(``));var Wt=document.querySelector(`.side-bottom [data-portfolio-sound]`);Wt&&Me(Wt,{reduceMotion:window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,music:document.querySelector(`[data-portfolio-music]`)});var Gt=[`work`,`explorations`];if(window.matchMedia(`(pointer: fine)`).matches&&!window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)try{Ze({zones:[`[data-stage]`],isActive:()=>Gt.includes(U.dataset.page)&&!U.classList.contains(`has-detail`)})}catch(e){console.warn(`Cursor trail off:`,e)}var G=document.querySelector(`[data-pages]`),K=window.matchMedia(`(max-width: 767px), (max-width: 1023px) and (orientation: portrait)`);de(document.querySelector(`[data-portfolio-sound]`),document.querySelector(`[data-portfolio-music]`),{reduceMotion:window.matchMedia(`(prefers-reduced-motion: reduce)`).matches});var q={id:null,focus:()=>{},leave:()=>{}};function Kt(){G.querySelector(`.page-link`)||G.insertAdjacentHTML(`afterbegin`,H.map(e=>`
      <a class="page-link" href="#${e.id}" aria-label="${e.name}"><span class="page-icon" aria-hidden="true">${B(e.icon)}</span><span class="page-name">${e.name}</span></a>
    `).join(``));let e=[...G.querySelectorAll(`.page-link`)];H.forEach((t,n)=>{let r=e[n];if(!r)return;let i=t.id===q.id,a=r.classList.contains(`is-active`);r.classList.toggle(`is-active`,i),i?r.setAttribute(`aria-current`,`page`):r.removeAttribute(`aria-current`);let o=r.querySelector(`.page-name`);i?(a&&o.querySelector(`.letter`)||(o.innerHTML=`<span class="sr-only">${t.name}</span><span aria-hidden="true">${[...t.name].map(e=>`<span class="letter">${e}</span>`).join(``)}</span>`),r.querySelector(`.page-dot`)||r.insertAdjacentHTML(`beforeend`,`<span class="page-dot" aria-hidden="true"></span>`)):((a||o.children.length)&&(o.textContent=t.name),r.querySelector(`.page-dot`)?.remove())});let t=G.querySelector(`.page-link.is-active`);Jt(t),X(t),$t(t),clearTimeout(Yt);let n=t?t.querySelectorAll(`.letter`).length:0;Yt=setTimeout(()=>X(t),n*Zt+Z.length*Xt+20)}var qt=window.matchMedia(`(max-width: 599px)`);function Jt(e){if(!qt.matches||!e)return;let t=e.getAttribute(`href`),n=t===`#contact`,r=G.querySelector(`.pages-pill`);if(r?.dataset.target===t)return;if(!r){if(n)return;r=document.createElement(`span`),r.className=`pages-pill`,r.setAttribute(`aria-hidden`,`true`),G.append(r)}r.dataset.target=t;let i=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;if(n){r.getAnimations().forEach(e=>e.commitStyles?.()),r.animate([{opacity:1},{opacity:0}],{duration:200,easing:`ease-out`,fill:`forwards`});return}let a=r.style.left&&getComputedStyle(r).opacity!==`0`,o=r.getBoundingClientRect().left-G.getBoundingClientRect().left;if(r.getAnimations().forEach(e=>e.cancel()),r.style.left=`${e.offsetLeft}px`,r.style.width=`${e.offsetWidth}px`,!a||i){r.animate([{opacity:0,transform:`scale(0.9)`},{opacity:1,transform:`scale(1)`}],{duration:250,easing:`cubic-bezier(0.23, 1, 0.32, 1)`});return}let s=o-e.offsetLeft;r.animate([{transform:`translateX(${s}px) scaleX(1)`},{transform:`translateX(${s*.45}px) scaleX(1.18)`,offset:.5},{transform:`translateX(0) scaleX(1)`}],{duration:480,easing:`cubic-bezier(0.32, 0.72, 0, 1)`})}new ResizeObserver(()=>{let e=G.querySelector(`.pages-pill`);if(!e||!qt.matches)return;let t=G.querySelector(`.page-link[href="${e.dataset.target}"]`);t&&e.dataset.target!==`#contact`&&(e.getAnimations().forEach(e=>e.finish()),e.style.left=`${t.offsetLeft}px`,e.style.width=`${t.offsetWidth}px`)}).observe(G),G.addEventListener(`click`,e=>{let t=e.target.closest(`.page-link`);t&&Jt(t)});var J=document.querySelector(`[data-marker]`),Y=null,Yt=0;function X(e){if(!e||!e.isConnected)return;let t=[...G.children].indexOf(e),n=e.querySelector(`.page-dot`),r=J.parentElement.getBoundingClientRect(),i=n.getBoundingClientRect(),a=i.left-r.left+i.width/2,o=i.top-r.top+i.height/2,s=Y===null||Y===t?0:t-Y,c=(Number(J.dataset.spin)||0)+s*90;J.dataset.spin=String(c),J.classList.toggle(`is-placed`,Y!==null),J.style.transform=`translate(${a}px, ${o}px) translate(-50%, -50%) rotate(${45+c}deg)`,Y=t}window.addEventListener(`resize`,()=>X(G.querySelector(`.page-link.is-active`))),document.fonts.ready.then(()=>X(G.querySelector(`.page-link.is-active`)));var Z=[`Redaction 100`,`Redaction 100`,`Redaction 70`,`Redaction 50`,`Redaction 35`,`Redaction 20`,`Redaction 50`],Xt=70,Zt=40;for(let e of new Set(Z))document.fonts.load(`italic 24px '${e}'`);var Qt=[];function $t(e){if(Qt.forEach(clearTimeout),Qt=[],!e)return;let t=[...e.querySelectorAll(`.letter`)],n=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,r=Z.length-1;t.forEach((e,t)=>{n?(e.style.fontFamily=`'${Z[r]}', var(--font-serif)`,e.classList.add(`is-settled`)):Z.forEach((n,i)=>{Qt.push(setTimeout(()=>{e.isConnected&&(e.style.fontFamily=`'${n}', var(--font-serif)`,e.classList.toggle(`is-settled`,i===r))},t*Zt+i*Xt))})})}function en(e){return`
    <div class="behind" aria-hidden="true">
      ${H.filter(t=>t.id!==e&&t.id!==`home`).slice(0,2).map((e,t)=>`
        <a class="sheet sheet-behind sheet-behind-${t}" href="#${e.id}" tabindex="-1">
          <span class="sheet-tab">${e.number} ${e.name}</span>
        </a>
      `).join(``)}
    </div>
  `}function tn(e,t,n=``){let r=H.find(t=>t.id===e);return`
    <div class="desk">
      ${en(e)}
      <article class="sheet sheet-front ${n}">
        <p class="sheet-tab">${r.number} ${r.name}</p>
        ${t}
      </article>
    </div>
  `}var Q=null;function nn(){if(!Q){let e=document.createElement(`section`);e.className=`home`,e.innerHTML=`
      <div class="home-glow" data-home-glow aria-hidden="true"></div>
      <div class="home-stage">
        <video class="home-flower" muted loop playsinline preload="auto" poster="/redo/about-lily-particles-poster.webp" aria-hidden="true">
          <source src="/redo/about-lily-particles.mp4" type="video/mp4">
        </video>
      </div>
      <div class="home-foot">
        <h1 class="home-name"><span>Product</span><em>Designer</em></h1>
        <div class="home-captions">
          <p>Crafting digital experiences</p>
          <p>Design · Technology · AI</p>
        </div>
      </div>
    `;let t=e.querySelector(`video`),n=null,r=()=>{n=t.getBoundingClientRect()};new ResizeObserver(r).observe(t);let i=mt(e.querySelector(`[data-home-glow]`),{reduceMotion:!1,center:()=>(n&&n.width&&n.height||r(),{x:n.left+n.width/2,y:n.top+n.height*.4})});lt(t);let a=at(t,{auto:!0}),o=null;Q={node:e,play(){r(),i?.setActive(!0),a?.setAuto(!0),o&&=(window.removeEventListener(`pointerdown`,o),null),t.play().catch(()=>{o=()=>{o=null,t.play().catch(()=>{})},window.addEventListener(`pointerdown`,o,{once:!0})})},pause(){o&&=(window.removeEventListener(`pointerdown`,o),null),i?.setActive(!1),a?.setAuto(!1),t.pause()}}}let e=document.createElement(`div`);return e.className=`screen`,e.append(Q.node),W.replaceChildren(e),Q.play(),{leave(){Q.pause()}}}var $={bio:[`I’m a <b>product designer</b> in Jakarta, with a <b>background in accounting</b> and <b>3+ years</b> of experience designing digital products across mobile, web and tablet`,`I’ve worked across <b>loyalty programs, HRIS, ERP, eCommerce and B2B</b> products, from early user flows to high-fidelity UI and <b>design systems</b>`],employment:[{role:`UI/UX Designer`,place:`MEMBER.ID`,dates:`Jul 2023 – Aug 2026`},{role:`UI/UX Designer`,place:`PT Folarium Innotek Indonesia`,dates:`Aug 2022 – Jul 2023`}],freelance:[{role:`UI/UX Designer`,place:`Sagara Technology`,dates:`Feb 2022 – Aug 2022`},{role:`UI/UX Designer`,place:`Sociohub by Anteraja`,dates:`Apr 2022 – May 2022`}],education:[{role:`UI/UX Design Program`,place:`Purwadhika Startup and Coding School`,dates:`2021`},{role:`Bachelor’s Degree, Accounting`,place:`Universitas Pelita Harapan`,dates:`2014 – 2018`}],capabilities:[[`Product design`,`UI Design · UX Design · Interaction Design · Responsive Design · Mobile App Design · Web Application Design · Dashboard Design`],[`UX methods`,`User Research · Requirements Gathering · User Flows · Information Architecture · Wireframing · Prototyping · Usability Testing`],[`Design systems`,`Component Libraries · UI Guidelines · Design Consistency · Developer Handoff · Cross-Functional Collaboration`],[`Tools`,`Figma · FigJam · Framer`]]};function rn(e){return`
    <ul class="cv-list">
      ${e.map(e=>`
        <li class="cv-item">
          <span class="cv-role">${e.role}</span>
          <span class="cv-dates">${e.dates}</span>
          <span class="cv-place">${e.place}</span>
        </li>
      `).join(``)}
    </ul>
  `}function an(){W.innerHTML=tn(`about`,`
    ${cn()}
    <h1 class="cv-title">About</h1>

    <section class="cv-section">
      <h2 class="cv-label">Bio</h2>
      <div class="cv-bio">
        ${$.bio.map(e=>`<p>${e}</p>`).join(``)}
      </div>
    </section>

    <section class="cv-section">
      <h2 class="cv-label">Employment</h2>
      ${rn($.employment)}
    </section>

    <section class="cv-section">
      <h2 class="cv-label">Freelance</h2>
      ${rn($.freelance)}
    </section>

    <section class="cv-section">
      <h2 class="cv-label">Education</h2>
      ${rn($.education)}
    </section>

    <section class="cv-section">
      <h2 class="cv-label">Capabilities</h2>
      <dl class="cv-skills">
        ${$.capabilities.map(([e,t])=>`
          <div>
            <dt>${e}</dt>
            <dd>${t}</dd>
          </div>
        `).join(``)}
      </dl>
    </section>
  `,`sheet-paper sheet-about paper-white`);let e=sn(W.querySelector(`.sheet-about`)),t=W.querySelector(`.desk`),n=document.createElement(`div`);n.className=`about-field`,n.setAttribute(`aria-hidden`,`true`),t.prepend(n);let r=()=>{let e=W.getBoundingClientRect();Object.assign(n.style,{left:`${e.left}px`,top:`${e.top}px`,width:`${e.width}px`,height:`${e.height}px`})};r();let i=new ResizeObserver(r);i.observe(W);let a=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,o=Mt(n,{reduceMotion:a,track:W,avoid:e.stack});return{leave(){i.disconnect(),o.stop(),e.stop()}}}function on(){return`
    <section class="sheet binder" aria-label="Experience" data-binder>
      <div class="paper" aria-hidden="true"><div class="paper-face"></div></div>
      <button type="button" class="binder-tab" aria-pressed="false" data-binder-tab>
        <span class="paper" aria-hidden="true"><span class="paper-face"></span></span>
        <span class="binder-tab-label">Experience</span>
      </button>
      <div class="binder-body" data-binder-body>
        <h2 class="cv-title">Where I’ve Worked</h2>
        ${u.map(e=>`
          <section class="cv-section binder-job">
            <div class="cv-item">
              <span class="cv-role">${e.role}</span>
              <span class="cv-dates">${e.years}</span>
              <span class="cv-place">${e.company}</span>
            </div>
            <ul class="binder-points">
              ${e.points.map(e=>`<li>${e}</li>`).join(``)}
            </ul>
          </section>
        `).join(``)}
      </div>
    </section>
  `}function sn(e){let t=document.createElement(`div`);t.className=`about-stack`,t.dataset.front=`about`,e.before(t),t.append(e),t.insertAdjacentHTML(`beforeend`,on());let n=t.querySelector(`[data-binder]`),r=t.querySelector(`[data-binder-tab]`),i=t.querySelector(`[data-binder-body]`);t.insertAdjacentHTML(`afterbegin`,`
    <div class="about-tabs" role="tablist" aria-label="About">
      <button type="button" role="tab" data-about-tab="about">About</button>
      <button type="button" role="tab" data-about-tab="experience">Experience</button>
    </div>
  `);let a=[...t.querySelectorAll(`[data-about-tab]`)],o=()=>{let n=t.dataset.front===`experience`;i.inert=!n;for(let t of e.children)t.inert=n;r.setAttribute(`aria-pressed`,String(n)),a.forEach(e=>e.setAttribute(`aria-selected`,String(e.dataset.aboutTab===t.dataset.front)))},s=()=>{if(t.dataset.front=t.dataset.front===`about`?`experience`:`about`,o(),t.getBoundingClientRect().top<0){let e=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;t.scrollIntoView({block:`start`,behavior:e?`auto`:`smooth`})}},c=r=>{let i=r.target.closest(`[data-about-tab]`);i?i.dataset.aboutTab!==t.dataset.front&&s():(r.target.closest(`[data-binder-tab]`)||r.target.closest(`.sheet-about, .binder`)===(t.dataset.front===`about`?n:e))&&s()};return t.addEventListener(`click`,c),o(),{stack:t,stop(){t.removeEventListener(`click`,c)}}}function cn(){return`
    <svg class="paper-defs" width="0" height="0" aria-hidden="true" focusable="false">
      <filter id="paper-deckle" x="-2%" y="-2%" width="104%" height="104%">
        <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="4" seed="3" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
    <div class="paper" aria-hidden="true">
      <div class="paper-face"></div>
    </div>
  `}function ln(){let e={filter:`All`},[t,n]=location.hash.slice(1).split(`/`),r=t===`work`&&!!n;W.innerHTML=`
    <div class="works-page">
      <h1 class="sr-only">Case studies and projects</h1>

      <div class="works-bar">
        <div class="toggle toggle-dark" role="group" aria-label="Filter" data-filters>
          ${[`All`,`Case Study`,`Project`].map(e=>`<button type="button" data-filter="${e}">${e}</button>`).join(``)}
        </div>
      </div>

      <ul class="works" data-works>
        ${Vt.map(e=>`
          <li class="work" data-work="${e.id}" data-type="${e.type}" style="--tint: ${e.tint}">
            <a class="work-link" href="${e.external?e.href:`#work/${e.id}`}" aria-label="${e.name}, ${e.domain}" ${e.external?`target="_blank" rel="noopener"`:``}>
              <div class="work-media">
                <img ${r?`data-src="${e.poster}"`:`src="${e.poster}"`} alt="" loading="lazy" />
                <video muted loop playsinline preload="none" poster="${e.poster}" aria-hidden="true">
                  <source data-src="${e.clipAv1}" type='video/mp4; codecs="av01.0.04M.08"'>
                  <source data-src="${e.clip}" type="video/mp4">
                </video>
              </div>
              <p class="work-caption"><span>${e.domain}</span><span class="work-tag"><span class="work-tag-mark" aria-hidden="true"></span>${e.type}</span></p>
            </a>
          </li>
        `).join(``)}
      </ul>
    </div>
  `;let i=W.querySelector(`[data-works]`);function a(){i.querySelectorAll(`img[data-src]`).forEach(e=>{e.src=e.dataset.src,e.removeAttribute(`data-src`)})}function o(){W.querySelectorAll(`[data-filter]`).forEach(t=>{t.setAttribute(`aria-pressed`,String(t.dataset.filter===e.filter))}),i.querySelectorAll(`[data-work]`).forEach(t=>{t.hidden=e.filter!==`All`&&t.dataset.type!==e.filter})}W.querySelector(`[data-filters]`).addEventListener(`click`,t=>{let n=t.target.closest(`[data-filter]`);n&&(e.filter=n.dataset.filter,o())});let s=new IntersectionObserver(e=>{e.forEach(({target:e,isIntersecting:t})=>{if(!t||U.classList.contains(`has-detail`)){e.pause();return}let n=[...e.querySelectorAll(`source[data-src]`)];n.length&&(n.forEach(e=>{e.src=e.dataset.src,e.removeAttribute(`data-src`)}),e.load()),e.play().then(()=>e.classList.add(`is-playing`)).catch(()=>{})})},{root:W,rootMargin:`0px`,threshold:.15});i.querySelectorAll(`video`).forEach(e=>s.observe(e)),o();let c=pn({onClose(){a(),i.querySelectorAll(`video`).forEach(e=>{s.unobserve(e),s.observe(e)})}}),l=e=>{e.target.closest(`.work-link[href^="#work/"]`)&&c.preload()};i.addEventListener(`pointerenter`,l,{capture:!0,passive:!0}),i.addEventListener(`focusin`,l);let u=0;return!r&&`requestIdleCallback`in window&&(u=requestIdleCallback(()=>c.preload())),{route:c.route,leave(){u&&cancelIdleCallback?.(u),s.disconnect(),c.destroy()}}}var un=720,dn=420,fn=`cubic-bezier(0.32, 0.72, 0, 1)`;function pn({onClose:e=()=>{}}={}){let r=null,i=null;function s(){return r?Promise.resolve(r):(i??=a(()=>import(`./reader-MkI79EwV.js`).then(e=>(r=e,e)),__vite__mapDeps([0,1,2,3,4])),i)}let c=null,l=null,u=null,d=null,f=null,p=1;function m(){return window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}let h=1120;function g(){if(!c)return;let e=Math.min(h,window.innerWidth-320),t=e>=h,n=t?e:Math.min(window.innerWidth,h);p=1,c.classList.toggle(`is-tight`,!t),c.style.setProperty(`--sheet-width`,`${n}px`),c.style.setProperty(`--study-width`,`${n}px`),c.style.setProperty(`--study-scale`,p)}window.addEventListener(`resize`,g);async function _(i){let a=Vt.find(e=>e.id===i&&!e.external);if(!a){l?b():e(),history.replaceState(null,``,`#work`);return}if(l===i)return;let p=f;l&&b({instant:!0}),f=p?.isConnected?p:document.activeElement instanceof HTMLElement?document.activeElement:null,l=i,c=document.createElement(`div`),c.className=`work-detail`,c.innerHTML=`
      <div class="work-detail-sheet" data-sheet></div>
      <a class="work-detail-close" href="#work">${B(`close`)}<span>Close</span></a>
      <nav class="work-detail-anchor" aria-label="Sections" data-anchor></nav>
    `,document.body.append(c),g(),U.classList.add(`has-detail`),U.inert=!0,c.querySelector(`.work-detail-close`)?.focus({preventScroll:!0}),c.addEventListener(`click`,e=>{e.target===c&&(location.hash=`work`)}),W.getAnimations().forEach(e=>e.cancel()),W.querySelectorAll(`video`).forEach(e=>e.pause());let m=c;if(await s(),c!==m||l!==i)return;if(u=r.renderStudy(i,a.cover??a.poster),!u){b({instant:!0}),history.replaceState(null,``,`#work`);return}let h=[...t,...n].find(e=>e.slug===i);h&&(document.title=o(h).title),c.querySelector(`[data-sheet]`).append(u.root),d=new AbortController,u.start(c,{onTop:()=>c.scrollTo({top:0,behavior:`smooth`})}),y(u.root,c.querySelector(`[data-anchor]`),d.signal),window.addEventListener(`keydown`,e=>{e.key===`Escape`&&(location.hash=`work`)},{signal:d.signal}),requestAnimationFrame(()=>requestAnimationFrame(()=>v(m)))}function v(e){c===e&&(c.classList.add(`is-risen`),!m()&&c.querySelector(`[data-sheet]`).animate([{transform:`translateY(65vh) scale(0.94)`,opacity:0,filter:`blur(6px)`},{transform:`translateY(0) scale(1)`,opacity:1,filter:`blur(0)`}],{duration:un,easing:fn}))}function y(e,t,n){let r=[...e.querySelectorAll(`.story-head, section.chapter`)].map((e,t)=>({node:e,name:t===0?`Overview`:(e.querySelector(`.tag`)?.textContent??``).trim()})).filter(e=>e.name);t.innerHTML=r.map((e,t)=>`
      <button type="button" data-section="${t}"><span class="work-detail-mark" aria-hidden="true"></span><span class="work-detail-label">${e.name}</span></button>
    `).join(``);let i=e=>e.getBoundingClientRect().top-c.getBoundingClientRect().top+c.scrollTop;function a(e){let t=i(r[e].node)-24;c.scrollTo({top:Math.max(0,t),behavior:`smooth`})}t.addEventListener(`click`,e=>{let t=e.target.closest(`[data-section]`);t&&a(Number(t.dataset.section))},{signal:n});let o=Pt({names:r.map(e=>e.name),go:a,signal:n});c.append(o.element);let s=document.createElement(`span`);s.className=`work-detail-marker`,s.setAttribute(`aria-hidden`,`true`),t.append(s);let l=[...t.querySelectorAll(`[data-section]`)],u=null,d=0;function f(e){let t=l[e],n=t.offsetTop+t.offsetHeight/2;d+=u===null?0:(e-u)*90,s.classList.toggle(`is-placed`,u!==null),s.style.transform=`translate(0, ${n}px) translate(0, -50%) rotate(${45+d}deg)`,u=e}let p=0;function m(){if(p=0,!l.length||!c)return;let e=c.scrollTop+c.clientHeight*.35,t=0;r.forEach((n,r)=>{i(n.node)<=e&&(t=r)}),c.scrollTop>=c.scrollHeight-c.clientHeight-2&&(t=r.length-1),l.forEach((e,n)=>e.toggleAttribute(`aria-current`,n===t)),o.update(t),t!==u&&f(t)}c.addEventListener(`scroll`,()=>{p||=requestAnimationFrame(m)},{passive:!0,signal:n}),m()}function b({instant:t=!1}={}){if(!l)return;l=null,d?.abort(),d=null;let n=c,r=u,i=f;if(c=null,u=null,f=null,U.classList.remove(`has-detail`),U.inert=!1,q.id===`work`&&(document.title=`Work · Prasetyo Aji M.`),e(),i?.isConnected&&i!==document.body&&i.focus({preventScroll:!0}),!n)return;let a=()=>{r?.stop(),n.remove()};t||m()||!n.classList.contains(`is-risen`)?(a(),U.classList.add(`no-step`),W.getBoundingClientRect(),U.classList.remove(`no-step`)):(n.classList.add(`is-leaving`),n.querySelector(`[data-sheet]`).animate([{transform:`translateY(0) scale(1)`,opacity:1,filter:`blur(0)`},{transform:`translateY(65vh) scale(0.94)`,opacity:0,filter:`blur(6px)`}],{duration:dn,easing:fn,fill:`forwards`}).finished.then(a,a))}function x(){b({instant:!0}),window.removeEventListener(`resize`,g)}return{route(e){e?_(e):b()},preload:s,close:b,destroy:x}}function mn(){let e=window.matchMedia(`(max-width: 599px)`),t={"Dining Discovery":`Mobile`,"Restaurant Website":`Desktop`,"Sushi Bingo":`Mobile`,"Resort Experiences":`Mobile`,"Mall Events Board":`Tablet`,"Rinci Budgeting":`Desktop`,"Rewards Catalog":`Mobile`,"Mall Membership":`Mobile`,"Play to Win Gashapon":`Mobile`,"Open-air Mall Website":`Desktop`,"Hotel Membership Website":`Desktop`,"Dining Group Website":`Desktop`,"Group Tour Website":`Desktop`,"Film Studio Website":`Desktop`,"Hotel Booking App":`Mobile`,"Restaurant Host Tablet":`Tablet`,"Pharmacy Ordering App":`Mobile`,"Navigation App":`Mobile`,"Shopping App Points":`Mobile`},n=({shot:e},n)=>`
    <figure class="explore-shot"${n?` aria-hidden="true"`:``}>
      <img
        src="${e.large}"
        srcset="${e.small} 512w, ${e.large} 1024w"
        sizes="(max-width: 767px) 100vw, 34vw"
        alt="${n?``:e.title}"
        loading="lazy"
        draggable="false"
      />
      <figcaption>
        <span>${e.title}</span>
        <span class="explore-platform">${t[e.title]??``}</span>
      </figcaption>
    </figure>
  `;W.innerHTML=`
    <div class="explore" data-explore>
      <h1 class="sr-only">Explorations</h1>
      <div class="explore-grid" data-grid></div>
    </div>
  `;let i=W.querySelector(`[data-grid]`),a=[],o=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;function s(){let t=e.matches?2:3,o=Array.from({length:t},(e,n)=>r.map((e,t)=>({shot:e,index:t})).filter(({index:e})=>e%t===n));i.innerHTML=o.map(e=>`
      <div class="explore-column" data-column>
        <div class="explore-set">${e.map(e=>n(e,!1)).join(``)}</div>
        <div class="explore-set explore-copy">${e.map(e=>n(e,!0)).join(``)}</div>
      </div>
    `).join(``),a=[...i.querySelectorAll(`[data-column]`)]}s();let c=0,l=0,u=0,d=performance.now(),f=null,p=1,m=null;function h(){return o||K.matches}function g(e){let t=Math.min(.05,(e-d)/1e3);d=e;let n=l*Math.min(1,t*8);l-=n,p+=(+!m-p)*Math.min(1,t*6),c+=(f?0:18*p*t)+n,a.forEach(e=>{let t=e.firstElementChild.offsetHeight+_(e);if(!t)return;let n=(c%t+t)%t;e.style.transform=`translate3d(0, ${-n}px, 0)`}),u=requestAnimationFrame(g)}function _(e){return parseFloat(getComputedStyle(e).rowGap)||0}function v(){cancelAnimationFrame(u),a.forEach(e=>{e.style.transform=``}),!h()&&(d=performance.now(),u=requestAnimationFrame(g))}function y(e){m=e}i.addEventListener(`pointerover`,e=>{e.pointerType!==`mouse`||f||y(e.target.closest(`.explore-shot`))}),i.addEventListener(`pointerleave`,()=>y(null)),i.addEventListener(`wheel`,e=>{h()||(e.preventDefault(),l+=e.deltaY)},{passive:!1}),i.addEventListener(`pointerdown`,e=>{if(!(h()||f)){f={id:e.pointerId,y:e.clientY,t:e.timeStamp,speed:0},l=0;try{i.setPointerCapture(e.pointerId)}catch{}i.classList.add(`is-dragging`)}}),i.addEventListener(`pointermove`,e=>{if(!f||e.pointerId!==f.id)return;let t=e.clientY-f.y,n=e.timeStamp-f.t;c-=t,n>0&&(f.speed=f.speed*.6+-t/n*1e3*.4),f.y=e.clientY,f.t=e.timeStamp});function b(e){f&&e.pointerId===f.id&&(e.type===`pointerup`&&e.timeStamp-f.t<80&&(l=f.speed/8),f=null,i.classList.remove(`is-dragging`))}function x(){f=null,m=null,c=0,l=0,i.classList.remove(`is-dragging`),s(),v()}return i.addEventListener(`pointerup`,b),i.addEventListener(`pointercancel`,b),K.addEventListener(`change`,v),e.addEventListener(`change`,x),v(),{leave(){cancelAnimationFrame(u),K.removeEventListener(`change`,v),e.removeEventListener(`change`,x)}}}function hn(){return`
    <img class="wax-seal" src="/redo/wax-seal-240.webp" srcset="/redo/wax-seal-240.webp 2x, /redo/wax-seal-360.webp 3x" width="120" height="120" alt="" aria-hidden="true" decoding="async" />
  `}function gn(){W.innerHTML=tn(`contact`,`
    ${cn()}
    ${hn()}
    <h1 class="sheet-title letter-title">
      <span class="letter-title-lead">Ready to
      <span class="select" data-cycle="create|build"><span class="select-text">create</span></span></span>
      something together?
    </h1>

    <form class="mail letter-form" data-mail novalidate aria-label="Send me a message">
      <div class="fields">
        <label class="field"><span>Your name<span class="mail-required" aria-hidden="true"> *</span></span><input name="name" autocomplete="name" required /></label>
        <label class="field"><span>Your email<span class="mail-required" aria-hidden="true"> *</span></span><input name="email" type="email" autocomplete="email" spellcheck="false" required /></label>
      </div>
      <label class="field"><span>Message<span class="mail-required" aria-hidden="true"> *</span></span><textarea name="message" rows="4" required></textarea></label>

      <input type="checkbox" name="botcheck" class="mail-trap" tabindex="-1" autocomplete="off" aria-hidden="true" />
      <div class="mail-actions">
        <p class="mail-status" role="status" data-mail-status></p>
        <button type="submit" class="button" data-mail-send>
          <span data-mail-send-label>Send message</span>${B(`right`)}
        </button>
      </div>
    </form>
  `,`sheet-letter sheet-paper`);let e=W.querySelector(`.desk`),t=[[`desk`,`3D Desk`,`/`,!1,`var(--text)`],[`linkedin`,...V[0],!0,`#0a66c2`],[`behance`,...V[2],!0,`#1769ff`],[`dribbble`,...V[3],!0,`#ea4c89`],[`instagram`,...V[1],!0,`#e1306c`]];e.insertAdjacentHTML(`beforeend`,`
    <nav class="letter-links" aria-label="Elsewhere" data-letter-links>
      ${t.map(([e,t,n,r,i])=>`
        <a class="ascii-link${e===`desk`?` letter-desk-link`:``}" ${e===`desk`?`data-portfolio-switch aria-haspopup="dialog"`:``} href="${n}" ${r?`target="_blank" rel="noopener"`:``} aria-label="${t}" style="--brand: ${i}">
          ${B(e).replace(`width="14" height="14"`,`width="24" height="24"`)}
        </a>
      `).join(``)}
    </nav>
  `);let n=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,r=Lt(W.querySelector(`[data-cycle]`),{reduceMotion:n});he(W.querySelector(`[data-mail]`));let i=Mt(e,{reduceMotion:n,quiet:e.querySelector(`[data-letter-links]`),avoid:e.querySelector(`.sheet-letter`)});return{leave(){r.stop(),i.stop()}}}var _n={home:nn,about:an,work:ln,explorations:mn,contact:gn};function vn(){let[e,t]=location.hash.slice(1).split(`/`),n=_n[e]?e:`home`;if(n===q.id){q.route?.(t);return}if(xn)return;let r=q.id===null,i=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;r||i?yn(n):(xn=!0,W.getAnimations().forEach(e=>e.cancel()),W.animate([{filter:`blur(0)`,transform:`scale(1)`},{filter:`blur(12px)`,transform:`scale(1.012)`}],{duration:bn,easing:`cubic-bezier(0.5, 0, 0.75, 0)`,fill:`forwards`}),setTimeout(()=>{xn=!1;let e=location.hash.slice(1).split(`/`)[0],t=_n[e]?e:`home`;try{t!==q.id&&yn(t)}finally{Cn()}},bn))}function yn(e){q.leave(),document.querySelectorAll(`.work-detail`).forEach(e=>e.remove()),U.classList.remove(`has-detail`),U.inert=!1,W.scrollTop=0,window.scrollTo(0,0),q={id:e,focus:()=>{},leave:()=>{}},q={...q,..._n[e]()},U.dataset.page=e,document.title=`${H.find(t=>t.id===e).name} · Prasetyo Aji M.`,Kt();let t=location.hash.slice(1).split(`/`)[1];t&&location.hash.slice(1).split(`/`)[0]===e&&q.route?.(t)}var bn=180,xn=!1,Sn=460;function Cn(){window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||(W.getAnimations().forEach(e=>e.cancel()),W.animate([{filter:`blur(12px)`,transform:`scale(1.012)`,easing:`cubic-bezier(0.3, 0, 0.2, 1)`},{filter:`blur(0)`,transform:`scale(0.998)`,offset:.45,easing:`ease-in-out`},{filter:`blur(3px)`,transform:`scale(1.003)`,offset:.7,easing:`ease-out`},{filter:`blur(0)`,transform:`scale(1)`}],{duration:Sn}),Tn())}var wn=0;function Tn(){clearTimeout(wn),wn=setTimeout(()=>{document.querySelector(`.work-detail`)||U.classList.remove(`has-detail`),!U.classList.contains(`has-detail`)&&W.getAnimations().forEach(e=>{(e.playState===`finished`||e.playState===`paused`)&&e.cancel()})},1060)}window.addEventListener(`hashchange`,vn),K.addEventListener(`change`,()=>{q.id&&!xn&&yn(q.id)});var En=location.pathname.match(/^\/work\/([^/]+)\/?$/)?.[1];En&&history.replaceState(null,``,`/lite.html${location.search}${location.hash||`#work/${En}`}`),vn();
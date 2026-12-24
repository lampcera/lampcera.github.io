// ===== STAGE: camera cuts, film look and effects, shot like an anime episode =====
const STAGE = (() => {
  const V = (x, y, z) => new THREE.Vector3(x, y, z), rnd = (a, b) => a + Math.random() * (b - a), clamp = THREE.MathUtils.clamp;
  let R, cam, scene, chars, env, W = 1, H = 1, time = 0, key, amb, rtA, rtB, b1, b2, quad, qcam, qscene, matBlur, matMix, matOut, back, petals, kit = null, dof = 0, dofT = 0, stepAcc = 0, shotT = 0, shot = null, prevShot = '', shake = 0, flash = 0, look = '', backdrop = '', backA = 0, ready = false, mode = 'talk', punch = 0;
  let noHero = false; const actors = new Map(), loading = new Map(), cast = []; let hero = null, speaker = null, loader, vrma = null, onHero = false;
  const POST_VS = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';

  function init(el) {
    R = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', stencil: false }); R.autoClear = false; R.toneMapping = THREE.NoToneMapping; el.appendChild(R.domElement); R.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
    scene = new THREE.Scene(); chars = new THREE.Scene(); cam = new THREE.PerspectiveCamera(30, 1, .05, 160);
    key = new THREE.DirectionalLight('#fff', 2.6); amb = new THREE.AmbientLight('#fff', .4); chars.add(key, key.target, amb);
    const o = { type: THREE.HalfFloatType, samples: LOWGFX && devicePixelRatio >= 2 ? 2 : 4 }; rtA = new THREE.WebGLRenderTarget(4, 4, o); rtB = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false }); b1 = rtB.clone(); b2 = rtB.clone();
    qcam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); qscene = new THREE.Scene(); quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false; qscene.add(quad);
    const sm = (fs, u) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: POST_VS, fragmentShader: 'varying vec2 u;' + fs, depthTest: false, depthWrite: false });
    matBlur = sm('uniform sampler2D t;uniform vec2 d;void main(){vec4 c=texture2D(t,u)*.2;c+=(texture2D(t,u+d*1.4)+texture2D(t,u-d*1.4))*.2;c+=(texture2D(t,u+d*3.3)+texture2D(t,u-d*3.3))*.13;c+=(texture2D(t,u+d*5.4)+texture2D(t,u-d*5.4))*.07;gl_FragColor=c;}', { t: { value: null }, d: { value: new THREE.Vector2() } });
    matMix = sm('uniform sampler2D a,b;uniform float k;void main(){gl_FragColor=mix(texture2D(a,u),texture2D(b,u),k);}', { a: { value: null }, b: { value: null }, k: { value: 0 } });
    matOut = sm(`uniform sampler2D a,b;uniform vec2 px;uniform float hz,ct,st,expo,bloom,flash,time,asp,dark,white;uniform vec3 tint,lift;
      vec3 toS(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(0.)),vec3(.41666))-.055,step(.0031308,c));}
      void main(){vec2 p=u-.5;vec3 c=texture2D(a,u).rgb;vec3 nb=(texture2D(a,u+vec2(px.x,0.)).rgb+texture2D(a,u-vec2(px.x,0.)).rgb+texture2D(a,u+vec2(0.,px.y)).rgb+texture2D(a,u-vec2(0.,px.y)).rgb)*.25;c=max(c+clamp((c-nb)*.55,-.12,.12),0.)*expo;vec3 g=texture2D(b,u).rgb*expo;vec3 hi=max(g-.72,0.)*1.35;c+=hi*bloom;c=mix(c,.70+(c-.70)/(1.+(c-.70)*1.5),step(.70,c));vec3 s=1.-(1.-clamp(c,0.,1.))*(1.-clamp(g,0.,1.)*.55);c=min(mix(c,s,hz),1.);
      c=mix(c,c*c*(3.-2.*c),ct);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,st);c=c*tint+lift*(1.-l);
      float v=dot(p*vec2(min(asp,1.)*.9+.25,.85),p*vec2(min(asp,1.)*.9+.25,.85));c*=1.-v*.46;c*=1.-dark;c=mix(c,vec3(1.),clamp(white,0.,1.));
      float n=fract(sin(dot(gl_FragCoord.xy+floor(time*12.),vec2(12.9898,78.233)))*43758.5453);vec3 o=toS(clamp(c,0.,1.));o+=(n-.5)*.009;gl_FragColor=vec4(o,1.);}`, { a: { value: null }, b: { value: null }, px: { value: new THREE.Vector2(.001, .001) }, hz: { value: .15 }, ct: { value: .24 }, st: { value: 1.10 }, expo: { value: 1.3 }, bloom: { value: .4 }, flash: { value: 0 }, time: { value: 0 }, asp: { value: 1 }, dark: { value: 0 }, white: { value: 0 }, tint: { value: V(1, 1, 1) }, lift: { value: V(0, 0, 0) } });
    // painted emotion backdrops: speed lines, soft love light, gloom
    back = sm(`uniform float t,a,asp;uniform int m;uniform vec2 c;float h(float n){return fract(sin(n)*43758.5453);}float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      void main(){vec2 p=(u-c)*vec2(asp,1.);float r=length(p)/mix(.60,1.,clamp(asp,0.,1.)),g=atan(p.y,p.x);vec3 o;float al=a;float f=floor(t*12.);
      if(m==1){float k=floor(g*46.),q=h(k+f*7.),e=smoothstep(.20+q*.30,.25+q*.33,r)*step(.30,q);o=mix(vec3(.98,.99,1.),vec3(.16,.22,.5),e*.92);o=mix(o,vec3(.75,.9,1.),smoothstep(.1,.9,r)*.35);}
      else if(m==2){float k=floor(g*40.),q=h(k+f*5.),e=smoothstep(.20+q*.28,.27+q*.34,r)*step(.26,q);o=mix(mix(vec3(1.,.55,.2),vec3(.85,.08,.12),smoothstep(0.,.9,r)),vec3(.16,.0,.05),e*.85);}
      else if(m==3){o=mix(vec3(1.,.93,.95),vec3(1.,.62,.76),smoothstep(0.,1.05,r+u.y*.15));for(int i=0;i<16;i++){float n=float(i);vec2 q=vec2(h(n*3.1),fract(h(n*7.7)+t*(.02+h(n)*.05)));float d=length((u-q)*vec2(asp,1.)),R=.03+h(n*5.)*.09;o+=vec3(1.,.9,.95)*(smoothstep(R,R*.86,d)*.17+smoothstep(R*1.05,R,d)*smoothstep(R*.86,R,d)*.25);}}
      else {float y=u.y;float s=h(floor(u.x*90.));o=mix(vec3(.10,.10,.26),vec3(.36,.40,.62),smoothstep(1.,.0,y));o=mix(o,vec3(.04,.04,.14),step(.55,s)*smoothstep(.35+s*.35,1.,y)*.8);}
      gl_FragColor=vec4(o*o,al);}`, { t: { value: 0 }, a: { value: 0 }, asp: { value: 1 }, m: { value: 1 }, c: { value: new THREE.Vector2(.5, .6) } }); back.transparent = true;
    makePetals(); loader = new GLTFLoader(); loader.register(p => { p.textureLoader = new THREE.TextureLoader(p.options.manager); return { name: 'plain-images' }; }); loader.register(p => new VRMLoaderPlugin(p)); loader.register(p => new VRMAnimationLoaderPlugin(p)); resize(); addEventListener('resize', resize); ready = true;
  }
  let qual = 1, slow = 0;
  function gauge(ms) { slow = slow * .95 + ms * .05; if (slow > 34 && qual > .55) { qual *= .82; slow = 18; resize(); } }
  function resize() { const el = R.domElement.parentElement; W = el.clientWidth || innerWidth; H = el.clientHeight || innerHeight; const dpr = Math.min(Math.max(devicePixelRatio || 1, 1.5), 3), k = Math.min(1, Math.sqrt((LOWGFX ? 2.5e6 : 4.2e6) / (W * H * dpr * dpr))) * qual; R.setPixelRatio(dpr * k); R.setSize(W, H, false); const w = Math.round(W * dpr * k), h = Math.round(H * dpr * k); rtA.setSize(w, h); rtB.setSize(w, h); matOut.uniforms.px.value.set(1 / w, 1 / h); b1.setSize(w >> 2, h >> 2); b2.setSize(w >> 2, h >> 2); cam.aspect = W / H; if (shot) aim(true); }

  // ---------- particles ----------
  function makePetals() {
    const N = 90, g = new THREE.InstancedBufferGeometry(), sh = new THREE.PlaneGeometry(.085, .06); g.index = sh.index; g.attributes.position = sh.attributes.position; g.attributes.uv = sh.attributes.uv; const s = new Float32Array(N * 4); for (let i = 0; i < N * 4; i++) s[i] = Math.random(); g.setAttribute('s', new THREE.InstancedBufferAttribute(s, 4)); g.instanceCount = N;
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { t: { value: 0 }, c: { value: new THREE.Color('#ffc4d8') }, snow: { value: 0 }, o: { value: V(0, 0, 0) } }, vertexShader: 'attribute vec4 s;uniform float t,snow;uniform vec3 o;varying vec2 u;varying float v;void main(){u=uv;float sp=mix(.35,.5,snow)+s.w*.35;float y=mod(s.y*5.-t*sp,5.);vec3 p=vec3((s.x-.5)*11.+sin(t*(.5+s.z)+s.w*6.3)*.7+(5.-y)*.5*(1.-snow),y,(s.z-.5)*12.);float a=t*(1.+s.x*2.)+s.y*6.3,b=t*(1.4+s.w)+s.x*6.3;vec3 q=position*(.7+s.w*.8);if(snow<.5){q.yz=mat2(cos(a),-sin(a),sin(a),cos(a))*q.yz;q.xy=mat2(cos(b),-sin(b),sin(b),cos(b))*q.xy;vec4 m=modelViewMatrix*vec4(p+q,1.);gl_Position=projectionMatrix*m;}else{vec4 m=modelViewMatrix*vec4(p,1.);m.xy+=q.xy*vec2(.62,.9);gl_Position=projectionMatrix*m;}v=smoothstep(0.,.5,y)*smoothstep(5.,4.4,y);}', fragmentShader: 'uniform vec3 c;uniform float snow;varying vec2 u;varying float v;void main(){vec2 p=u*2.-1.;float d=snow>.5?length(p):length(vec2(p.x*(.85+.3*p.y*p.y),p.y*1.05+abs(p.x)*.35));if(d>1.)discard;gl_FragColor=vec4(c,(snow>.5?(1.-d)*1.4:.95)*v);}' });
    petals = new THREE.Mesh(g, m); petals.frustumCulled = false; petals.visible = false; scene.add(petals);
  }
  const FX = []; const add = (o, life, fn, sc = scene) => { sc.add(o); FX.push({ o, t: 0, life, fn, sc }); };
  function burst(p, c, n = 90, r = 2.6) { const pos = new Float32Array(n * 3), vel = []; for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, b = Math.acos(Math.random() * 2 - 1), s = r * (.75 + Math.random() * .3); vel.push([Math.sin(b) * Math.cos(a) * s, Math.cos(b) * s, Math.sin(b) * Math.sin(a) * s]); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const m = new THREE.Points(g, new THREE.PointsMaterial({ color: c, size: .22, map: dot(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); m.position.copy(p); m.frustumCulled = false; const trail = m.clone(); trail.material = m.material.clone(); trail.material.size = .13; const g2 = g.clone(); trail.geometry = g2; m.add(trail); trail.position.set(0, 0, 0); add(m, 2.4, (f, k) => { const e = 1 - Math.pow(1 - Math.min(1, k * 1.5), 3), e2 = 1 - Math.pow(1 - Math.min(1, Math.max(0, k * 1.5 - .09)), 3); for (let i = 0; i < n; i++) { const q = vel[i]; pos.set([q[0] * e, q[1] * e - k * k * 1.1, q[2] * e], i * 3); g2.attributes.position.array.set([q[0] * e2, q[1] * e2 - k * k * 1.0, q[2] * e2], i * 3); } g.attributes.position.needsUpdate = g2.attributes.position.needsUpdate = true; m.material.opacity = trail.material.opacity = Math.min(1, (1 - k) * 2.2) * (k > .55 ? .55 + .45 * Math.random() : 1); }); }
  let _dot; const dot = () => _dot ||= ENV.canvas(64, 64, x => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, '#fff'); g.addColorStop(.3, 'rgba(255,255,255,.8)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); });
  let fwT = 0; function firework(big) { const c = ['#ff5a94', '#ffd23f', '#5fd8ff', '#a8ff7a', '#ff9a4a', '#c79aff', '#fff'][Math.random() * 7 | 0], x = rnd(-9, 9), y = rnd(6, 11), z = rnd(-26, -20); burst(V(big ? 0 : x, big ? 8 : y, big ? -19 : z), c, big ? 170 : 90, big ? 6 : rnd(2.4, 4)); if (Math.random() < .4) burst(V(x + .1, y, z), '#fff6c4', 40, 1.5); }
  function steam(p) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot(), color: '#fff', transparent: true, opacity: 0, depthWrite: false })); m.position.copy(p); const s = rnd(.5, 1.3), dx = rnd(-.2, .2); add(m, 3, (f, k) => { m.position.y = p.y + k * 1.7; m.position.x = p.x + dx * k * 2; m.scale.setScalar(s * (.6 + k * 1.8)); m.material.opacity = Math.sin(k * Math.PI) * .2; }); }
  function breath(a) { const p = a.headPos(V(0, 0, 0), .02), m = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot(), color: '#eaf4ff', transparent: true, opacity: 0, depthWrite: false })), f = V(0, 0, 1).applyQuaternion(a.root.quaternion); p.addScaledVector(f, .12).add(V(0, -.035, 0)); const sd = V(f.z, 0, -f.x).multiplyScalar(rnd(0, 1) < .5 ? -1 : 1); add(m, 1.3, (q, k) => { m.position.copy(p).addScaledVector(f, k * .06).addScaledVector(sd, .02 + k * .16).add(V(0, k * .03, 0)); m.scale.setScalar(.03 + k * .11); m.material.opacity = Math.sin(Math.min(1, k * 1.2) * Math.PI) * .30; }, chars); }

  // ---------- loading ----------
  let prog = null; const setProg = f => prog = f;
  async function grab(url) { const r = await fetch(url); if (!r.ok) throw new Error(url + ' ' + r.status); const len = SIZES[url] || +r.headers.get('content-length') || 0; if (!r.body || !prog) return r.arrayBuffer(); const rd = r.body.getReader(), out = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; out.push(value); n += value.length; prog(value.length); } const a = new Uint8Array(n); n = 0; out.forEach(c => { a.set(c, n); n += c.length; }); return a.buffer; }
  async function vrm(name) { const g = await loader.parseAsync(await grab('models/' + name + '.glb'), ''); const v = g.userData.vrm; VRMUtils.rotateVRM0(v); VRMUtils.combineSkeletons(g.scene); return v; }
  function load(id, yk = '') { // yk: '' everyday clothes, 'yukata' festival clothes
    const file = sx(id), outfit = yk === 'yukata' && LOVES.includes(id) ? 'yk_' + file : LK(id).body || null, k = keyOf(id, yk);
    if (actors.has(k)) { const a = actors.get(k); actors.delete(k); actors.set(k, a); return Promise.resolve(a); } if (loading.has(k)) return loading.get(k);
    const p = (async () => { for (let t = 0; ; t++) try { const [v, b] = await Promise.all([vrm(file), outfit ? vrm(outfit) : null]); const a = new Actor(id, v, b); a.key = k; a.root.visible = false; chars.add(a.root); actors.set(k, a); loading.delete(k); trim(); return a; } catch (e) { if (t >= 2) { loading.delete(k); throw e; } await new Promise(r => setTimeout(r, 700)); } })(); loading.set(k, p); return p;
  }
  let wanted = new Set(); // never drop someone the next scene is waiting for
  function trim() { const max = LOWGFX ? 6 : 9; for (const [k, a] of actors) { if (actors.size <= max) break; if (k === 'hero' || wanted.has(k) || cast.includes(a) || a.keep) continue; actors.delete(k); chars.remove(a.root); a.rigs.forEach(v => VRMUtils.deepDispose(v.scene)); } }

  // ---------- who stands where ----------
  function setEnv(id) { if (kit && kit.id === id) return; if (kit) scene.remove(kit.root); kit = ENV.get(id); scene.add(kit.root); const P = kit.P; key.color.set(P.key[0]); key.intensity = P.key[1] * 1.12; amb.color.set(P.amb[0]); amb.intensity = P.amb[1]; matOut.uniforms.bloom.value = P.bloom; matOut.uniforms.hz.value = P.night ? .24 : .10; matOut.uniforms.ct.value = P.night ? .18 : .42; matOut.uniforms.st.value = P.night ? 1.04 : 1.12; matOut.uniforms.expo.value = P.expo || (P.night ? 1.3 : 1.12); matOut.uniforms.tint.value.set(...P.tint); matOut.uniforms.lift.value.set(...(P.lift || [0, 0, 0])); petals.visible = !!(kit.petals || kit.snow); petals.material.uniforms.snow.value = kit.snow ? 1 : 0; petals.material.uniforms.c.value.set(kit.snow ? '#ffffff' : kit.petals || '#fff'); petals.geometry.instanceCount = kit.petalN || 90; FX.splice(0).forEach(f => f.sc.remove(f.o)); shot = null; }
  const setSnow = on => { if (on) { petals.visible = true; petals.material.uniforms.snow.value = 1; petals.material.uniforms.c.value.set('#fff'); petals.geometry.instanceCount = 90; } };
  const SPOT = { 1: [[0, 0, 0]], 2: [[-.42, 0, .24], [.42, 0, -.24]], 3: [[-.72, .02, .3], [0, -.18, 0], [.72, .02, -.3]] };
  let castTok = 0; function keyOf(id, lk) { return (id === 'hero' ? id : sx(id)) + (lk === 'yukata' && LOVES.includes(id) ? '+yk' : ''); }
  // swap lives: the old hero leaves, the new one is fetched
  function setSex(v) { if (SEX === v && actors.has('hero')) return Promise.resolve(); const h = actors.get('hero'); SEX = v; castTok++; cast.forEach(a => a.root.visible = false); cast.length = 0; speaker = null; shot = null; if (h) { actors.delete('hero'); chars.remove(h.root); h.rigs.forEach(q => VRMUtils.deepDispose(q.scene)); hero = null; } loading.delete('hero'); return load('hero'); }
  const has = (ids, lk = '') => actors.has('hero') && ids.every(i => actors.has(keyOf(i, lk)));
  const need = (ids, lk = '') => (wanted = new Set(ids.map(i => keyOf(i, lk))), Promise.all([load('hero'), ...ids.map(i => load(i, lk))]));
  async function setCast(ids, lk = look) { const tok = ++castTok; await need(ids, lk); if (tok !== castTok) return false; return place(ids, lk); }
  function place(ids, lk = look) {
    castTok++; look = lk; hero = actors.get('hero'); if (lk !== 'winter') actors.forEach(a => { if (a.rad) { a.rad = false; a.root.getObjectByName('radish').visible = false; } }); const now = ids.map(i => actors.get(keyOf(i, lk))).filter(Boolean);
    [...actors.values()].forEach(a => { if (a !== hero && !now.includes(a) && !a.keep) { a.root.visible = false; } }); cast.length = 0;
    now.forEach((a, i) => { const n = Math.min(3, now.length), s = SPOT[n][Math.min(i, 2)], big = now.some(q => q.id === 'daigo') ? 1.35 : 1; const fresh = !a.root.visible; a.root.position.set(s[0] * big, 0, s[1]); a.home = a.root.position.clone(); a.root.rotation.y = s[2]; a.root.visible = true; if (SCARF[sx(a.id)]) a.wear('scarf', lk === 'winter', SCARF[sx(a.id)]); if (fresh) { a.act('idle'); a.expr = 'neutral'; a.enter = .001; a.side = s[0] < 0 ? -1 : s[0] > 0 ? 1 : 0; a.settle(); } cast.push(a); });
    hero.root.visible = true; hero.root.position.set(.12, 0, cast.length ? 1.55 : .2); hero.root.rotation.y = Math.PI; if (!cast.length) hero.root.rotation.y = .3; hero.eyesShut = false; now.forEach(a => a.eyesShut = false); hero.home = hero.root.position.clone(); hero.enter = 0; hero.school(lk === 'school'); hero.settle(); speaker = null; shot = null; return true;
  }

  // ---------- the director ----------
  const ND = V(0, 0, 0), tmp = V(0, 0, 0);
  // needed distance so a height h and width w fit the frame above the text box
  const fit = (h, w, fov) => { const t = Math.tan(fov * Math.PI / 360); return Math.max(h / 2 / t, w / 2 / t / (W / H)); };
  function setShot(name, a, o = {}) {
    if (!kit) return; if (name === 'side' && a && a.id === 'genzo') name = 'mid'; const tall = W < H, n = cast.length; if (noHero && (name === 'hero' || name === 'ots' || name === 'meet')) { name = 'two'; a = cast[0]; } if (name === 'meet' && tall) name = 'ots'; if (!cast.length && ['two', 'ots', 'mid', 'side', 'close'].includes(name)) name = 'solo'; const f = V(0, 0, 1), s = V(1, 0, 0), side = o.side ?? (Math.random() < .5 ? -1 : 1); a = a || cast[0] || hero; f.applyQuaternion(a.root.quaternion); s.applyQuaternion(a.root.quaternion); const hd = a.headPos(V(0, 0, 0), .05), kid = a.id === 'riku' || a.id === 'kota';
    if (name === 'crane' && ['bridge', 'station', 'illum'].includes(kit.id)) name = 'solo'; // a wall or roof is in the way up there
    if (a.rad && !['solo', 'crane', 'high'].includes(name)) name = 'rad';
    const S = { name, t: 0, len: o.len || 7, fov: 30, from: V(0, 0, 0), look: V(0, 0, 0), push: 0, pan: 0, dof: 0, roll: 0, back: o.back || '' }; const dn = tall ? .16 : .06; // room for the text box
    const big = a.id === 'daigo' ? 1.25 : 1;
    if (name === 'close') { S.fov = 24; const d = fit(.60 * big, .35 * big, 24); S.from.copy(hd).addScaledVector(f, d).addScaledVector(s, side * d * .22).add(V(0, .02, 0)); S.look.copy(hd).add(V(0, -dn * .75, 0)); S.push = .05; S.dof = 1; }
    else if (name === 'xclose') { S.fov = 20; const d = fit(.40 * big, .245 * big, 20); S.from.copy(hd).addScaledVector(f, d).addScaledVector(s, side * d * .10); S.look.copy(hd).add(V(0, -dn * .42, 0)); S.push = .09; S.dof = 1; }
    else if (name === 'rad') { const d = fit(2.5, 1.35, 30); S.from.copy(hd).addScaledVector(f, d).addScaledVector(s, side * d * .22); S.from.y = 1.1; S.look.set(hd.x, tall ? .78 : .92, hd.z); S.push = .06; S.a = a; }
    else if (name === 'mid') { S.fov = 28; const d = fit(1.05 * big, .56 * big, 28); S.from.copy(hd).addScaledVector(f, d).addScaledVector(s, side * d * .26).add(V(0, -.05, 0)); S.look.copy(hd).add(V(0, -.24 - dn, 0)); S.push = .05; S.pan = side * .05; S.dof = .55; }
    else if (name === 'low') { S.fov = 34; const d = fit(1.1 * big, .62 * big, 34); S.from.copy(hd).addScaledVector(f, d).addScaledVector(s, side * d * .3); S.from.y = Math.max(.35, hd.y - .75); S.look.copy(hd).add(V(0, -.16 - dn, 0)); S.push = .08; S.roll = side * .05; S.dof = .4; }
    else if (name === 'side') { S.fov = 26; const d = fit(.85 * big, .44 * big, 26); S.from.copy(hd).addScaledVector(s, side * d * .85).addScaledVector(f, d * .5); S.look.copy(hd).add(V(0, -.10 - dn, 0)).addScaledVector(f, .05); S.pan = side * -.07; S.dof = .8; }
    else if (name === 'ots') { S.fov = 30; const h = hero.headPos(V(0, 0, 0), .02), d = V(0, 0, 0).subVectors(h, hd).setY(0).normalize(), sd = V(d.z, 0, -d.x); S.from.copy(h).addScaledVector(d, tall ? .95 : .62).addScaledVector(sd, side * (SEX === 'f' ? tall ? .60 : .62 : tall ? .30 : .36)).add(V(0, SEX === 'f' ? .13 : .06, 0)); S.look.copy(hd).add(V(0, -.12 - dn, 0)).addScaledVector(sd, side * .06); S.push = .06; S.dof = .3; }
    else if (name === 'two') { S.fov = 30; const c = V(0, 0, 0); cast.forEach(q => c.add(q.headPos(tmp, .05))); c.multiplyScalar(1 / Math.max(1, n)); const wd = (n === 3 ? 2.0 : n === 2 ? 1.36 : .9) * (cast.some(q => q.id === 'daigo') ? 1.4 : 1), d = fit(1.25, wd, 30); S.from.set(side * d * .14, c.y - .02, d); S.look.set(0, c.y - (tall ? .34 : .28), 0); S.push = .05; S.pan = side * .08; S.dof = .2; }
    else if (name === 'meet') { S.fov = 30; const d = fit(1.5, 2.3, 30) * (tall ? .82 : 1); S.from.set(side * d, 1.32, .85); S.look.set(0, tall ? .95 : 1.08, .75); S.push = .05; S.pan = .12; } // both of you from the side
    else if (name === 'hero') { S.fov = 25; const h = hero.headPos(V(0, 0, 0), .05), g = V(0, 0, 1).applyQuaternion(hero.root.quaternion), q = V(g.z, 0, -g.x), d = fit(.74, .40, 25); S.from.copy(h).addScaledVector(g, d).addScaledVector(q, side * d * .26); S.look.copy(h).add(V(0, -.10 - dn * .8, 0)); S.push = .05; S.dof = 1; S.a = hero; }
    else if (name === 'solo') { S.fov = 34; const d = tall ? 4.4 : 3.6; S.from.set(side * 1.3, 1.45, d); S.look.set(side * -.25, tall ? 1.05 : 1.2, -.6); S.push = .06; S.pan = side * .1; }
    else if (name === 'crane') { S.fov = 42; S.from.set(side * 1.1, 3.0, tall ? 7.2 : 6.2); S.look.set(0, 1.45, -5); S.push = .05; S.rise = -.8; }
    else if (name === 'high') { S.fov = 36; S.from.set(side * 1.0, 2.75, 3.6); S.look.set(0, 1.0, 0); S.push = .04; S.dof = 0; }
    if (kit.id && !['street', 'streetn', 'yatai', 'festival', 'title', 'gate', 'campus', 'bridge', 'station', 'shrine', 'river', 'crossing', 'konbini', 'batting', 'illum'].includes(kit.id)) { const m = kit.id === 'hall' || kit.id === 'concert' ? 6.6 : 2.95; S.from.x = clamp(S.from.x, -m, m); S.from.z = clamp(S.from.z, -m, m + .2); S.from.y = Math.min(S.from.y, 2.55); } else S.from.x = clamp(S.from.x, -3.1, 3.1);
    if (S.back && !(name === 'close' || name === 'xclose' || name === 'mid' || name === 'low' || name === 'hero')) S.back = '';
    if (S.back === '' || 1) { shot = S; frameHeads(name === 'two' || name === 'high' ? cast : name === 'hero' ? [hero] : ['close', 'xclose', 'mid', 'low', 'side', 'ots', 'meet'].includes(name) ? [a] : [], name === 'xclose' ? .99 : .78); }
    S.who = ['two', 'high', 'solo', 'crane', 'meet'].includes(name) ? null : name === 'hero' ? hero : a; if (name === 'ots' || name === 'meet') hero.act('idle');
    shot = S; prevShot = name; dofT = S.dof; if (o.cut !== false) dof = dofT; setBack(S.back); aim(true); ink(name === 'xclose' ? .0016 : name === 'close' || name === 'hero' ? .0019 : .0026);
  }
  // tilt so nobody's head is cut off by the top bar, and every face clears the text at the bottom
  function frameHeads(who, top, floor = -.35) {
    if (!shot || !who.length) return; for (let i = 0; i < 3; i++) { aim(); cam.updateMatrixWorld(); let hi = -9, lo = 9; who.forEach(a => { const k = a.root.scale.y; hi = Math.max(hi, a.headPos(V(0, 0, 0), .20 * k).project(cam).y); lo = Math.min(lo, a.headPos(V(0, 0, 0), .0).project(cam).y); }); const L = V(0, 0, 0).subVectors(shot.look, shot.from).length(), h = Math.tan(shot.fov * Math.PI / 360) * L; if (hi > top) shot.look.y += (hi - top) * h; else if (lo < floor) shot.look.y -= Math.min(floor - lo, top - hi) * h; else break; }
  }
  function kiss(id, real = true) { const a = cast.find(c => c.id === id) || cast[0]; if (!a || !hero) return; cast.forEach(c => { if (c !== a) c.root.visible = false; }); const gap = real ? .30 : .52; a.root.position.set(0, 0, 0); a.home = a.root.position.clone(); a.root.rotation.y = 0; a.enter = 0; hero.root.position.set(0, 0, gap); hero.home = hero.root.position.clone(); hero.root.rotation.y = Math.PI; noHero = false; hero.hide = false; a.feel(real ? 'closed' : 'blush'); hero.feel(real ? 'closed' : 'blush'); a.act(real ? 'shy' : 'shy'); hero.act(real ? 'hug' : 'idle'); a.eyesShut = hero.eyesShut = real; if (SEX === 'f') hero.root.position.y = hero.home.y = clamp(a.headPos(V(0, 0, 0), .06).y - hero.headPos(V(0, 0, 0), .06).y - .075, 0, .34); hero.root.updateMatrixWorld(true); const h = hero.headPos(V(0, 0, 0), .06), g = a.headPos(V(0, 0, 0), .06); a.look.copy(h).add(V(0, .05, 0)); hero.look.copy(g); a.tiptoe = SEX === 'f' ? 0 : 1; const c = h.clone().add(g).multiplyScalar(.5), d = fit(.72, real ? .60 : .84, 24); setBack('love'); shot = { name: 'kiss', t: 0, len: 9, fov: 24, from: V(-d, c.y + .02, c.z + .02), look: V(0, c.y - (W < H ? .12 : .06), c.z), push: .12, pan: .04, dof: 0, roll: .03 }; prevShot = 'kiss'; ink(.0018); hold = 2.4; aim(); }
  let hold = 0;
  const ink = w => { INK.uniforms.w.value = w; };
  function setBack(b) { backdrop = b; back.uniforms.m.value = { shock: 1, angry: 2, love: 3, gloom: 4 }[b] || 1; backA = b ? 1 : 0; }
  function aim() { if (!shot) return; const S = shot, k = clamp(S.t / S.len, 0, 1.4), d = V(0, 0, 0).subVectors(S.look, S.from), L = d.length(); d.normalize(); const r = V(0, 0, 0).crossVectors(d, V(0, 1, 0)).normalize(); cam.fov = S.fov * (1 - punch * .10); cam.updateProjectionMatrix(); cam.position.copy(S.from).addScaledVector(d, L * S.push * k).addScaledVector(r, S.pan * k * L * .4); if (S.rise) cam.position.y += S.rise * k; const j = shake; cam.position.x += Math.sin(time * 71) * j * .05; cam.position.y += Math.sin(time * 87) * j * .05; cam.up.set(Math.sin(S.roll), Math.cos(S.roll), 0); cam.lookAt(S.look.x + Math.sin(time * .5) * .004, S.look.y + Math.sin(time * .7) * .004, S.look.z); }

  const KID = id => id === 'riku' || id === 'kota'; let lineN = 0, lastWho = null;
  function speak(who, expr, text, dur) { // choose a shot the way a storyboard would
    lineN++; const n = cast.length; let a = null; if (who === 'you') a = hero; else if (who) a = cast.find(c => c.id === who);
    const loud = /[!！]/.test(text) && (/\b[A-Z]{4,}\b/.test(text) || expr === 'shock' || expr === 'angry'), newWho = who !== lastWho; lastWho = who;
    cast.forEach(c => { c.look.copy((a && a !== c ? a : hero).headPos(tmp, .06)); if (c !== a) c.talkT = 0; }); if (hero) { hero.talkT = 0; hero.look.copy((a && a !== hero ? a : cast[0] || hero).headPos(tmp, .06)); if (!cast.length) hero.look.set(-1, 1.6, 3); }
    if (a) { a.feel(expr || 'neutral'); if (!a.L.mute) a.say(dur); speaker = a; if (a === hero) a.look.copy((cast[0] || hero).headPos(tmp, .06)); }
    if (a && a !== hero) cast.forEach(c => { if (c !== a && ['shock', 'laugh', 'love', 'angry'].includes(expr) && Math.random() < .5) c.feel({ shock: 'shock', laugh: 'laugh', love: 'smile', angry: 'shock' }[expr]); });
    if (hold > 0 && shot && shot.name === 'kiss' && !who) return; hold = 0;
    let back = ''; if (a && loud) back = expr === 'angry' ? 'angry' : expr === 'shock' ? 'shock' : ''; if (a && expr === 'dead') back = 'gloom'; if (a && (expr === 'love' || expr === 'blush') && !KID(a.id) && a.id !== 'genzo' && Math.random() < .55) back = 'love'; if (a && expr === 'sad' && loud) back = 'gloom';
    if (a === hero && a) { hero.face._blush = 0; setShot(Math.random() < .3 && cast.length ? 'ots2' && 'hero' : 'hero', hero, { back }); }
    else if (a) {
      if (loud) { shake = Math.max(shake, .5); punch = 1; }
      if (newWho || !shot || shot.choice || shot.t > 2.4 || back || loud) {
        const pool = back ? ['close', 'xclose', 'low'] : { blush: ['close', 'xclose', 'side', 'close'], sad: ['close', 'side', 'xclose'], angry: ['low', 'close', 'xclose'], shock: ['close', 'xclose', 'mid'], smirk: ['low', 'close', 'mid', 'side'], love: ['mid', 'close', 'low'], laugh: ['mid', 'close', 'two'], dead: ['close', 'mid'] }[expr] || ['ots', 'mid', 'close', 'mid', 'side', n > 1 ? 'two' : 'meet'];
        let p = pool.filter(x => x !== prevShot); if (!p.length) p = pool; let pick = p[Math.floor(Math.random() * p.length)]; if (newWho && lineN % 4 === 1 && !back) pick = n > 1 ? 'two' : 'ots'; setShot(pick, a, { back });
      }
    } else { // narration: show the place or the people in it
      setBack(''); if (!shot || shot.choice || shot.t > 2.6 || shot.name === 'hero' || shot.back) { const p = (n ? n > 1 ? ['two', 'high', 'two', 'meet'] : ['meet', 'ots', 'two', 'side', 'mid'] : ['solo', 'crane', 'hero', 'solo']).filter(x => x !== prevShot); setShot(p[Math.floor(Math.random() * p.length)], cast[Math.floor(Math.random() * n)] || hero); }
    }
  }
  function choice(timed) {
    const many = cast.length > 1, a = speaker && speaker !== hero ? speaker : cast[0] || hero; setBack(''); setShot(!cast.length ? 'solo' : many ? 'two' : 'mid', a, { side: 1 }); if (!shot) return; const tall = W < H;
    if (tall) { const d = V(0, 0, 0).subVectors(shot.from, shot.look); shot.from.addScaledVector(d, many ? .1 : .3); frameHeads(cast.length ? cast : [hero], .74, .25); }
    else { const r = V(0, 0, 0).crossVectors(V(0, 0, 0).subVectors(shot.look, shot.from).normalize(), V(0, 1, 0)), q = many ? .55 : .34; shot.look.addScaledVector(r, q); shot.from.addScaledVector(r, q); }
    shot.choice = 1; aim();
  }
  let lift = 0;

  // ---------- frame ----------
  function tick(dt) {
    if (!ready || !kit) return; time += dt; shake = Math.max(0, shake - dt * 1.6); punch = Math.max(0, punch - dt * 5); flash = Math.max(0, flash - dt * 2.6); if (shot) shot.t += dt; dof += (dofT - dof) * Math.min(1, dt * 7);
    const P = kit.P; kit.ticks.forEach(f => f(time)); petals.material.uniforms.t.value = time; back.uniforms.t.value = time; back.uniforms.a.value = backA; back.uniforms.asp.value = W / H;
    if (kit.steam && Math.random() < dt * 3) steam(V(...kit.steam[Math.random() * kit.steam.length | 0]).add(V(rnd(-.8, .8), 0, rnd(-.4, .4)).multiplyScalar(kit.id === 'bath' ? 1 : .2)));
    if (kit.fireworks) { fwT -= dt; if (fwT < 0) { firework(); fwT = rnd(.45, 1.3); } }
    for (let i = FX.length - 1; i >= 0; i--) { const f = FX[i]; f.t += dt; const k = f.t / f.life; if (k >= 1) { f.sc.remove(f.o); FX.splice(i, 1); } else f.fn(f.t, k); }
    // characters move on fewer drawings per second than the camera, like hand-drawn animation
    const fps = tune.animeFps || 60; stepAcc += dt; const st = 1 / fps; if (stepAcc >= st) { const d = Math.min(.12, stepAcc); stepAcc = 0; const all = [...new Set([hero, ...cast])].filter(a => a && a.root.visible); all.forEach(a => { if (a.enter) { a.enter = Math.min(1, a.enter + d * 2.6); const e = 1 - Math.pow(1 - a.enter, 3); a.root.position.x = a.home.x + (a.side || .0) * (1 - e) * 1.1; a.root.position.z = a.home.z - (1 - e) * (a.side ? .1 : .5); if (a.enter >= 1) a.enter = 0; } a.update(d); if ((look === 'winter' || kit.snow) && Math.random() < d * .3) breath(a); }); if (hero && hero.root.visible && shot) { const near = cam.position.distanceTo(hero.headPos(tmp)) < .34 || ['close', 'xclose', 'mid', 'low', 'side', 'two', 'high'].includes(shot.name) && cast.length || shot.name === 'rad' && shot.who !== hero || hero.rad && shot.name === 'ots'; hero.hide = near || noHero; } }
    aim();
    key.position.copy(cam.position).add(V(...(P.sun || [-.5, .8, .5])).normalize().applyAxisAngle(V(0, 1, 0), Math.atan2(cam.position.x - (shot ? shot.look.x : 0), cam.position.z - (shot ? shot.look.z : 0)) * .8).multiplyScalar(4)); key.target.position.copy(shot ? shot.look : ND); key.position.y = Math.max(key.position.y, key.target.position.y + 1.2);
    render();
  }
  const pass = (m, to) => { quad.material = m; R.setRenderTarget(to); R.render(qscene, qcam); };
  const blur = (src, s) => { matBlur.uniforms.t.value = src; matBlur.uniforms.d.value.set(s / b1.width, 0); pass(matBlur, b1); matBlur.uniforms.t.value = b1.texture; matBlur.uniforms.d.value.set(0, s / b1.height); pass(matBlur, b2); };
  let darkV = 0, darkT = 0;
  function render() {
    const hv = hero && hero.root.visible; if (hv && hero.hide) hero.root.visible = false;
    const off = []; if (shot && shot.who) { const d0 = cam.position.distanceTo(shot.who.headPos(V(0, 0, 0))); cast.forEach(c => { if (c !== shot.who && c.root.visible && cam.position.distanceTo(c.headPos(V(0, 0, 0))) < d0 * 1.02) { c.root.visible = false; off.push(c); } }); } // nobody photobombs a close-up
    R.setRenderTarget(rtA); R.setClearColor('#0b0a1c', 1); R.clear();
    const b = backdrop && backA; if (!b) R.render(scene, cam);
    if (b || dof > .03) { // soft background, crisp characters
      if (!b) { R.setRenderTarget(null); blur(rtA.texture, .7); blur(b2.texture, .7 + dof * .5); blur(b2.texture, .8 + dof * .8); matMix.uniforms.a.value = rtA.texture; matMix.uniforms.b.value = b2.texture; matMix.uniforms.k.value = Math.min(1, dof * 1.2); pass(matMix, rtB); matMix.uniforms.a.value = rtB.texture; matMix.uniforms.k.value = 0; pass(matMix, rtA); }
      else { const h = speaker ? speaker.headPos(V(0, 0, 0)).project(cam) : V(0, .2, 0); back.uniforms.c.value.set(h.x * .5 + .5, h.y * .5 + .5); pass(back, rtA); }
      R.setRenderTarget(rtA); R.clearDepth();
    } R.setRenderTarget(rtA); R.render(chars, cam); R.setRenderTarget(null);
    if (hv) hero.root.visible = true; off.forEach(c => c.root.visible = true); blur(rtA.texture, .8); blur(b2.texture, 1.2); blur(b2.texture, 1.9); darkV += (darkT - darkV) * .12; const u = matOut.uniforms; u.a.value = rtA.texture; u.b.value = b2.texture; u.time.value = time; u.asp.value = W / H; u.white.value = flash; u.dark.value = darkV; pass(matOut, null);
  }
  // where someone's head is on the screen, 0 to 100
  function screen(id) { const a = id === 'you' ? hero : cast.find(c => c.id === id); if (!a) return { x: 50, y: 35 }; const p = a.headPos(V(0, 0, 0), .14).project(cam); return { x: clamp((p.x * .5 + .5) * 100, 8, 92), y: clamp((.5 - p.y * .5) * 100, 6, 80) }; }

  // evening at home: just you, thinking, in the top half above the list
  function eveningShot() { noHero = false; hero.root.position.set(0, 0, 0); hero.home = hero.root.position.clone(); hero.root.rotation.y = 0; hero.hide = false; hero.root.visible = true; hero.enter = 0; hero.feel('smile'); hero.act('think'); hero.settle(); setBack(''); const h = hero.headPos(V(0, 0, 0), .05), tall = W < H, d = fit(tall ? 1.9 : 1.2, .8, 28); shot = { name: 'evening', t: 0, len: 12, fov: 28, from: V(d * .18, h.y - .1, h.z + d), look: V(tall ? 0 : .42, h.y - (tall ? .60 : .2), h.z), push: .04, pan: .05, dof: .5, roll: 0, who: hero }; dofT = .5; ink(.0024); aim(); }

  // ---------- live title picture ----------
  async function titlePose() { setEnv('title'); look = ''; const tok = ++castTok, ids = ['kaede', 'imani', 'natsumi', 'safiya']; wanted = new Set(ids); const l = await Promise.all(ids.map(i => load(i))); if (tok !== castTok) return; [...actors.values()].forEach(a => a.root.visible = false); cast.length = 0; const tall = W < H, sp = tall ? .52 : .56; l.forEach((a, i) => { const x = (i - 1.5) * sp; a.root.position.set(x, 0, Math.abs(i - 1.5) < 1 ? 0 : .22); a.home = a.root.position.clone(); a.root.rotation.y = -x * .28; a.root.visible = true; a.wear('scarf', false); a.enter = 0; a.expr = ['blush', 'smirk', 'smile', 'smile'][i]; a.act(['clasp', 'smug', 'wave', 'hips'][i]); a.look.set(.1, 1.4, 5); a.settle(); cast.push(a); }); speaker = null; hero && (hero.root.visible = false); titleShot(); }
  function titleShot() { const tall = W < H, d = fit(tall ? 2.3 : 2.5, 2.35, 30); setBack(''); shot = { name: 'title', t: 0, len: 26, fov: 30, from: V(tall ? .7 : .1, tall ? 1.15 : 1.0, d), look: V(tall ? 0 : -.66, tall ? 1.42 : 1.2, 0), push: .09, pan: -.13, dof: 0, roll: 0 }; dof = dofT = .22; ink(.0028); }
  return { setSex, get ready() { return !!chars && !!loader; }, init, tick, setEnv, setCast, place, has, need, kiss, set noHero(v) { noHero = v; }, get back() { return backdrop; }, speak, setShot, choice, screen, load, setProg, setSnow, eveningShot, titlePose, firework, resize, gauge, setBack, get shot() { return shot; }, get cast() { return cast; }, get hero() { return hero; }, get kit() { return kit; }, get R() { return R; }, get cam() { return cam; },
    fx: { shake: v => shake = Math.max(shake, v || 1), flash: c => flash = c === 'red' || c === 'soft' ? .5 : .85, dark: on => darkT = on ? .62 : 0, punch: () => punch = 1 }, act(id, p) { const a = id === 'you' ? hero : cast.find(c => c.id === id); if (a) { if (p === 'violin') { a.prop('violin'); a.prop('bow'); } a.act(p); } }, wearOn(id, k, on) { const a = id === 'you' ? hero : cast.find(c => c.id === id) || actors.get(id); if (a) { a.rad = !!on; shot = null; let g = a.root.getObjectByName(k); if (on && !g) { g = new THREE.Group(); g.name = k; WEAR[k](g, a.root.worldToLocal(a.headPos(V(0, 0, 0), .05)).y - 1.02); g.position.y = 1.02; a.root.add(g); } if (g) g.visible = on; } } };
})();

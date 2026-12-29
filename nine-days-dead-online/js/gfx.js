// Rendering: baked light in three switchable groups, grime, flesh and cloth shaders, wet-floor reflections, film grade.
import * as THREE from 'three';
export const V3 = THREE.Vector3;
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), lerp = (a, b, t) => a + (b - a) * t, ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const TOUCH = matchMedia('(pointer: coarse)').matches && navigator.maxTouchPoints > 0;
export const Q = { level: TOUCH ? 0 : 2, get low() { return this.level === 0; }, get high() { return this.level === 2; } };
const C = (r, g, b) => new THREE.Color(r, g, b);
export const U = {
  uLM: { value: null }, uLD: { value: null }, uPB: { value: null }, uPBi: { value: new THREE.Vector4(0, 0, 1, 1) }, uPBo: { value: 1 },
  uG0: { value: C(1, 1, 1) }, uG1: { value: C(1, .5, .3) }, uG2: { value: C(1, .1, .05) }, uGT: { value: null }, uGrime: { value: 1 }, uInf: { value: 0 },
  uFill: { value: new THREE.Vector4() }, uFillC: { value: C(1, .95, .86) }, uT: { value: 0 }, uRefl: { value: null }, uReflM: { value: new THREE.Matrix4() }, uReflK: { value: 0 }, uShine: { value: 0 }, uCam: { value: new V3() }, uAmb: { value: 0 }
};
const NOISE = `
float h31(vec3 p){ p = fract(p * vec3(.1031,.1030,.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float gn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
float gf(vec3 p){ return gn(p)*.53+gn(p*2.03)*.27+gn(p*4.1)*.13+gn(p*8.3)*.07; }
vec3 gBump(vec3 N, vec3 P, float h, float k){ vec3 dx = dFdx(P), dy = dFdy(P); vec3 r1 = cross(dy, N), r2 = cross(N, dx); float d = dot(dx, r1); vec3 g = sign(d)*(dFdx(h)*r1+dFdy(h)*r2); return normalize(abs(d)*N - k*g + 1e-9*N); }
`;
const HEAD = `
varying vec3 vW; uniform sampler2D uLM, uLD, uPB, uGT, uRefl; uniform vec4 uPBi, uFill; uniform vec3 uG0, uG1, uG2, uFillC, uCam; uniform float uPBo, uGrime, uInf, uT, uReflK, uShine, uAmb; uniform mat4 uReflM;
vec3 grp(vec3 g){ g *= g * 4.; g = g*g/(g+.20)*1.12; return uG0*g.r + uG1*g.g + uG2*g.b; }
vec3 probe(vec3 p){ vec2 q = clamp((p.xz - uPBi.xy) * uPBi.zw, .004, .996); float h = clamp((p.y - .3) / .75, 0., 2.999), i = floor(h); vec3 a = texture2D(uPB, vec2(q.x, (q.y + i) * .25)).rgb, b = texture2D(uPB, vec2(q.x, (q.y + i + 1.) * .25)).rgb; return grp(mix(a, b, h - i)); }
`;
const VERT = m => { m.vertexShader = m.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <project_vertex>', '#include <project_vertex>\n{ vec4 q = vec4(transformed, 1.); \n#ifdef USE_INSTANCING\n q = instanceMatrix * q;\n#endif\n vW = (modelMatrix * q).xyz; }'); };
const FILL = `{ vec3 fv = uFill.xyz - vW; float fd = dot(fv, fv); vec3 fN = normalize((vec4(normal,0.)*viewMatrix).xyz); irradiance += uFillC * uFill.w * (.35+.65*max(0.,dot(fN,fv)/sqrt(fd+.01)))/(1.+fd*.09); irradiance += vec3(.6,.75,1.) * uAmb; }`;
// things in your hands sit right in front of the torch: hold the glare down
const NEAR = `{ float nq = max(reflectedLight.directDiffuse.r,reflectedLight.directDiffuse.g)/(.04+max(diffuseColor.r,diffuseColor.g)); reflectedLight.directDiffuse /= 1.+nq*.55; reflectedLight.directSpecular /= 1.+nq*.6+.35*max(reflectedLight.directSpecular.r,reflectedLight.directSpecular.g); }\n`;
const SAFE = `if (any(isnan(gl_FragColor.rgb)) || any(isinf(gl_FragColor.rgb))) gl_FragColor.rgb = vec3(0.); gl_FragColor.rgb = clamp(gl_FragColor.rgb, 0., 40.);`;
// walls, floors, ceilings: light map + dominant direction, so bumps and wet patches answer to the baked lights
const ARCH = `
{ vec3 gN = normalize((vec4(nonPerturbedNormal,0.)*viewMatrix).xyz); vec3 gP = vW, gc = diffuseColor.rgb;
  float infl = 0.; vec4 iv = texture2D(uGT, (abs(gN.y)>.5 ? gP.xz : vec2(gP.x+gP.z, gP.y))*.11+.17); 
  if (abs(gN.y) < .5) {
    float gu = abs(gN.x) > abs(gN.z) ? gP.z+11.3+23.7*step(0.,gN.x) : gP.x+37.7+31.9*step(0.,gN.z);
    vec4 ga = texture2D(uGT, vec2(gu,gP.y)*.083), gb = texture2D(uGT, vec2(gu*.62,gP.y*.035+.3)), gd = texture2D(uGT, vec2(gu,gP.y)*.41+.37);
    float age = smoothstep(.36,.66,ga.r), top = smoothstep(CEILH-.1-2.7*gb.a*(.45+.9*age), CEILH+.02, gP.y), streak = smoothstep(.46,.74,gb.g)*top*(.35+.75*age);
    float damp = smoothstep(.12+1.15*ga.g*(.4+age),0.,gP.y+(gd.r-.5)*.42), wet = max(damp, smoothstep(CEILH-.75,CEILH,gP.y)*age), mould = smoothstep(.62,.86,gd.g*.62+gd.b*.16+wet*.42)*wet;
    float pk = gd.a*.55+ga.r*.42+wet*.16, peel = smoothstep(.665,.675,pk)*age, edge = smoothstep(.645,.665,pk)*(1.-smoothstep(.668,.69,pk))*age;
    gc = mix(gc, gc*vec3(.9,.86,.74), .5+.5*age); gc = mix(gc, gc*vec3(.36,.30,.2), clamp(streak*.85,0.,1.)); gc = mix(gc, gc*vec3(.34,.33,.25), clamp(damp*.85,0.,1.));
    gc = mix(gc, gc*vec3(.62,.6,.55)*(.8+.4*gd.b), peel*.9); gc *= 1.-.45*edge; gc = mix(gc, gc*vec3(.4,.42,.33), clamp(mould,0.,.85));
    roughnessFactor = mix(roughnessFactor,.92,uGrime*clamp(peel+mould+.5*damp,0.,1.)); roughnessFactor = mix(roughnessFactor,.25,uGrime*streak*.6*(1.-peel));
    infl = smoothstep(.98-uInf*.55, 1.05-uInf*.42, iv.r*.55+iv.a*.35+.28*smoothstep(1.2,0.,gP.y)*iv.g+.22*smoothstep(CEILH-1.,CEILH,gP.y));
  } else if (gN.y < 0.) {
    vec4 ga = texture2D(uGT, gP.xz*.071), gd = texture2D(uGT, gP.xz*.33+.2); float v = ga.r*.8+gd.a*.2, blot = smoothstep(.56,.6,v), rim = smoothstep(.555,.59,v)*(1.-smoothstep(.59,.64,v));
    gc *= vec3(.86,.81,.72); gc = mix(gc, gc*vec3(.72,.6,.42), blot*.7); gc = mix(gc, gc*vec3(.55,.42,.27), rim*.8); infl = smoothstep(1.02-uInf*.55, 1.1-uInf*.45, iv.r*.6+iv.a*.45);
  } else {
    vec4 ga = texture2D(uGT, gP.xz*.059), gd = texture2D(uGT, gP.xz*.27+.5), ge = texture2D(uGT, gP.xz*1.3); float dirt = smoothstep(.34,.72,gd.a*.55+ga.r*.5);
    gc = mix(gc, gc*vec3(.46,.40,.31), dirt*.85); gc *= 1.-.4*smoothstep(.55,.8,ge.b*.6+gd.g*.4);
    pud = smoothstep(.60,.645,ga.a*.72+gd.r*.3)*uGrime; gc = mix(gc, gc*vec3(.55,.53,.5), pud*.85);
    roughnessFactor = mix(roughnessFactor, mix(.88,roughnessFactor,.35), dirt*uGrime); roughnessFactor = mix(roughnessFactor,.07,pud); normal = normalize(mix(normal, nonPerturbedNormal, pud*.93));
    infl = smoothstep(1.04-uInf*.55, 1.1-uInf*.45, iv.r*.6+iv.a*.45)*(1.-pud*.6);
  }
  #ifdef DADO
  { float dk = smoothstep(1.24,1.235,gP.y), ln = smoothstep(.012,.008,abs(gP.y-1.24)); vec4 vv = texture2D(uGT, vec2(gP.x+gP.z,gP.y)*.045+.6); gc *= mix(vec3(.98,.95,.84), vec3(.30,.39,.35), dk)*mix(.55,1.08,smoothstep(.25,.7,vv.r*.6+vv.a*.4)); gc = mix(gc, vec3(.03,.035,.03), ln*.8); }
#endif
  diffuseColor.rgb = mix(diffuseColor.rgb, gc, uGrime);
  if (infl > .003) { // the Graft: wet tissue spreading over the building
    float a = gn(gP*9.+gn(gP*4.)*3.), b = abs(gn(gP*vec3(17.,15.,17.)+a*1.5)-.5), c = gn(gP*60.); float vein = 1.-smoothstep(0.,.09,b); vec3 fl = mix(vec3(.10,.018,.014), vec3(.20,.075,.05), a); fl = mix(fl, vec3(.035,.006,.012), vein*.75); fl *= .7+.6*c;
    float e = smoothstep(0.,.6,infl); diffuseColor.rgb = mix(diffuseColor.rgb, fl, e*.95); roughnessFactor = mix(roughnessFactor, .2+.25*c, e); float br = sin(uT*1.1+gP.x*1.3+gP.z)*.5+.5; normal = gBump(normal, -vViewPosition, (infl*1.4+a*.9+vein*(.5+.25*br))*e, .02); }
}`;
export function archMat(o) {
  const m = new THREE.MeshStandardMaterial({ map: o.map, normalMap: o.nrm, roughnessMap: o.orm, roughness: o.rough ?? 1, metalness: 0, color: o.color ?? 0xffffff }); if (o.nk) m.normalScale.set(o.nk, o.nk); m.envMapIntensity = 0;
  const floor = !!o.floor, ch = (o.ceil ?? 3).toFixed(2);
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U); VERT(s); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 lm; varying vec2 vLm;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLm = lm;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + (o.dado ? '#define DADO\n' : '') + '#define CEILH ' + ch + '\nvarying vec2 vLm;' + HEAD + NOISE).replace('void main() {', 'void main() { float pud = 0.;')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + ARCH)
      .replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
      { vec3 E = grp(texture2D(uLM, vLm).rgb); vec4 D = texture2D(uLD, vLm); vec3 L = normalize(D.xyz*2.-1.+1e-4); vec3 nw = normalize((vec4(normal,0.)*viewMatrix).xyz), ng = normalize((vec4(nonPerturbedNormal,0.)*viewMatrix).xyz);
        float nd = max(dot(nw,L),0.), gd = max(dot(ng,L),.12); E *= mix(1., min(nd/gd,2.2), D.a*.75); irradiance += E*PI;
        vec3 Lv = normalize((viewMatrix*vec4(L,0.)).xyz); reflectedLight.directSpecular += E*D.a*nd/gd*PI*BRDF_GGX(Lv, geometryViewDir, normal, material)*.8; }` + FILL)
      .replace('#include <opaque_fragment>', (floor ? `if (uReflK > 0.) { vec4 rp = uReflM*vec4(vW,1.); vec2 ru = rp.xy/rp.w + normalize((vec4(normal,0.)*viewMatrix).xyz).xz*.05; float r = roughnessFactor; float F = .04+.96*pow(1.-max(dot(geometryViewDir,normal),0.),5.); vec3 rc = textureLod(uRefl, ru, clamp(r*7.,0.,6.)).rgb; outgoingLight += min(rc,vec3(6.))*F*uReflK*(1.-smoothstep(.25,.75,r)*.8)*mix(.55,1.,pud); }\n` : '') + '#include <opaque_fragment>\n' + SAFE);
  };
  m.customProgramCacheKey = () => 'arch' + floor + ch + !!o.dado; return m;
}
// props, guns, doors: lit by the probe grid
export function propMat(o = {}) {
  const m = new THREE.MeshStandardMaterial({ map: o.map || null, normalMap: o.nrm || null, roughnessMap: o.orm || null, color: o.color ?? 0xffffff, roughness: o.rough ?? .7, metalness: o.metal ?? 0, side: o.double ? THREE.DoubleSide : THREE.FrontSide, transparent: !!o.transparent, opacity: o.opacity ?? 1, alphaTest: o.alphaTest || 0, emissive: o.emissive ?? 0, emissiveMap: o.emissiveMap || null, emissiveIntensity: o.ei ?? 1, vertexColors: !!o.vc });
  if (o.decal) { m.polygonOffset = true; m.polygonOffsetFactor = -3; m.polygonOffsetUnits = -3; m.depthWrite = false; }
  const g = o.grime ?? 1, held = o.held ? 1 : 0; m.envMap = o.env || null; m.envMapIntensity = o.envI ?? 1; if (o.gun) { m.metalnessMap = m.aoMap = o.orm; m.aoMapIntensity = .85; if (o.nk) m.normalScale.set(o.nk, o.nk); }
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U); if (o.uni) Object.assign(s.uniforms, o.uni); VERT(s);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vO, vON;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvO = position; vON = normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vO, vON;' + HEAD + NOISE + (o.decl || ''))
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + (g ? `{ vec3 gN = normalize((vec4(nonPerturbedNormal,0.)*viewMatrix).xyz); vec3 gP = ${held ? 'vO*3.' : 'vW'}; vec2 gq = abs(gN.y)>.5 ? gP.xz : vec2(gP.x+gP.z,gP.y); vec4 gd = texture2D(uGT,gq*.47), ge = texture2D(uGT,gq*1.9+.3);
        float dd = smoothstep(.35,.8,gd.a*.7+ge.g*.35+(gN.y>.5?.1:0.)${held ? '' : '+.22*smoothstep(.5,0.,gP.y)'}); vec3 gc = diffuseColor.rgb*mix(vec3(1.),vec3(.5,.42,.32),dd*.85); gc = mix(gc,vec3(.12,.05,.022),smoothstep(.68,.78,gd.g*.7+ge.b*.35)*.75*${(o.rust ?? .6).toFixed(2)}); diffuseColor.rgb = mix(diffuseColor.rgb,gc,uGrime*${g.toFixed(2)}); roughnessFactor = mix(roughnessFactor,max(roughnessFactor,.8),dd*uGrime*.7*${g.toFixed(2)}); }` : '') + (o.frag || ''))
      .replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>\n' + (held ? NEAR : '') + '{ vec3 nw = normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 E = probe(' + (held ? 'uCam' : 'vW+nw*.22') + '); irradiance += E*PI*(.75+.35*nw.y); vec3 R = reflect(-geometryViewDir, normal); reflectedLight.indirectSpecular += E*pow(max(R.y*.5+.5,0.),2.+10.*(1.-roughnessFactor))*(material.specularColor*(1.-roughnessFactor*.8))*1.2;' + (held ? ' irradiance += uFillC*(uFill.w*.45+.05)*(.6+.5*nw.y);' : '') + (o.gun ? ' vec3 gE = E*2.7 + uFillC*(uFill.w*.8+.05); radiance *= gE; iblIrradiance *= gE;' : '') + ' }' + FILL)
      .replace('#include <opaque_fragment>', '#include <opaque_fragment>\n' + SAFE);
  };
  m.customProgramCacheKey = () => 'prop' + g + held + (o.rust ?? .6) + (o.gun ? 'gun' : '') + (o.key || '') + (o.frag ? o.frag.length : 0); return m;
}
// flesh: painted by four masks from the sculpt (raw, bone, black, wet) plus wounds left by bullets
const WN = 10;
export function fleshMat(o) {
  const c = a => ({ value: new THREE.Color(...a) }), uni = { b1: c(o.base), b2: c(o.base2), lv: c(o.livor), vc: c(o.vein), rw: c(o.raw || [.23, .022, .018]), uVK: { value: o.vk ?? 1 }, wnd: { value: Array.from({ length: WN }, () => new THREE.Vector4(0, -99, 0, .01)) }, uEye: { value: new THREE.Vector4(...(o.eye || [.75, .72, .62, .93])) }, uIris: c(o.iris || [.02, .015, .01]), uGlow: { value: o.glow ?? 1 }, uBurn: { value: 0 }, uWet: { value: o.wet ?? .5 }, uPl: { value: o.plaster || 0 }, uFade: { value: 1 }, uHd: { value: new V3(0, -9, 0) }, uDrip: { value: o.drip ?? 1 }, uDirt: { value: o.dirt ?? .8 } };
  const m = new THREE.MeshStandardMaterial({ roughness: .5, side: o.double ? THREE.DoubleSide : THREE.FrontSide }); m.userData.u = uni; m.envMapIntensity = 0;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, uni); VERT(s);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 mask; attribute float gao; varying vec4 vM; varying float vA; varying vec3 vR, vRN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvM = mask; vA = gao; vR = position; vRN = normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec4 vM; varying float vA; varying vec3 vR, vRN; uniform vec3 b1,b2,lv,vc,rw,uIris; uniform vec4 uEye, wnd[${WN}]; uniform float uVK,uGlow,uBurn,uWet,uPl,uFade,uDrip,uDirt; uniform vec3 uHd;` + HEAD + NOISE)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      float eyeK = step(.42,vM.g)*step(vM.g,.58)*step(.9,vM.a);
      { float n1 = gf(vR*8.5), n2 = gf(vR*27.+4.), n3 = gn(vR*210.), n4 = gn(vR*95.); vec3 c; float rough, h, bk = .0015;
        float raw = smoothstep(.32,.62,vM.r+(n2-.5)*.45), bone = smoothstep(.55,.8,vM.g)*(1.-eyeK), blk = vM.b, w = 0., wc = 0.;
        for (int i = 0; i < ${WN}; i++) { vec3 d = vR-wnd[i].xyz; float r = length(d)/wnd[i].w+(n2-.5)*.7; w = max(w, 1.-smoothstep(.55,1.,r)); wc = max(wc, 1.-smoothstep(.12,.34,r)); }
        c = mix(b1,b2,smoothstep(.3,.66,n1)); c = mix(c,lv,smoothstep(.47,.66,n2*.5+n1*.5)*.62);
        float r1 = abs(gn(vR*vec3(47.,21.,47.)+1.7*vec3(n1,n2,n1))-.5), r2 = abs(gn(vR*vec3(96.,47.,96.)+1.6*n2)-.5), vn = max((1.-smoothstep(0.,.05,r1))*smoothstep(.42,.62,gf(vR*5.5+9.)),(1.-smoothstep(0.,.05,r2))*.4*smoothstep(.45,.62,n1))*uVK;
        c = mix(c,vc,vn*.6); float wr = pow(1.-abs(gn(vR*vec3(150.,260.,150.)+n2*2.)*2.-1.),3.); c *= .74+.42*n4; c *= 1.-.28*wr; h = n3*.22+n4*.55-vn*.3+n2*1.5-wr*.55; rough = mix(.66,.40,smoothstep(.4,.65,n2))-.08*vn;
        { float dt = smoothstep(.42,.72,gf(vR*vec3(15.,5.5,15.)+2.)), d2 = smoothstep(.55,.75,n2*.6+n4*.4); c = mix(c,c*vec3(.34,.27,.20),dt*uDirt); c = mix(c,c*vec3(.5,.36,.30),d2*uDirt*.6); }
        if (uPl > .5) { float wv = sin(vR.y*1900.+sin(vR.x*900.))*sin((vR.x+vR.z)*1900.); c = mix(vec3(.36,.335,.28),vec3(.21,.18,.13),smoothstep(.36,.66,n1)); c = mix(c,vec3(.23,.15,.08),smoothstep(.56,.72,n1*.6+n2*.4)); c = mix(c,vec3(.16,.02,.012),smoothstep(.62,.7,gf(vR*4.+3.))*.8); c *= .85+.2*n3; h = wv*.08+n4*.9+n3*.4; rough = .93; bk = .0012; }
        float rr = max(raw*(1.-.6*uPl),w); if (rr > .002) { float f = gn(vR*vec3(330.,38.,330.)+n2*3.), f2 = gn(vR*vec3(150.,22.,150.)); vec3 q = mix(rw*.16,rw*.62,f*.6+f2*.5); q = mix(q,rw.r*vec3(.30,.19,.15),n2*.55); q = mix(q,vec3(.24,.15,.09)*.7,smoothstep(.62,.78,f2*.6+n1*.5)*.6); q = mix(q,vec3(.045,.004,.006),smoothstep(.55,.72,n2)*.8); c = mix(c,q,rr); h = mix(h,f*.8+f2*1.3+n2*1.2,rr); rough = mix(rough,.30+.26*n2,rr); }
        if (bone > .01) { vec3 q = mix(vec3(.50,.43,.28),vec3(.30,.20,.10),smoothstep(.35,.7,n2))*(.75+.4*n4); q = mix(q,vec3(.13,.02,.015),smoothstep(.55,.7,n1*.5+n2*.5)*.7); c = mix(c,q,bone); h = mix(h,n4*.6,bone); rough = mix(rough,.34,bone); }
        { vec3 p = vR-uHd; float jx = (gn(vec3(p.y*38.,3.,1.))-.5)*.016, ex = abs(abs(p.x)-.0305+jx), dn = gn(vec3(p.x*210.,p.y*7.,2.)); float ed = smoothstep(.0085,.001,ex)*smoothstep(.104,.088,p.y)*smoothstep(-.06-.09*dn,.03,p.y), md = smoothstep(.036,.018,abs(p.x))*smoothstep(.035,.012,p.y)*smoothstep(-.20*dn-.04,-.0,p.y)*smoothstep(.42,.62,dn); float sk = smoothstep(.030,.012,length((vec3(abs(p.x),p.y,p.z)-vec3(.031,.1,.078))*vec3(1.,1.25,.8))); float dp = max(ed*smoothstep(.3,.6,gn(vec3(p.y*24.,p.x*90.,4.))+.25),md)*step(0.,p.z)*uDrip*(1.-uPl*.4); c = mix(c,vec3(.022,.008,.007),clamp(dp*.88+sk*.72*uDrip,0.,1.)); rough = mix(rough,.24,dp); }
        c = mix(c,vec3(.010,.004,.004),clamp(max(blk*.98,wc*.8),0.,1.)); rough = mix(rough,.34,blk*.6);
        c *= mix(vec3(.30,.24,.25),vec3(1.),smoothstep(.12,.95,vA));
        c = mix(c,vec3(.018,.015,.013)*(.6+n4),uBurn*smoothstep(.25,.6,n1+.2)); 
        rough = clamp(rough-(uWet-.5)*.22-vM.a*.06,.24,1.); h *= 1.-.6*uBurn;
        if (eyeK > .5) { float z = vRN.z, ir = smoothstep(uEye.w-.012,uEye.w,z), pu = smoothstep(uEye.w+(1.-uEye.w)*.62,uEye.w+(1.-uEye.w)*.7,z), vv = 1.-smoothstep(0.,.05,abs(gn(vR*420.)-.5)); float lid = smoothstep(.62,-.15,vRN.y)*smoothstep(.55,.9,z); c = mix(uEye.rgb*.42*mix(vec3(1.),vec3(.55,.10,.07),clamp(vv*.8+smoothstep(.97,.72,z)*.8,0.,1.)),uIris*(.6+.8*gn(vR*900.)),ir*.9); c *= .12+.88*lid; c = mix(c,vec3(.002),pu); rough = .13; h = 0.; totalEmissiveRadiance += vec3(1.,.93,.8)*uShine*uGlow*smoothstep(uEye.w-.02,1.,z)*smoothstep(.75,1.,dot(normalize(vViewPosition),normal))*.9; c *= .55+.45*vA; }
        diffuseColor.rgb = c; roughnessFactor = rough; normal = gBump(normal,-vViewPosition,h,bk*(1.-eyeK)); }`)
      .replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>\n{ vec3 nw = normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 E = probe(vW+nw*.22); irradiance += E*PI*(.7+.4*nw.y)*mix(.45,1.,vA); vec3 R = reflect(-geometryViewDir,normal); vec3 Rw = normalize((vec4(R,0.)*viewMatrix).xyz); reflectedLight.indirectSpecular += E*pow(max(Rw.y*.5+.5,0.),18.)*(1.-roughnessFactor)*.5; }' + FILL)
      .replace('#include <opaque_fragment>', '#include <opaque_fragment>\ngl_FragColor.rgb *= uFade;\n' + SAFE);
  };
  m.customProgramCacheKey = () => 'flesh'; return m;
}
export function clothMat(o) {
  const c = a => ({ value: new THREE.Color(...a) }), uni = { cB: c(o.base), cS: c(o.soot || [.04, .035, .028]), uTear: { value: o.tear ?? .5 }, uBl: { value: new THREE.Vector4(...(o.blood || [0, 1.25, .1, .25])) }, uSd: { value: o.seed || 0 }, uOpen: { value: o.open || 0 }, wnd: o.wnd || { value: Array.from({ length: WN }, () => new THREE.Vector4(0, -99, 0, .01)) } };
  const m = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .9 }); m.userData.u = uni;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, uni); VERT(s); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float gao; attribute vec3 rest; varying float vA; varying vec3 vR;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvA = gao; vR = ' + (o.rest ? 'rest' : 'position') + ';');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying float vA; varying vec3 vR; uniform vec3 cB,cS; uniform vec4 uBl, wnd[${WN}]; uniform float uTear,uSd,uOpen;` + HEAD + NOISE)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { vec3 q = vR+uSd; float a = gf(q*vec3(6.5,3.2,6.5)), b = gf(q*21.), w = gn(q*vec3(520.,90.,520.)), w2 = gn(q*vec3(90.,640.,90.));
        float hole = gf(q*vec3(11.,7.,11.)+7.)-mix(.95,.60,uTear), op = uOpen > 0. && vR.z > 0. ? (uOpen+(b-.5)*.06)-abs(vR.x) : -1.; if (vR.y < .98) op = -1.; float ed = max(hole*1.4,op); if (ed > 0.) discard;
        vec3 c = cB*(.6+.6*a)*(.84+.12*w+.12*w2); c = mix(c,cS*(.6+.6*b),smoothstep(.36,.76,b*.45+a*.5)*.85);
        float bl = smoothstep(uBl.w,uBl.w*.25,length((vR-uBl.xyz)*vec3(1.1,.6,.8))+(b-.5)*.24+(gn(vec3(q.x*26.,q.y*2.4,q.z*26.))-.5)*.16); for (int i = 0; i < ${WN}; i++) { vec3 d = (vR-wnd[i].xyz)*vec3(1.,.7,1.); bl = max(bl,1.-smoothstep(.8,2.2,length(d)/wnd[i].w+(b-.5)*1.4)); }
        c = mix(c,mix(vec3(.085,.006,.005),vec3(.022,.003,.003),smoothstep(.35,.62,b)),bl*.94); c *= mix(1.,.28,smoothstep(-.05,0.,ed)); c *= mix(.4,1.,vA); diffuseColor.rgb = c; roughnessFactor = mix(.93,.36,bl*.8); normal = gBump(normal,-vViewPosition,w*.22+w2*.22+gf(q*vec3(30.,7.,30.))*1.5,.0026); }`)
      .replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>\n' + (o.held ? NEAR.replace('*.55', '*3.').replace('*.6', '*5.') : '') + '{ vec3 nw = normalize((vec4(normal,0.)*viewMatrix).xyz); irradiance += probe(vW+nw*.22)*PI*(.7+.4*nw.y)*mix(.45,1.,vA); }' + FILL).replace('#include <opaque_fragment>', '#include <opaque_fragment>\n' + SAFE);
  }; m.customProgramCacheKey = () => 'cloth' + (o.rest ? 1 : 0) + (o.held ? 'h' : ''); return m;
}
export function hairMat(col = [.012, .011, .013]) {
  const m = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .5 }), uni = { hC: { value: new THREE.Color(...col) } };
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U, uni); VERT(s); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 gm; attribute float gao; varying vec3 vG; varying float vA;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvG = gm; vA = gao;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vG; varying float vA; uniform vec3 hC;' + HEAD + NOISE).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
    { float u = vG.x, v = vG.y, s = vG.z*91., l = gn(vec3(u*15.+s,v*2.6+s,s)), l2 = gn(vec3(u*38.+s,v*1.4,s+4.)), e = 1.-pow(abs(u*2.-1.),3.), fw = 1.-smoothstep(.07,.22,fwidth(u)); if (mix(l,l*.62+l2*.38,fw) < .24*fw+.5*v*v*v || e < .22*l2*fw) discard; diffuseColor.rgb = hC*(.45+1.1*l2)*vA; roughnessFactor = clamp(.5+(l-.5)*.25+(1.-vA)*.2,.2,1.); }`)
      .replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>\nirradiance += probe(vW)*PI*.7;' + FILL).replace('#include <opaque_fragment>', '#include <opaque_fragment>\n' + SAFE); }; m.customProgramCacheKey = () => 'hair'; return m;
}
export function grimeTex() {
  const S = 256, d = new Uint8Array(S * S * 4), layer = (seed, per, oct, gain) => { const out = new Float32Array(S * S); let amp = 1; for (let o = 0; o < oct; o++) { const P = per << o, g = new Float32Array(P * P); let r = seed * 7919 + o * 104729 + 1; for (let i = 0; i < P * P; i++) { r = (Math.imul(r, 1103515245) + 12345) & 0x7fffffff; g[i] = ((r >> 8) & 65535) / 65535; } for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const fx = x / S * P, fy = y / S * P, ix = fx | 0, iy = fy | 0; let tx = fx - ix, ty = fy - iy; tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty); const x1 = (ix + 1) % P, y1 = (iy + 1) % P; out[y * S + x] += amp * ((g[iy * P + ix] * (1 - tx) + g[iy * P + x1] * tx) * (1 - ty) + (g[y1 * P + ix] * (1 - tx) + g[y1 * P + x1] * tx) * ty); } amp *= gain; } let mn = 1e9, mx = -1e9; for (const v of out) { mn = Math.min(mn, v); mx = Math.max(mx, v); } return out.map(v => (v - mn) / (mx - mn)); };
  const L = [layer(3, 4, 5, .5), layer(11, 8, 4, .55), layer(23, 32, 3, .6), layer(37, 6, 5, .62)]; for (let i = 0; i < S * S; i++) for (let c = 0; c < 4; c++) d[i * 4 + c] = L[c][i] * 255;
  const t = new THREE.DataTexture(d, S, S); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
export function cookieTex() {
  const S = 256, d = new Uint8Array(S * S * 4); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const u = (x + .5) / S * 2 - 1, v = (y + .5) / S * 2 - 1, r = Math.hypot(u, v), a = Math.atan2(v, u); let c = Math.exp(-r * r * 9) * .8 + Math.max(0, 1 - Math.pow(r / .97, 2.2)) * .36; c += .05 * Math.cos(r * 34) * Math.exp(-r * 2.2) * (r > .16 ? 1 : 0); c *= 1 - .05 * Math.sin(a * 3 + r * 5); c = r > .97 ? 0 : clamp(c, 0, 1); d.set([255 * c, 255 * c * (1 - .03 * r), 255 * c * (1 - .1 * (1 - Math.exp(-r * 3))), 255], (y * S + x) * 4); }
  const t = new THREE.DataTexture(d, S, S); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}
// ------------------------------------------------------------------ frame: reflection, main pass, bloom, grade
export class Frame {
  constructor(canvas) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.toneMapping = THREE.NoToneMapping; r.outputColorSpace = THREE.LinearSRGBColorSpace; r.autoClear = false; r.info.autoReset = false;
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(72, 1, .03, 90); this.scene.add(this.cam); this.scale = 1; this.dyn = 1; this.mir = new THREE.PerspectiveCamera(); U.uGT.value = grimeTex();
    this.fsS = new THREE.Scene(); this.fsC = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.fsM = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.fsM.frustumCulled = false; this.fsS.add(this.fsM);
    const V = 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy,0.,1.); }', sm = (u, f) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: V, fragmentShader: f, depthTest: false, depthWrite: false });
    this.down = sm({ t: { value: null }, px: { value: new THREE.Vector2() }, th: { value: 0 } }, 'uniform sampler2D t; uniform vec2 px; uniform float th; varying vec2 v; vec3 s(vec2 o){ vec3 c = min(texture2D(t,v+o*px).rgb,vec3(24.)); if (th > 0.) { float l = max(c.r,max(c.g,c.b)); c *= smoothstep(th,th*2.6,l); } return c; } void main(){ gl_FragColor = vec4((s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.125+(s(vec2(0))*4.+s(vec2(2,0))+s(vec2(-2,0))+s(vec2(0,2))+s(vec2(0,-2)))*.0625,1.); }');
    this.up = sm({ t: { value: null }, b: { value: null }, px: { value: new THREE.Vector2() }, k: { value: .7 } }, 'uniform sampler2D t,b; uniform vec2 px; uniform float k; varying vec2 v; void main(){ vec3 c = vec3(0.); for (int i=-1;i<2;i++) for (int j=-1;j<2;j++) c += texture2D(t,v+vec2(i,j)*px).rgb*(i==0?2.:1.)*(j==0?2.:1.)/16.; gl_FragColor = vec4(texture2D(b,v).rgb+c*k,1.); }');
    this.F = { t: { value: null }, b: { value: null }, uT: { value: 0 }, uEx: { value: 1 }, uB: { value: .12 }, uHurt: { value: 0 }, uCA: { value: 0 }, uFl: { value: C(0, 0, 0) }, uSat: { value: .86 }, uRes: { value: new THREE.Vector2(1, 1) }, uDark: { value: 0 }, uWarp: { value: 0 }, uBr: { value: 1 }, uDbl: { value: 0 }, uHaze: { value: 0 } };
    this.grade = sm(this.F, `uniform sampler2D t,b; uniform float uT,uEx,uB,uHurt,uCA,uSat,uDark,uWarp,uBr,uDbl,uHaze; uniform vec3 uFl; uniform vec2 uRes; varying vec2 v;
      float h(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
      vec3 aces(vec3 x){ mat3 a = mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777), o = mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); x = a*x; x = (x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081); return clamp(o*x,0.,1.); }
      void main(){ vec2 c = v-.5; float r2 = dot(c,c); vec2 u = v+c*r2*(.035+uWarp*.25); u += vec2(sin(v.y*38.+uT*31.),cos(v.x*31.+uT*27.))*uWarp*.006; float ca = .0011+uCA*.012; vec3 x;
        x.r = texture2D(t,u+c*ca*(1.+r2*3.)).r; x.g = texture2D(t,u).g; x.b = texture2D(t,u-c*ca*(1.+r2*3.)).b; if (uDbl > .001) x = mix(x,texture2D(t,u+vec2(sin(uT*2.1),cos(uT*1.7))*.02*uDbl).rgb,.45);
        vec3 bl = texture2D(b,u).rgb; x += bl*uB; x += uHaze*vec3(1.,.95,.86)*exp(-r2*9.)*(.7+.3*h(floor(v*3.)+floor(uT*2.))); x = max(x,0.)*uEx*uBr*1.15; x += uFl; x = aces(x);
        float l = dot(x,vec3(.3,.59,.11)); x = mix(vec3(l),x,uSat); x = mix(x*vec3(.90,1.0,1.06),x*vec3(1.05,1.0,.94),smoothstep(.05,.6,l)); x = pow(max(x,0.),vec3(1.06)); x *= 1.-smoothstep(.12,.62,r2)*(.5+uHurt*.35);
        float hv = smoothstep(.06,.5,r2+(h(floor(v*vec2(90.,50.)))-.5)*.04)*uHurt; x = mix(x,vec3(l*.5+.02,.002,.002),hv*.75); x *= 1.-uDark; x = pow(x,vec3(1./2.2)); float g = h(v*uRes+fract(uT)*91.7)-.5; x += g*.042*(1.-.55*l); gl_FragColor = vec4(x,1.); }`);
    addEventListener('resize', () => this.size()); this.size();
  }
  size() {
    const w = innerWidth, h = innerHeight, r = this.r, pr = Math.min(devicePixelRatio || 1, Q.high ? 1.5 : 1) * this.scale * this.dyn * (Q.low ? .8 : 1); r.setPixelRatio(1); this.w = Math.max(2, Math.round(w * pr)); this.h = Math.max(2, Math.round(h * pr)); r.setSize(this.w, this.h, false); r.domElement.style.width = '100%'; r.domElement.style.height = '100%';
    this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); [this.rt, this.refl, ...(this.mips || [])].forEach(t => t && t.dispose()); const HF = THREE.HalfFloatType;
    this.rt = new THREE.WebGLRenderTarget(this.w, this.h, { type: HF, samples: Q.low || this.noAA ? 0 : 4 }); this.mips = []; let a = this.w >> 1, b = this.h >> 1; for (let i = 0; i < 5 && b > 6; i++) { const m = () => new THREE.WebGLRenderTarget(Math.max(1, a), Math.max(1, b), { type: HF, depthBuffer: false }); this.mips.push(m(), m()); a >>= 1; b >>= 1; }
    this.refl = null; U.uReflK.value = 0; if (Q.high) { this.refl = new THREE.WebGLRenderTarget(this.w >> 1, this.h >> 1, { type: HF, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); U.uRefl.value = this.refl.texture; U.uReflK.value = 1; } else if (!U.uRefl.value) U.uRefl.value = U.uGT.value; this.F.uRes.value.set(this.w, this.h);
  }
  pass(m, t) { this.fsM.material = m; this.r.setRenderTarget(t); this.r.render(this.fsS, this.fsC); }
  draw(hideInMirror, noRefl) {
    const { r, scene, cam } = this; r.info.reset(); cam.updateMatrixWorld(); cam.getWorldPosition(U.uCam.value);
    if (this.refl && !noRefl) { const m = this.mir, e = cam.matrixWorld.elements, p = U.uCam.value; m.projectionMatrix.copy(cam.projectionMatrix); m.projectionMatrixInverse.copy(cam.projectionMatrixInverse); m.matrixAutoUpdate = false; // mirrored in y=0, x flipped back so winding stays right
      m.matrixWorld.set(-e[0], e[4], e[8], p.x, e[1], -e[5], -e[9], -p.y, -e[2], e[6], e[10], p.z, 0, 0, 0, 1); m.matrixWorldInverse.copy(m.matrixWorld).invert(); m.matrix.copy(m.matrixWorld); m.matrixWorldAutoUpdate = false; U.uReflM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(m.projectionMatrix).multiply(m.matrixWorldInverse);
      const k = U.uReflK.value, vis = hideInMirror.map(o => o.visible); U.uReflK.value = 0; hideInMirror.forEach(o => { o.visible = false; }); r.setRenderTarget(this.refl); r.setClearColor(0, 1); r.clear(); r.shadowMap.autoUpdate = true; r.render(scene, m); r.shadowMap.autoUpdate = false; hideInMirror.forEach((o, i) => { o.visible = vis[i]; }); U.uReflK.value = k; }
    r.setRenderTarget(this.rt); r.setClearColor(0, 1); r.clear(); r.render(scene, cam); r.shadowMap.autoUpdate = true;
    const M = this.mips; let s = this.rt; for (let i = 0; i < M.length; i += 2) { this.down.uniforms.t.value = s.texture; this.down.uniforms.px.value.set(1 / s.width, 1 / s.height); this.down.uniforms.th.value = i ? 0 : .55; this.pass(this.down, M[i]); s = M[i]; }
    for (let i = M.length - 4; i >= 0; i -= 2) { const src = i === M.length - 4 ? M[i + 2] : M[i + 3]; this.up.uniforms.t.value = src.texture; this.up.uniforms.b.value = M[i].texture; this.up.uniforms.px.value.set(1 / src.width, 1 / src.height); this.pass(this.up, M[i + 1]); }
    this.F.t.value = this.rt.texture; this.F.b.value = M[1].texture; this.pass(this.grade, null);
  }
}
// ---------------------------------------------------------------- people: skin that lets light bleed, eyes, lashes, hair in strands
const SKPARS = THREE.ShaderChunk.lights_physical_pars_fragment.replace('vec3 irradiance = dotNL * directLight.color;', 'vec3 wr = mix(vec3(dotNL), clamp((dot(geometryNormal,directLight.direction)+vec3(.26,.12,.08))/vec3(1.26,1.12,1.08),0.,1.)*vec3(1.,.97,.95), gSkin); vec3 irradiance = wr * directLight.color;').replaceAll('reflectedLight.directSpecular += irradiance *', 'reflectedLight.directSpecular += dotNL * directLight.color *');
const PLIT = (sh = '.6') => `{ vec3 nw = normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 E = probe(vW+nw*.22); irradiance += mix(E, E*vec3(1.08,.98,.95), gSkin)*PI*(.72+.38*nw.y); vec3 R = reflect(-geometryViewDir,normal); vec3 Rw = normalize((vec4(R,0.)*viewMatrix).xyz); float fr = pow(1.-max(dot(geometryViewDir,normal),0.),4.); reflectedLight.indirectSpecular += E*(pow(max(Rw.y*.5+.5,0.),4.+22.*(1.-roughnessFactor))*(1.-roughnessFactor)*${sh}*.35+fr*.10*(1.-roughnessFactor*.5)); }`;
export function humanMat(o) { // map, nrm, orm: red = how much is skin, green = roughness, blue = metal
  const m = new THREE.MeshStandardMaterial({ map: o.map, normalMap: o.nrm, roughness: 1, metalness: 0 }); m.envMapIntensity = 0; const uni = { tR: { value: o.orm }, uBlood: { value: new THREE.Vector4(0, -9, 0, .1) } }; m.userData.u = uni;
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U, uni); VERT(s); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vR;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvR = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <lights_physical_pars_fragment>', SKPARS).replace('#include <common>', '#include <common>\nvarying vec3 vR; uniform sampler2D tR; uniform vec4 uBlood; float gSkin = 0.;' + HEAD + NOISE)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n{ vec3 q = texture2D(tR,vMapUv).rgb; gSkin = q.r; roughnessFactor = q.g; metalnessFactor = q.b; float n1 = gn(vR*1500.), n2 = gn(vR*520.); if (q.r > .3) { normal = gBump(normal,-vViewPosition,n1*.6+n2*.25,.00022); roughnessFactor = clamp(roughnessFactor+(n2-.5)*.10,.2,1.); } }`)
      .replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>\n' + PLIT() + FILL).replace('#include <opaque_fragment>', '#include <opaque_fragment>\n' + SAFE); };
  m.customProgramCacheKey = () => 'human'; return m;
}
export function eyeMat(eyes, col = [.115, .055, .022]) {
  const m = new THREE.MeshStandardMaterial({ roughness: .06, metalness: 0 }), uni = { eL: { value: new V3(...eyes[0]) }, eR: { value: new V3(...eyes[1]) }, gz: { value: new THREE.Vector2(0, 0) }, iC: { value: new THREE.Color(...col) } }; m.userData.u = uni; m.envMapIntensity = 0;
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U, uni); VERT(s); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vR;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvR = position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vR; uniform vec3 eL,eR,iC; uniform vec2 gz; float gSkin = 0.;' + HEAD + NOISE).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { vec3 d = normalize(vR-(vR.x>0.?eL:eR)); vec3 g = normalize(vec3(gz.x,gz.y,1.)); vec3 u = normalize(cross(vec3(0.,1.,0.),g)), w = cross(g,u); vec2 p = vec2(dot(d,u),dot(d,w)); float r = length(p); if (dot(d,g) < 0.) r = 2.; float a = atan(p.y,p.x);
        float f = gn(vec3(a*9.,r*9.,2.))*.5+gn(vec3(a*26.,r*5.,7.))*.5; vec3 ir = iC*(.45+1.5*f); ir = mix(ir,iC*vec3(2.1,1.9,1.2),smoothstep(.27,.17,r)*.55); ir *= 1.-.85*smoothstep(.375,.445,r); ir *= .75+.6*smoothstep(.3,-.35,p.y); ir = mix(vec3(.003),ir,smoothstep(.150,.172,r));
        vec3 sc = vec3(.50,.47,.45)*(1.-.10*gn(vR*700.)); sc = mix(sc,vec3(.52,.25,.21),smoothstep(.55,1.,r)*.55); sc *= mix(1.,.55,smoothstep(.12,.55,p.y)); vec3 c = mix(ir*mix(1.,.6,smoothstep(.05,.4,p.y)),sc,smoothstep(.43,.475,r)); diffuseColor.rgb = c; roughnessFactor = r<.5?.05:.16; }`)
      .replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>\n' + PLIT('1.6') + '{ vec3 R = reflect(-geometryViewDir,normal); float cl = smoothstep(.955,.975,dot(R,normalize(vec3(-.38,.62,.68))))+.35*smoothstep(.97,.985,dot(R,normalize(vec3(.42,.25,.86)))); reflectedLight.indirectSpecular += cl*(probe(vW)*1.6+.05); }' + FILL).replace('#include <opaque_fragment>', '#include <opaque_fragment>\n' + SAFE); }; m.customProgramCacheKey = () => 'eye'; return m;
}
export function lashMat() { const m = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .6, color: 0x050404 }); m.envMapIntensity = 0; m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aux; varying vec4 vX;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvX = aux;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vX;').replace('#include <map_fragment>', 'float lk = abs(fract(vX.x*105.+.6*vX.y)-.5)*2.; if (lk < .30+.68*vX.y || (vX.z > .5 && (lk < .6+.4*vX.y || vX.y > .55))) discard;'); }; m.customProgramCacheKey = () => 'lash'; return m; }
export function strandMat(col, tip) { // hair cards: alpha strands, two shifted highlights along the strand
  const m = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .5 }), uni = { hC: { value: new THREE.Color(...col) }, hT: { value: new THREE.Color(...(tip || col)) } }; m.envMapIntensity = 0; m.userData.u = uni;
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U, uni); VERT(s); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aux; attribute vec4 col; varying vec3 vT; varying vec4 vX; varying vec2 vS; varying vec3 vR;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvX = aux; vS = uv; vR = position;').replace('#include <skinnormal_vertex>', '#include <skinnormal_vertex>\nvT = (modelViewMatrix*vec4((skinMatrix*vec4(col.xyz*2.-1.,0.)).xyz,0.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vX; varying vec3 vT; varying vec2 vS; varying vec3 vR; uniform vec3 hC,hT; float gSkin = 0.;\nvec3 gT = vec3(0.,1.,0.); float gJ = 0.; vec3 KAJI(vec3 L, vec3 V){ vec3 H = normalize(L+V); float a = dot(normalize(gT+.10*gJ*vec3(.4,.6,.5)+normalize(H)*(-.06)),H), b = dot(normalize(gT+normalize(H)*(.10+.08*gJ)),H); float s1 = pow(max(1.-a*a,0.),70.), s2 = pow(max(1.-b*b,0.),18.); float gz = .25+.75*smoothstep(0.,.55,dot(V,L)+.45); return min(vec3(.10)*s1+hC*2.6*s2,vec3(.5))*gz; }' + HEAD + NOISE).replace('#include <lights_physical_pars_fragment>', THREE.ShaderChunk.lights_physical_pars_fragment.replace('reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );', 'reflectedLight.directSpecular += KAJI(directLight.direction, geometryViewDir)*irradiance*.34;').replace('reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;', 'reflectedLight.directSpecular += KAJI(directLight.direction, geometryViewDir)*irradiance*.34;').replace('float dotNL = saturate( dot( geometryNormal, directLight.direction ) );', 'float dotNL = clamp(dot(geometryNormal,directLight.direction)*.55+.45,0.,1.);'))
      .replace('#include <clipping_planes_pars_fragment>', '#include <clipping_planes_pars_fragment>')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { float u = vS.x, v = 1.-vS.y, sd = vX.y*91.; float l = gn(vec3(u*13.+sd,v*2.2+sd,sd)), l2 = gn(vec3(u*34.+sd,v*1.3,sd+4.)), e = 1.-pow(abs(u*2.-1.),4.), fw = 1.-smoothstep(.06,.25,fwidth(u)); if (mix(.5,l*.55+l2*.45,fw) < .24+.36*v*v*v || e < .30*l2*fw) discard;
        gT = normalize(vT+vec3(1e-5)); gJ = l2*2.-1.; vec3 c = mix(hC,hT,smoothstep(.35,1.,v)*.8)*(.55+.9*l2); diffuseColor.rgb = c*mix(.32,1.,vX.z); roughnessFactor = .55; }`)
      .replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>\n{ vec3 nw = normalize((vec4(normal,0.)*viewMatrix).xyz); vec3 E = probe(vW+nw*.15); irradiance += E*PI*(.65+.35*nw.y); vec3 up = normalize((viewMatrix*vec4(0.,1.,.2,0.)).xyz); reflectedLight.indirectSpecular += E*KAJI(up,geometryViewDir)*1.5*vX.z; }' + FILL).replace('#include <opaque_fragment>', '{ float mo = max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b)), md = max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)), lim = .10+1.6*md; outgoingLight = mix(outgoingLight, diffuseColor.rgb/max(md,.001)*mo, smoothstep(lim*.5,lim*2.,mo)*.7); outgoingLight *= min(1., (lim+.25*max(mo-lim,0.)/(1.+max(mo-lim,0.)*2.))/max(mo,.0001)); }\n#include <opaque_fragment>\n' + SAFE); };
  m.customProgramCacheKey = () => 'strand'; return m;
}
// ---------------------------------------------------------------- the crowd: hundreds of draws folded into a few, bones read from a texture
export const SKTEX = { tB: { value: null }, tI: { value: null } }; // tB: 3 texels per bone, a row per body. tI: looks, a row per body
const CSK = `attribute float aId; attribute vec4 aux; uniform highp sampler2D tB, tI;
mat4 bM(float b){ int x = int(b+.5)*3, y = int(aId+.5); vec4 a = texelFetch(tB,ivec2(x,y),0), c = texelFetch(tB,ivec2(x+1,y),0), d = texelFetch(tB,ivec2(x+2,y),0); return mat4(a.x,c.x,d.x,0., a.y,c.y,d.y,0., a.z,c.z,d.z,0., a.w,c.w,d.w,1.); }
mat4 skM(){ return bM(cSi.x)*cSw.x+bM(cSi.y)*cSw.y+bM(cSi.z)*cSw.z+bM(cSi.w)*cSw.w; }`;
// slots 8 and up: trousers + shirt pattern, jacket + what is worn, build and face, head height, shoes and hat, second shirt colour
const CPOS = `vec3 transformed = position; { ivec2 L = ivec2(0,int(aId+.5)); float bl = texelFetch(tI,L+ivec2(1,0),0).w; int st = int(texelFetch(tI,L,0).w+.5); vec4 w9 = texelFetch(tI,L+ivec2(9,0),0), w10 = texelFetch(tI,L+ivec2(10,0),0), w11 = texelFetch(tI,L+ivec2(11,0),0); int worn = int(w9.w+.5), pid = aux.x < .1 ? int(aux.y*5.+.5) : 0;
 if (aux.x < .1) { transformed += normal*w10.x*smoothstep(.45,.95,position.y)*smoothstep(w11.x-.03,w11.x-.20,position.y)*(.35+.65*smoothstep(.02,.14,position.z)*smoothstep(.30,.12,abs(position.x))); if (st == 2) { float by = smoothstep(.72,1.02,position.y)*smoothstep(1.42,1.12,position.y)*smoothstep(-.02,.09,position.z)*smoothstep(.22,.05,abs(position.x)); transformed += normal*by*(.05+.05*fract(bl*7.7)); } }
 if (w11.x > .5) { vec3 e = position-vec3(0.,w11.x,w11.y); float k = smoothstep(-.03,.03,e.y)*smoothstep(.20,.13,abs(e.x)), lo = smoothstep(.075,-.01,e.y); e.x *= 1.+k*(w10.y*lo+w10.w*(1.-lo)); e.y *= 1.+k*w10.z; e.z *= 1.+k*lo*w10.y*.7; transformed += (vec3(0.,w11.x,w11.y)+e-position); }
 if ((pid == 4 && (worn & 1) == 0) || (pid == 5 && (worn & 2) == 0)) transformed = vec3(0.,.9,0.); } mat4 kM = skM(); transformed = (kM*vec4(transformed,1.)).xyz;`;
export function crowdMat(o) { // o.map, o.nrm, o.orm(skin, rough, tint)
  const m = new THREE.MeshStandardMaterial({ map: o.map, normalMap: o.nrm, roughness: 1, side: THREE.DoubleSide }); m.envMapIntensity = 0; const uni = { tR: { value: o.orm } };
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U, uni, SKTEX); VERT(s); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 cSi, cSw;\n' + CSK + '\nvarying vec3 vR, vRN; varying vec4 vX; varying vec2 vS; flat varying int vI;')
      .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = mat3(skM())*normal;').replace('#include <begin_vertex>', CPOS + '\nvR = position; vRN = normal; vX = aux; vS = uv; vI = int(aId+.5);');
    s.fragmentShader = s.fragmentShader.replace('#include <lights_physical_pars_fragment>', SKPARS).replace('#include <common>', '#include <common>\nvarying vec3 vR, vRN; varying vec4 vX; varying vec2 vS; flat varying int vI; uniform sampler2D tR; uniform highp sampler2D tI; float gSkin = 0.;' + HEAD + NOISE)
      .replace('#include <map_fragment>', `vec4 i0 = texelFetch(tI,ivec2(0,vI),0), i1 = texelFetch(tI,ivec2(1,vI),0), i2 = texelFetch(tI,ivec2(2,vI),0), i8 = texelFetch(tI,ivec2(8,vI),0), i9 = texelFetch(tI,ivec2(9,vI),0), i11 = texelFetch(tI,ivec2(11,vI),0), i12 = texelFetch(tI,ivec2(12,vI),0), i13 = texelFetch(tI,ivec2(13,vI),0); int worn = int(i9.w+.5), pid = vX.x < .1 ? int(vX.y*5.+.5) : 0; int kind = int(vX.x*3.+.5), str = int(i0.w+.5); float sd = i1.w*61.; vec3 q = vec3(0.,.5,0.); float hk = 1.;
        if (kind == 3) { float u = vS.x, v = 1.-vS.y; float l = gn(vec3(u*9.+sd+vX.y*70.,v*1.8,vX.z*50.)), e = 1.-pow(abs(u*2.-1.),3.), fw = 1.-smoothstep(.05,.3,fwidth(u)); if (mix(.5,l,fw) < .26+.34*v*v || e < .25*l*fw || i2.w > .5 || ((worn & 2) != 0 && vR.y > i11.z)) discard; diffuseColor.rgb = i1.rgb*(.35+1.1*l)*(.35+.65*vX.y); q.g = .62; }
        else if (kind == 1) { float z = normalize(vRN).z; float r = sqrt(max(0.,1.-z*z)); vec3 sc = vec3(.52,.47,.36)*(1.-.45*smoothstep(.45,.62,gn(vR*900.+sd))); sc = mix(sc,vec3(.30,.03,.02),smoothstep(.5,1.,r)*.8); vec3 ir = (str==5||str==1) ? vec3(.60,.62,.60) : vec3(.42,.40,.30)*(.6+.8*gn(vR*2600.)); diffuseColor.rgb = mix(ir,sc,smoothstep(.40,.47,r)); if (str == 6) { sc = vec3(.5,.47,.45); diffuseColor.rgb = mix(vec3(.10,.05,.02)*(.5+gn(vR*2600.)),sc,smoothstep(.40,.47,r)); } if (str != 5) diffuseColor.rgb = mix(vec3(.012),diffuseColor.rgb,smoothstep(.10,.13,r)); q.g = .08; }
        else { diffuseColor = texture2D(map,vMapUv); q = texture2D(tR,vMapUv).rgb;
          if (pid == 0) diffuseColor.rgb = mix(diffuseColor.rgb,diffuseColor.rgb*i0.rgb*1.9,q.b);
          else if (pid == 1) { vec3 c = i0.rgb; int pt = int(i8.w+.5); float a = vR.x, y = vR.y, fa = fwidth(a)+fwidth(vR.z), fy = fwidth(y), m = 0., sm;
            #define BAND(v,f,w,d) mix(w,smoothstep(.5-w*.5-.02-d*f,.5-w*.5+.02+d*f,.5-abs(fract((v)*f)-.5)+(0.)),clamp(1.4-d*f*1.6,0.,1.))
            if (pt == 1) m = BAND(y,16.,.5,fy); else if (pt == 2) m = BAND(a+vR.z,34.,.35,fa)*.8; else if (pt == 3) { m = BAND(y,14.,.45,fy)*.55+BAND(a+vR.z*.6,14.,.45,fa)*.55; } else if (pt == 4) m = smoothstep(-.01,.01,y-(i11.x-.24)); else if (pt == 5) m = smoothstep(.055,.045,abs(y-(i11.x-.34))); else if (pt == 6) { vec2 g = fract(vec2(a+vR.z*.5,y)*24.)-.5; m = mix(smoothstep(.30,.22,length(g)),.2,clamp(fy*30.,0.,1.)); }
            else if (pt == 7) { m = smoothstep(.42,.60,gn(vec3(vR.xy*7.,sd))+.25*gn(vec3(vR.xy*19.,sd+3.))-.1); } else if (pt == 8) { vec2 g = vec2(a,y-(i11.x-.30)); float b = step(.02,vR.z); float an = atan(g.y,g.x), rr = length(g); float ty = fract(sd*3.1); m = b*(ty < .33 ? smoothstep(.066,.060,rr)*smoothstep(.040,.046,rr) : ty < .66 ? smoothstep(.004,-.004,rr-.045*(1.+.42*cos(an*5.-1.57))) : step(abs(g.x),.075)*step(abs(g.y),.030)*step(.35,fract(g.x*38.+floor(g.y*30.)*.37))); }
            diffuseColor.rgb *= 2.5*mix(c,i13.rgb,clamp(m,0.,1.)); }
          else if (pid == 2) diffuseColor.rgb *= 2.5*i8.rgb;
          else if (pid == 3) diffuseColor.rgb = mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.33)))*i12.a*.9+i12.rgb*.06,.7);
          else if (pid == 4) { float w = gn(vR*420.), f = gf(vR*5.+sd); diffuseColor.rgb = i9.rgb*(.72+.35*w)*(.7+.5*f); q = vec3(0.,.78,0.); if ((worn & 4) != 0) { float b = max(smoothstep(.030,.026,abs(vR.y-(i11.x-.40))),smoothstep(.030,.026,abs(vR.y-(i11.x-.53)))); b = max(b,smoothstep(.028,.024,abs(abs(vR.x)-.115))*step(i11.x-.40,vR.y)); diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.50,.52,.50),b); q.g = mix(.6,.3,b); } if ((worn & 8) != 0) q.g = .38; }
          else { float w = gn(vR*300.); diffuseColor.rgb = i12.rgb*(.7+.4*w); q = vec3(0.,(worn & 16) != 0 ? .32 : .85,0.); } if (kind == 0 && q.r > .3) { diffuseColor.rgb = mix(diffuseColor.rgb,diffuseColor.rgb*i2.rgb*2.,q.r);
            float n = gf(vR*7.+sd), n2 = gf(vR*24.+sd);
            if (str == 1) { float v = abs(gn(vR*26.+gn(vR*9.)*2.+sd)-.5); diffuseColor.rgb = mix(vec3(dot(diffuseColor.rgb,vec3(.4)))*vec3(1.35,1.4,1.42),vec3(.018,.016,.03),smoothstep(.035,.004,v)*smoothstep(.3,.6,n+.12)*.9); }
            else if (str == 2) { diffuseColor.rgb *= mix(vec3(1.),vec3(1.05,1.05,.55),.7); float b = smoothstep(.60,.70,gn(vR*52.+sd)); diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.42,.36,.08),b*.8); q.g = mix(q.g,.16,b); }
            else if (str == 3) { diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.20,.17,.19),.62)*(1.-.5*smoothstep(.5,.62,n2)); }
            else if (str == 4) { float f = abs(fract(vR.y*46.+gn(vR*30.)*2.)-.5)*2.; float raw = smoothstep(.44,.56,n); diffuseColor.rgb = mix(diffuseColor.rgb*vec3(1.2,.72,.62),vec3(.25,.035,.026)*(.6+.7*f),raw); q.g = mix(q.g,.28,raw); }
            else if (str == 5) { diffuseColor.rgb = mix(vec3(dot(diffuseColor.rgb,vec3(.36)))*vec3(1.05,1.12,1.28),diffuseColor.rgb,.15); float t = smoothstep(.030,.0,abs(abs(vR.x)-.034-.006*gn(vR*60.)))*smoothstep(1.62,1.58,vR.y)*step(1.30,vR.y)*step(.03,vR.z); diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.03,.0,.01),t*.8); } }
          if (str != 6) { float bk = gf(vec3(vR.x*9.,vR.y*5.,vR.z*9.)+sd*1.7); float bw = smoothstep(.72-.30*fract(sd*.37),.80,bk+.10*smoothstep(.30,.0,abs(vR.y-1.05-.5*fract(sd*1.3)))); diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.085,.007,.005),bw*.85*step(kind==0?0.:1.,.5)); q.g = mix(q.g,.32,bw*.7); }
          float wd = 0.; for (int w = 0; w < 5; w++) { vec4 W = texelFetch(tI,ivec2(3+w,vI),0); float d = length(vR-W.xyz)/max(W.w,.001)+(gn(vR*70.)-.5)*.6; wd = max(wd,1.-smoothstep(.5,1.,d)); hk = min(hk,smoothstep(.16,.34,d)); vec3 e = vR-W.xyz; float run = (1.-smoothstep(.35,.85,length(e.xz)/max(W.w,.001)+(gn(vec3(vR.x*95.,vR.y*7.,vR.z*95.)+sd)-.5)*1.3))*step(e.y,0.)*smoothstep(-6.5*W.w,-1.2*W.w,e.y); wd = max(wd,run*.92); } diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.20,.011,.008),wd)*mix(.10,1.,hk); q.g = mix(q.g,.16,wd); if (i13.a > .01) { float ch = smoothstep(0.,.35,i13.a*1.35-gf(vR*6.+sd)*.9+.15); diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.012,.010,.009)+vec3(.10,.012,.004)*smoothstep(.62,.72,gn(vR*38.+sd))*(kind==0?1.:0.),ch); q.g = mix(q.g,.75,ch); } }`)
      .replace('#include <normal_fragment_maps>', `if (kind == 0 && pid < 4) {\n#include <normal_fragment_maps>\n}\nroughnessFactor = clamp(q.g,.06,1.); gSkin = q.r*.8;`)
      .replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>\n' + PLIT('1.') + FILL).replace('#include <opaque_fragment>', 'if (kind == 1) { float g = (str==1?.55:str==5?.9:str==6?0.:.10); outgoingLight += (str==5?vec3(.75,.9,1.):vec3(.9,.8,.5))*g*.16; }\n#include <opaque_fragment>\n' + SAFE); };
  m.customProgramCacheKey = () => 'crowd'; return m;
}
export function crowdDepth() { const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); m.onBeforeCompile = s => { Object.assign(s.uniforms, SKTEX); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 cSi, cSw;\n' + CSK).replace('#include <begin_vertex>', CPOS); }; m.customProgramCacheKey = () => 'crowdD'; return m; }

// The cinema behind /for/<name>: a room shaped like an eye. Velvet eyelids, a name on the stage, one lit seat, a big screen.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import GLYPHS from './glyphs.json';
import { cl, lerp, ss, io3 } from './u.js';

const lin = (h) => { const c = new THREE.Color(h); return new THREE.Vector3(c.r, c.g, c.b); };
const A = 14.2, B = 7.3, CY = 6.1, R = (A * A + B * B) / (2 * B); // the almond: half width, half height, middle
const lid = (x, a = A, b = B) => { const r = (a * a + b * b) / (2 * b); return Math.abs(x) >= a ? 0 : Math.sqrt(r * r - x * x) - (r - b); };
const NOISE = `float h1( vec2 p ){ p = fract( p * vec2( .1031, .1030 ) ); p += dot( p, p.yx + 33.33 ); return fract( ( p.x + p.y ) * p.x * 7.31 ); }
float vn( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3. - 2. * f ); return mix( mix( h1( i ), h1( i + vec2( 1., 0. ) ), f.x ), mix( h1( i + vec2( 0., 1. ) ), h1( i + 1. ), f.x ), f.y ); }`;
const OUT = `vec3 tone( vec3 c ){ c = max( c, 0. ); c = c / ( 1. + c * .34 ) * 1.18; float l = dot( c, vec3( .25, .6, .15 ) ); c = max( mix( vec3( l ), c, 1.10 ), 0. ); return pow( min( c, 1. ), vec3( 1. / 2.2 ) ); }`;

/** Everything solid is lit by the same few lamps, worked out on the graphics card. */
const SOLID_V = `attribute vec3 aC; attribute vec3 aM; uniform float uMir; varying vec3 vN, vW, vC, vM, vL;
#ifdef SEATS
attribute vec4 aAt;
#endif
void main(){ vec3 p = position, n = normal; vL = position;
#ifdef SEATS
  float c = cos( aAt.w ), s = sin( aAt.w ); p.xz = vec2( c * p.x + s * p.z, -s * p.x + c * p.z ); n.xz = vec2( c * n.x + s * n.z, -s * n.x + c * n.z ); p += aAt.xyz;
#endif
  vec4 w = modelMatrix * vec4( p, 1. ); n = normalize( mat3( modelMatrix ) * n ); if ( uMir > .5 ){ w.y = -w.y; n.y = -n.y; } vN = n; vW = w.xyz; vC = aC; vM = aM; gl_Position = projectionMatrix * viewMatrix * w; }`;
const SOLID_F = `uniform vec3 uKey, uKeyB, uRed, uSeat, uAmb; uniform float uMir, uScan, uLit, uHouse, uT, uName; uniform vec4 uScr; varying vec3 vN, vW, vC, vM, vL; ${NOISE} ${OUT}
void main(){ vec3 N = normalize( vN ), P = vW, V = normalize( cameraPosition - P ); if ( uMir > .5 ){ P.y = -P.y; if ( P.y < -.004 ) discard; N.y = -N.y; V.y = -V.y; } if ( dot( N, V ) < 0. && uMir < .5 ) N = -N;
  vec3 col = vec3( 0. ); float nv = clamp( dot( N, V ), 0., 1. ), fr = pow( 1. - nv, 4. );
  // the screen is a lamp: two halves, each with the colour it is showing
  for ( int i = 0; i < 2; i++ ){ vec3 q = vec3( clamp( P.x, -uScr.x, uScr.x ), uScr.y + uScr.z * ( i == 0 ? .5 : -.5 ), uScr.w ), L = q - P; float d = length( L ); L /= d; float f = max( L.z * -1., 0. ); vec3 k = ( i == 0 ? uKey : uKeyB ); float at = f * 46. / ( 14. + d * d * .55 ); vec3 H = normalize( L + V );
    col += k * at * ( vC * ( max( dot( N, L ), 0. ) * .62 + .05 ) + vM.x * ( pow( max( dot( N, H ), 0. ), mix( 12., 90., vM.x ) ) * 1.4 + fr * .35 * smoothstep( -.3, .5, dot( N, L ) ) ) ); }
  // soft light of the room
  col += vC * uAmb * ( .55 + .45 * N.y );
  // the name: dark until the red line has passed
  if ( vM.z > .5 && vM.z < 1.5 ){ float sd = uScan - P.x, on = smoothstep( -.02, .5, sd ) * uLit; vec3 k1 = normalize( vec3( -.45, .55, .70 ) ), k2 = normalize( vec3( .75, .15, .62 ) );
    vec3 base = vC; float front = smoothstep( .6, .95, N.z );
    float hy = clamp( ( P.y - .2 ) / 4.6, 0., 1. ), pool = exp( -pow( ( P.x - uLx ) / 6.5, 2. ) ); vec3 full = base * ( vec3( 1.52, 1.40, 1.26 ) * max( dot( N, k1 ), 0. ) * ( .55 + .70 * pool ) * ( .60 + .55 * hy ) + vec3( .20, .16, .16 ) * max( dot( N, k2 ), 0. ) + vec3( .10, .05, .05 ) );
    full += vec3( 1., .93, .86 ) * pow( max( dot( reflect( -V, N ), k1 ), 0. ), 26. ) * .55 + uRed * fr * .5;
    vec3 sd2 = vec3( .30, .008, .02 ) * ( .25 + .9 * max( dot( N, k1 ), 0. ) + .5 * max( dot( N, k2 ), 0. ) ) + uRed * .55 * pow( max( dot( reflect( -V, N ), normalize( vec3( .6, .1, .6 ) ) ), 0. ), 7. ) + vec3( 1., .8, .7 ) * .5 * pow( max( dot( reflect( -V, N ), k1 ), 0. ), 18. ); full = mix( sd2, full, front );
    col = mix( col * .5 + uRed * ( .02 + fr * .35 ) * uName, full * uLit + col * mix( 1., .35, front ), on ); float e = exp( -abs( sd ) * 9. ); col += uRed * ( e * 5. + exp( -abs( sd ) * 1.6 ) * .7 ) * uName * step( -3., sd ); }
  // lamps that shine by themselves
  if ( vM.z > 1.5 && vM.z < 2.5 ) col = vC * uHouse * ( .85 + .15 * sin( uT * 1.3 + P.z ) );
  // the one lit seat
  { vec3 q = P - uSeat; float d = length( q.xz ), cone = ( 1. - smoothstep( .75, 1.5, d - max( q.y, 0. ) * -.05 ) ) * step( -.6, q.y ); vec3 L = normalize( vec3( 0., 9., 1.6 ) - q ); col += cone * uLit * uAmb.g * 0. + cone * uSeatOn( ) * vec3( 1.5, 1.32, 1.08 ) * ( vC * 2.6 * max( dot( N, L ), 0. ) + vM.x * pow( max( dot( N, normalize( L + V ) ), 0. ), 30. ) * .8 ); }
  float fog = 1. - exp( -pow( max( length( cameraPosition - vW ) - 16., 0. ) * .022, 1.6 ) ); col = mix( col, ( uKey + uKeyB ) * .05 + vec3( .012, .001, .003 ), fog * .55 );
  col = tone( col ); col += ( h1( gl_FragCoord.xy + fract( uT ) * 91. ) - .5 ) * .016; float al = 1.; if ( uMir > .5 ) al = .85 * exp( -P.y * .16 ); gl_FragColor = vec4( col, al ); }`.replace('uSeatOn( )', 'uSeatK').replace('uniform vec3 uKey', 'uniform float uSeatK, uLx; uniform vec3 uKey');

const paint = (g, hex, gloss = .2, kind = 0) => { g = g.index ? g.toNonIndexed() : g; const n = g.attributes.position.count, c = lin(hex), a = new Float32Array(n * 3), m = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a.set([c.x, c.y, c.z], i * 3); m.set([gloss, 0, kind], i * 3); } g.setAttribute('aC', new THREE.BufferAttribute(a, 3)); g.setAttribute('aM', new THREE.BufferAttribute(m, 3)); for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'aC', 'aM'].includes(k)) g.deleteAttribute(k); return g; };
const rbox = (w, h, d, r, s = 2) => new RoundedBoxGeometry(w, h, d, s, r);

// ---------------------------------------------------------------- letters
const flat = (path) => { const S = new THREE.ShapePath(), t = path.split(' '); let i = 0; while (i < t.length) { const c = t[i][0], v = [+t[i].slice(1)]; i++; while (i < t.length && !/[MLQC]/.test(t[i][0])) v.push(+t[i++]); if (c === 'M') S.moveTo(...v); else if (c === 'L') S.lineTo(...v); else if (c === 'Q') S.quadraticCurveTo(...v); else S.bezierCurveTo(...v); } return S.toShapes(false); };
/** A script the font does not have (हिन्दी, 日本語) is drawn with the phone's own font and traced. */
const traced = (word) => {
  const px = 220, c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true }), f = `800 ${px}px Zal, system-ui, sans-serif`; x.font = f; const w = Math.ceil(x.measureText(word).width) + 40, h = Math.ceil(px * 1.8); c.width = w; c.height = h; x.font = f; x.fillStyle = '#fff'; x.textBaseline = 'alphabetic'; x.fillText(word, 20, px * 1.25);
  const d = x.getImageData(0, 0, w, h).data, st = 3, gw = Math.floor(w / st), gh = Math.floor(h / st), v = (i, j) => (i < 0 || j < 0 || i >= gw || j >= gh ? 0 : d[(j * st * w + i * st) * 4 + 3] / 255), seg = new Map(), key = (p) => `${p[0].toFixed(3)},${p[1].toFixed(3)}`;
  const mid = (a, b, va, vb) => { const t = (.5 - va) / ((vb - va) || 1e-6); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
  for (let j = -1; j < gh; j++) for (let i = -1; i < gw; i++) { const p = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], q = p.map((a) => v(...a)), n = q.reduce((s, a, k) => s | (a > .5 ? 1 << k : 0), 0); if (!n || n === 15) continue; const E = (k) => mid(p[k], p[(k + 1) % 4], q[k], q[(k + 1) % 4]), T = { 1: [[3, 0]], 2: [[0, 1]], 3: [[3, 1]], 4: [[1, 2]], 5: [[3, 0], [1, 2]], 6: [[0, 2]], 7: [[3, 2]], 8: [[2, 3]], 9: [[2, 0]], 10: [[0, 1], [2, 3]], 11: [[2, 1]], 12: [[1, 3]], 13: [[1, 0]], 14: [[0, 3]] }[n]; for (const [a, b] of T) { const s = E(a), e = E(b); seg.set(key(s), e); } }
  const S = new THREE.ShapePath(), k = 1000 / px * st, base = px * 1.25 / st; while (seg.size) { const [k0] = seg.keys(); let c0 = k0, pts = []; while (seg.has(c0)) { const e = seg.get(c0); seg.delete(c0); pts.push(e); c0 = key(e); } if (pts.length < 8) continue; pts = pts.filter((_, i) => i % 2 === 0); pts.forEach((p, i) => { const X = (p[0] - 20 / st) * k, Y = (base - p[1]) * k; i ? S.lineTo(X, Y) : S.moveTo(X, Y); }); S.currentPath.closePath?.(); }
  let sh = []; try { sh = S.toShapes(true); if (!sh.length) sh = S.toShapes(false); } catch (e) {} return { shapes: sh, w: (w - 40) * 1000 / px };
};
const known = (t) => [...t].every((c) => c === ' ' || GLYPHS[c]);
/** Best split into one, two or three lines, so the letters are as big as they can be. */
const lines = (t, most) => { const w = t.split(' '); let best = [t], score = 0; const len = (a) => Math.max(...a.map((s) => [...s].length + .5)); const go = (i, cur) => { if (i === w.length) { if (cur.length > most) return; const s = Math.min(1 / len(cur), .34 / cur.length); if (s > score + 1e-6) { score = s; best = cur; } return; } go(i + 1, cur.length ? [...cur.slice(0, -1), `${cur[cur.length - 1]} ${w[i]}`] : [w[i]]); if (cur.length) go(i + 1, [...cur, w[i]]); }; if (w.length < 9) go(0, []); return best; };
export function letters(name, wide, tall) {
  const mc = document.createElement('canvas').getContext('2d'); mc.font = '800 200px Saija, Zal, sans-serif'; const wd = (s) => mc.measureText(s).width * 5, L = lines(name, wide > 9 ? 2 : 3), rows = L.map((t) => { if (!known(t)) { const q = traced(t); return { parts: [{ sh: q.shapes, x: 0 }], w: q.w }; } const parts = []; let x = 0; [...t].forEach((c, i, a) => { const up = wd(a.slice(0, i + 1).join('')) - wd(c); x = up - i * 26; if (c !== ' ') parts.push({ sh: flat(GLYPHS[c]), x }); }); return { parts, w: wd(t) - ([...t].length - 1) * 26 }; });
  const low = (t) => (/[gjpqy,;ĝşçÇŞ]/.test(t) || !known(t) ? .20 : 0), lh = .98, W = Math.max(...rows.map((r) => r.w)), units = (L.length - 1) * lh * 1000 + 730 + low(L[L.length - 1]) * 1000, s = Math.min(wide / W, tall / units), out = [], dep = Math.min(1.35, 300 * s);
  const cuts = []; rows.forEach((r, j) => { cuts.push([r.w * s, ((L.length - 1 - j) * lh * 1000 + low(L[L.length - 1]) * 1000 + 323) * s]); const y = (L.length - 1 - j) * lh * 1000 + low(L[L.length - 1]) * 1000; r.parts.forEach((p) => { if (!p.sh.length) return; const g = new THREE.ExtrudeGeometry(p.sh, { depth: dep / s, bevelEnabled: true, bevelThickness: 10, bevelSize: 7, bevelOffset: -5, bevelSegments: 2, curveSegments: 7 }); g.translate(p.x - r.w / 2, y, 0); out.push(g.index ? g.toNonIndexed() : g); }); });
  if (!out.length) return null; const g = paint(mergeGeometries(out.map((q) => { for (const k of Object.keys(q.attributes)) if (k !== 'position' && k !== 'normal') q.deleteAttribute(k); return q; })), '#FFF1E0', .5, 1); g.scale(s, s, s); g.translate(0, 0, -dep / 2); if (!known(L[L.length - 1])) { g.computeBoundingBox(); g.translate(0, -g.boundingBox.min.y, 0); g.boundingBox = null; } return { g, w: W * s, h: units * s, base: low(L[L.length - 1]) * 1000 * s, dep, cuts, s, plain: known(name) };
}

// ---------------------------------------------------------------- the velvet
const VELVET_V = `uniform float uOpen, uT, uUp, uGust; varying vec3 vW, vN; varying vec2 vP; varying float vF;
const float A = ${A.toFixed(2)}, B = ${B.toFixed(2)}, R = ${R.toFixed(4)};
float lid( float x ){ return sqrt( max( R * R - x * x, 0. ) ) - ( R - B ); }
vec3 cloth( vec2 q ){ float x = q.x, t = q.y, top = max( lid( x ), 0. ) + 1.2, o = uOpen, slit = max( lid( x * 1.01 ) , 0. ) * ( .98 * o ) + .015, y = mix( top, slit, t );
  float sq = 1. - ( top - slit ) / top; // how gathered it is
  float w1 = x * 3.3 + sin( x * .9 ) * 1.2 + sin( x * .37 + 2. ) * 1.7 + t * .3, c1 = cos( w1 ), f = ( 1. - 2. * pow( abs( sin( w1 * .5 ) ), .92 ) ) * .52 + sin( x * 7.9 + 1.7 + sin( x * 1.9 ) * 1.1 ) * .10 + sin( x * .8 + .6 ) * .22 + c1 * .05;
  float sway = sin( uT * .55 + x * .35 + t * 1.8 ) * .10 * ( .25 + t ) + uGust * sin( uT * 5. + x * .8 + t * 3. ) * .22 * t;
  float swag = sin( ( t * 5.5 + .12 * cos( x * 1.45 ) * 5. ) * 6.2832 / 1.0 * .5 ) * .5 * sq * ( .3 + .7 * t );
  float z = f * ( .46 + sq * .30 ) + sway + swag * .9 + .25 * sq * t; y += swag * .12 * sq + sway * .2; return vec3( x, uUp * y, z ); }
void main(){ vec2 q = position.xy, e = vec2( .018, 0. ); vec3 p = cloth( q ), px = cloth( q + e.xy ) - p, py = cloth( q + e.yx * .5 ) - p; vec3 n = normalize( cross( px, py ) ); if ( n.z < 0. ) n = -n; vN = n; vP = q; vF = p.z; p.y += ${CY.toFixed(2)}; vec4 w = modelMatrix * vec4( p, 1. ); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const VELVET_F = `uniform sampler2D uText; uniform vec4 uBox; uniform float uOpen, uTxt, uT, uFront, uGlow; uniform vec3 uRed, uKey; varying vec3 vW, vN; varying vec2 vP; varying float vF; ${NOISE} ${OUT}
void main(){ vec3 N = normalize( vN ), V = normalize( cameraPosition - vW ); if ( dot( N, V ) < 0. ) N = -N; float nv = clamp( dot( N, V ), 0., 1. ); vec3 base = vec3( .200, .004, .016 );
  vec3 L1 = normalize( vec3( -.30, .34, .86 ) ), L2 = normalize( vec3( .62, -.10, .74 ) ); float sheen = pow( 1. - nv, 2.2 ); float sp = 1. - smoothstep( .35, 1.25, length( ( vW.xy - vec2( 0., ${CY.toFixed(2)} ) ) / vec2( uBox.z * .78, uBox.w * 1.55 ) ) );
  float ao = pow( smoothstep( -.42, .42, vF ), 1.25 ) * .90 + .10; vec3 col = base * ( .10 + ( 1.45 * max( dot( N, L1 ), 0. ) + .28 * max( dot( N, L2 ), 0. ) ) * ( .10 + 1.05 * sp ) * uFront ) * ao;
  col += vec3( .46, .022, .05 ) * sheen * ( .04 + .55 * sp ) * uFront * ( .3 + .7 * ao );
  // light from the title lamp, thrown onto the folds
  vec2 q = ( vW.xy - uBox.xy ) / uBox.zw * .5 + .5; q.x += vF * .004; if ( q.x > 0. && q.x < 1. && q.y > 0. && q.y < 1. ){ float t = texture2D( uText, q ).r; col += t * uTxt * vec3( 1.95, 1.66, 1.38 ) * ( .42 + .90 * max( dot( N, L1 ), 0. ) ) * ( .62 + .38 * ao ); }
  // the red light behind the slit
  float d = 1. - vP.y; col += uRed * ( exp( -d * 34. ) * 2.2 + exp( -d * 8. ) * .26 ) * uGlow * ( .35 + .65 * ao ); col += uKey * exp( -d * 16. ) * .10 * uOpen;
  col *= .94 + .10 * vn( vW.xy * 60. ); col = tone( col ); col += ( h1( gl_FragCoord.xy + fract( uT ) * 71. ) - .5 ) * .018; gl_FragColor = vec4( col, 1. ); }`;

// ---------------------------------------------------------------- the screen
const SCREEN_F = `uniform sampler2D uA, uB; uniform vec4 uFa, uFb; uniform sampler2D uIris; uniform float uMix, uOn, uT, uRedK, uDim, uMir, uEye, uPup, uAsp, uBlink; uniform vec2 uLook; uniform vec3 uRed; varying vec2 vU; varying vec3 vW; ${NOISE} ${OUT}
vec3 pic( sampler2D m, vec4 f, vec2 u ){ vec2 q = f.xy + u * f.zw; vec3 c = texture2D( m, q ).rgb; return pow( c, vec3( 2.2 ) ); }
void main(){ vec2 u = vU; float line = 1. - uMix * 1.02 + .01, w = step( line, u.y ); vec3 c = mix( pic( uA, uFa, u ), pic( uB, uFb, u ), uMix <= 0. ? 0. : w ); float d = abs( u.y - line ); float act = step( .001, uMix ) * step( uMix, .999 );
  float inP = 0.; if ( uEye > .001 ){ vec2 q = ( u - .5 ) * vec2( uAsp, 1. ) * ( uAsp < 1. ? 1.86 : 1. ), m = q - uLook; float r = length( m ), ir = .47, pu = uPup, a = atan( m.y, m.x );
    vec3 sc = vec3( .86, .74, .68 ) * ( 1.06 - .75 * smoothstep( .35, 1.05, length( q * vec2( .82, 1.35 ) ) ) ) ; sc = mix( sc, vec3( .62, .10, .09 ), smoothstep( .55, 1.0, abs( q.x ) ) * .55 ); float ve = vn( vec2( a * 5., r * 9. ) ) ; sc *= .92 + .10 * ve;
    float rr = r < pu ? r / pu * .272 : .272 + ( r - pu ) / max( ir - pu, .01 ) * ( .965 - .272 ); vec4 I = texture2D( uIris, .5 + .5 * vec2( cos( a ), sin( a ) ) * min( rr, .985 ) ); vec3 ic = pow( I.rgb, vec3( 2.2 ) ) * 1.35; vec3 e = mix( sc * ( 1. - .55 * exp( -max( r - ir, 0. ) * 16. ) ), ic, smoothstep( ir + .006, ir - .012, r ) );
    vec2 hl = ( m - vec2( -.15, .19 ) ) * mat2( .97, .24, -.24, .97 ); float w2 = smoothstep( .012, 0., max( abs( hl.x ) - .075, abs( hl.y ) - .095 ) ) * ( 1. - smoothstep( .008, .002, abs( hl.x - .012 ) ) * .9 ); e += vec3( 1.1, 1.25, 1.4 ) * w2 * .85;
    float lidY = mix( .72, .0, uBlink ), cu = q.x * q.x * .34; float up = smoothstep( lidY - cu * lidY, lidY - cu * lidY - .025, q.y ) * smoothstep( -lidY + cu * lidY, -lidY + cu * lidY + .025, q.y ); e *= mix( .75, 1., smoothstep( lidY, lidY - .35, q.y ) ); vec3 skin = vec3( .10, .006, .014 ); e = mix( skin, e, up );
    inP = smoothstep( pu + .004, pu - .012, r ) * up; c = mix( e, mix( e, c, smoothstep( .17, .30, pu ) ), inP ); c += vec3( .25, .7, 1.2 ) * exp( -abs( r - pu ) * 30. ) * smoothstep( .16, .3, pu ) * uEye * .55; }
  c *= .96 + .04 * sin( vU.y * 900. ); vec2 e = min( u, 1. - u ); c *= .72 + .28 * smoothstep( 0., .16, min( e.x, e.y ) ); c *= uDim;
  float on = smoothstep( 0., 1., uOn ), slit = smoothstep( on * .5 + .002, on * .5 - .004, abs( u.y - .5 ) ); c = c * slit * ( 1. + ( 1. - on ) * 2.5 ) + uRed * exp( -abs( abs( u.y - .5 ) - on * .5 ) * 60. ) * ( 1. - on ) * step( .001, uOn ) * 3.;
  c += uRed * act * ( exp( -d * 260. ) * 5. + exp( -d * 22. ) * .55 ); float rl = fract( uRedK ); c += uRed * step( .001, uRedK ) * ( exp( -abs( u.y - ( 1. - rl ) ) * 320. ) * 3. + exp( -max( ( 1. - rl ) - u.y, 0. ) * 1e3 ) * 0. );
  c = tone( c * 1.22 ); gl_FragColor = vec4( c, uMir > .5 ? .42 * exp( vW.y * .16 ) : 1. ); }`;

export class Cinema {
  constructor(canvas, { calm = false, touch = false } = {}) {
    this.cv = canvas; this.calm = calm; this.touch = touch; const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', stencil: false }); r.outputColorSpace = THREE.LinearSRGBColorSpace; r.toneMapping = THREE.NoToneMapping; r.setClearColor(0x050001, 1); this.q = 1; this.slow = 0;
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(40, 1, .1, 120); this.pos = new THREE.Vector3(); this.at = new THREE.Vector3(); const V = (x) => ({ value: x });
    this.U = { uT: V(0), uKey: V(new THREE.Vector3()), uKeyB: V(new THREE.Vector3()), uRed: V(lin('#FF2413')), uSeat: V(new THREE.Vector3(0, 0, 25)), uSeatK: V(0), uLx: V(0), uAmb: V(new THREE.Vector3(.05, .018, .024)), uScan: V(-40), uLit: V(1), uName: V(1), uHouse: V(0), uScr: V(new THREE.Vector4(6, CY, 7, -6)) };
    this.S = { uA: V(null), uB: V(null), uFa: V(new THREE.Vector4(0, 0, 1, 1)), uFb: V(new THREE.Vector4(0, 0, 1, 1)), uMix: V(0), uOn: V(0), uRedK: V(0), uDim: V(1), uIris: V(new THREE.Texture()), uEye: V(1), uPup: V(.13), uAsp: V(1.74), uBlink: V(0), uLook: V(new THREE.Vector2()), uRed: this.U.uRed, uT: this.U.uT };
    this.K = { uOpen: V(0), uT: this.U.uT, uGust: V(0), uText: V(null), uBox: V(new THREE.Vector4(0, CY, 6, 2.2)), uTxt: V(0), uFront: V(0), uGlow: V(0), uRed: this.U.uRed, uKey: this.U.uKey };
    this.world = new THREE.Group(); this.stage = new THREE.Group(); this.scene.add(this.world, this.stage); this.mats = []; this.build();
  }
  mat(mir = 0, seats = false) { const m = new THREE.ShaderMaterial({ vertexShader: SOLID_V, fragmentShader: SOLID_F, uniforms: { ...this.U, uMir: { value: mir } }, transparent: !!mir, side: mir ? THREE.DoubleSide : THREE.FrontSide, defines: seats ? { SEATS: 1 } : {} }); return m; }
  build() {
    // ribs: the walls are almonds inside almonds, each with a line of light
    const rib = (z, k, w, d) => { const sh = new THREE.Shape(), hole = new THREE.Path(), N = 40, a = A * k, b = B * k, a2 = a + w * 2.1, b2 = b + w; const pt = (t, aa, bb, s) => { const x = lerp(-aa, aa, t); return [x, s * lid(x, aa, bb)]; }; for (let i = 0; i <= N; i++) { const p = pt(i / N, a2, b2, 1); i ? sh.lineTo(...p) : sh.moveTo(...p); } for (let i = N; i >= 0; i--) sh.lineTo(...pt(i / N, a2, b2, -1)); for (let i = 0; i <= N; i++) { const p = pt(i / N, a, b, 1); i ? hole.lineTo(...p) : hole.moveTo(...p); } for (let i = N; i >= 0; i--) hole.lineTo(...pt(i / N, a, b, -1)); sh.holes.push(hole); const g = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false }); g.translate(0, CY, z); return g; };
    const parts = [], lamps = []; for (let i = 0; i < 13; i++) { const z = 4.4 + i * 2.9, k = 1 + i * .07; parts.push(paint(rib(z, k, 1.3, 1.5), i % 2 ? '#4A0A17' : '#5E0D1D', .38)); lamps.push(paint(rib(z + 1.5, k * 1.003, .075, .05), '#FF4326', 0, 2)); } for (let i = 0; i < 3; i++) { const z = -5.2 + i * 2.6; parts.push(paint(rib(z, 1.03 + i * .02, 2.2, .5), '#3A0811', .4)); lamps.push(paint(rib(z + .5, 1.032 + i * .02, .06, .04), '#FF4326', 0, 2)); }
    // rounded wall behind the ribs so nothing leaks
    const shell = rib(-6, 2.05, 8, 54); parts.push(paint(shell, '#2A060E', .1));
    this.solid = mergeGeometries(parts); this.lamp = mergeGeometries(lamps); this.world.add(new THREE.Mesh(this.solid, this.mat())); const lm = new THREE.Mesh(this.lamp, this.mat()); this.world.add(lm);
    // stage and its edge
    const st = mergeGeometries([paint(rbox(44, 1.2, .3, .08).translate(0, -.62, 7.9), '#3A0812', .5), paint(new THREE.BoxGeometry(44, .07, .07).translate(0, -.06, 8.06), '#FF3218', 0, 2)]); this.world.add(new THREE.Mesh(st, this.mat()));
    // the wet stage floor: a mirror picture of what stands on it, under dark glass
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(44, 15).rotateX(-Math.PI / 2).translate(0, 0, .55), new THREE.ShaderMaterial({ transparent: true, uniforms: this.U, vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4( position, 1. ); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }', fragmentShader: `uniform vec3 uKey, uKeyB, uRed; uniform float uT, uName, uLit, uScan; varying vec3 vW; ${NOISE} ${OUT} void main(){ vec3 V = normalize( cameraPosition - vW ); float fr = pow( 1. - max( V.y, 0. ), 3. ); vec3 c = vec3( .035, .003, .007 ) + ( uKey + uKeyB ) * .05 * exp( -abs( vW.z + 5. ) * .22 ) + uRed * .05 * uName * exp( -abs( vW.z - 1.2 ) * .6 ); c = tone( c ) + ( h1( gl_FragCoord.xy ) - .5 ) * .014; gl_FragColor = vec4( c, mix( .80, .30, fr ) ); }` })); fl.renderOrder = -2; this.scene.add(fl);
    // the hall floor goes up in steps, with a red line on every step
    const hall = [], run = []; this.rows = 6; this.rowZ = (i) => 12.4 + i * 1.95; this.rowY = (i) => -1.2 + i * .34; for (let i = -1; i < this.rows + 12; i++) { const z = this.rowZ(i), y = this.rowY(Math.max(0, i)); hall.push(paint(new THREE.BoxGeometry(60, 3, 1.95).translate(0, y - 1.5, z), '#22040B', .06)); if (i > 0) [-2.15, 2.15].forEach((x) => run.push(paint(new THREE.BoxGeometry(.9, .03, .035).translate(x * 0 + (x < 0 ? -7.6 : 7.6), y + .005, z - .97), '#FF3218', 0, 2))); } this.world.add(new THREE.Mesh(mergeGeometries(hall), this.mat()), new THREE.Mesh(mergeGeometries(run), this.mat()));
    // seats
    const seat = mergeGeometries([paint(rbox(.92, 1.02, .24, .115, 3).rotateX(.13).translate(0, 1.02, .34), '#8E0F22', .16), paint(rbox(.80, .24, .72, .10, 3).translate(0, .50, -.06), '#9A1226', .16), paint(rbox(.13, .10, .74, .045).translate(-.53, .80, -.02), '#1B0408', .55), paint(rbox(.13, .10, .74, .045).translate(.53, .80, -.02), '#1B0408', .55), paint(rbox(.09, .8, .5, .03).translate(-.53, .38, .02), '#2A070D', .35), paint(rbox(.09, .8, .5, .03).translate(.53, .38, .02), '#2A070D', .35)]);
    const at = []; for (let i = 0; i < this.rows; i++) for (let s = -1; s <= 1; s++) { const n = s ? 7 : 13; for (let j = 0; j < n; j++) { const x = s ? s * (8.55 + j * 1.12) : (j - 6) * 1.12; if (Math.abs(x) > 14.5 + i * .4) continue; const hero = i === 5 && !s && j === 6; if (hero) this.U.uSeat.value.set(x, this.rowY(i), this.rowZ(i)); at.push(x, this.rowY(i), this.rowZ(i) + .05, -x * .012); } }
    const ig = new THREE.InstancedBufferGeometry(); for (const k in seat.attributes) ig.setAttribute(k, seat.attributes[k]); ig.setAttribute('aAt', new THREE.InstancedBufferAttribute(new Float32Array(at), 4)); ig.instanceCount = at.length / 4; const sm = new THREE.Mesh(ig, this.mat(0, true)); sm.frustumCulled = false; this.world.add(sm); this.seats = sm;
    // the card on the lit seat
    this.card = new THREE.Mesh(new THREE.PlaneGeometry(.80, .368), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0 })); const s = this.U.uSeat.value; this.card.position.set(s.x, s.y + 1.10, s.z + .555); this.card.rotation.x = .13; this.scene.add(this.card);
    // its cone of light
    this.cone = new THREE.Mesh(new THREE.CylinderGeometry(.18, 1.35, 9, 40, 1, true).translate(0, 4.5, 0), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uK: this.U.uSeatK, uT: this.U.uT }, vertexShader: 'varying vec3 vN, vV; varying float vY; void main(){ vec4 w = modelMatrix * vec4( position, 1. ); vN = normalize( mat3( modelMatrix ) * normal ); vV = normalize( cameraPosition - w.xyz ); vY = position.y / 9.; gl_Position = projectionMatrix * viewMatrix * w; }', fragmentShader: 'uniform float uK, uT; varying vec3 vN, vV; varying float vY; void main(){ float f = pow( abs( dot( normalize( vN ), normalize( vV ) ) ), 2.2 ); gl_FragColor = vec4( vec3( 1., .86, .68 ) * f * uK * .17 * smoothstep( 0., .1, vY ) * ( 1.1 - vY * .75 ), 1. ); }' })); this.cone.position.copy(s); this.scene.add(this.cone);
    // velvet: two halves, cut by the red line
    const vg = new THREE.PlaneGeometry(2, 1, this.touch ? 260 : 380, this.touch ? 26 : 40); { const p = vg.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) * 19.5, p.getY(i) + .5, 0); } this.velvet = [1, -1].map((u) => { const m = new THREE.Mesh(vg, new THREE.ShaderMaterial({ vertexShader: VELVET_V, fragmentShader: VELVET_F, uniforms: { ...this.K, uUp: { value: u } }, side: THREE.DoubleSide })); m.position.z = 3.4; m.frustumCulled = false; this.scene.add(m); return m; });
    // the red line itself
    this.line = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: { uK: { value: 0 }, uW: { value: 0 }, uRed: this.U.uRed }, vertexShader: 'varying vec2 vU; void main(){ vU = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4( position.x * 20., position.y * 1.6, 0., 1. ); }', fragmentShader: 'uniform float uK, uW; uniform vec3 uRed; varying vec2 vU; void main(){ float x = abs( vU.x ), m = smoothstep( uW, uW - .04, x ), y = abs( vU.y ) * 1.6; vec3 c = ( vec3( 1., .55, .42 ) * smoothstep( .030, .012, y ) + uRed * ( exp( -y * 16. ) * .9 + exp( -y * 3.6 ) * .22 ) ) * m * uK; gl_FragColor = vec4( c, 1. ); }' })); this.line.position.set(0, CY, 4.6); this.line.renderOrder = 9; this.scene.add(this.line);
    // dust in the light, and the beam of the projector
    const N = this.touch ? 260 : 520, dp = new Float32Array(N * 3), ds = new Float32Array(N); for (let i = 0; i < N; i++) { dp.set([(Math.random() - .5) * 30, Math.random() * 13, -4 + Math.random() * 36], i * 3); ds[i] = Math.random(); } const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dp, 3)); dg.setAttribute('aS', new THREE.BufferAttribute(ds, 1));
    this.dust = new THREE.Points(dg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: this.U.uT, uKey: this.U.uKey, uK: { value: 0 }, uPx: { value: 1 } }, vertexShader: 'attribute float aS; uniform float uT, uPx; varying float vA; void main(){ vec3 p = position; p.x += sin( uT * .13 + aS * 40. ) * .9; p.y = mod( p.y - uT * ( .05 + aS * .09 ), 13. ); p.z += cos( uT * .1 + aS * 70. ) * .6; vec4 m = viewMatrix * vec4( p, 1. ); vA = ( .3 + .7 * abs( sin( uT * ( .4 + aS ) + aS * 90. ) ) ) * smoothstep( .6, 2.5, -m.z ); gl_PointSize = uPx * ( .5 + aS ) * 26. / max( -m.z, .6 ); gl_Position = projectionMatrix * m; }', fragmentShader: 'uniform vec3 uKey; uniform float uK; varying float vA; void main(){ float d = length( gl_PointCoord - .5 ); gl_FragColor = vec4( ( uKey * .7 + vec3( .16, .09, .07 ) ) * smoothstep( .5, .05, d ) * vA * uK, 1. ); }' })); this.dust.frustumCulled = false; this.scene.add(this.dust);
    this.beam = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uK: { value: 0 }, uT: this.U.uT, uKey: this.U.uKey }, vertexShader: 'attribute vec2 aQ; varying vec2 vQ; varying vec3 vW; void main(){ vQ = aQ; vec4 w = modelMatrix * vec4( position, 1. ); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }', fragmentShader: `uniform float uK, uT; uniform vec3 uKey; varying vec2 vQ; varying vec3 vW; ${NOISE} void main(){ float n = vn( vec2( vQ.x * 9., vQ.y * 2. - uT * .12 ) ) * .6 + vn( vec2( vQ.x * 23., uT * .3 ) ) * .4; gl_FragColor = vec4( ( uKey * .5 + vec3( .10, .08, .07 ) ) * uK * n * smoothstep( 1., .55, vQ.y ) * smoothstep( 0., .08, vQ.y ) * .34, 1. ); }` })); this.beam.frustumCulled = false; this.scene.add(this.beam);
    this.screen = new THREE.Group(); this.scene.add(this.screen);
  }
  /** landscape: a wide screen. Upright phones: a tall one, like the phone in your hand. */
  shape(portrait) {
    if (this.portrait === portrait) return; this.portrait = portrait; const h = portrait ? 12.6 : 9.3, w = portrait ? 7.0 : 16.2, y = portrait ? 6.9 : 6.35, z = -6, bend = portrait ? 0 : .9; this.sc = { w, h, y, z }; this.S.uAsp.value = w / h; this.U.uScr.value.set(w / 2, y, h, z); this.screen.clear(); this.screen.traverse((m) => m.geometry?.dispose());
    const g = new THREE.PlaneGeometry(w, h, 32, 1); { const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, bend * Math.pow(p.getX(i) / (w / 2), 2)); } const v = 'uniform float uMir; varying vec2 vU; varying vec3 vW; void main(){ vU = uv; vec4 w = modelMatrix * vec4( position, 1. ); if ( uMir > .5 ) w.y = -w.y; vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }';
    const mk = (m) => { const s = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: v, fragmentShader: SCREEN_F, uniforms: { ...this.S, uMir: { value: m } }, side: THREE.DoubleSide, transparent: !!m })); s.position.set(0, y, z); if (m) s.renderOrder = -4; this.screen.add(s); }; mk(0); mk(1);
    const fr = mergeGeometries([paint(rbox(w + .5, .16, .5, .06).translate(0, y + h / 2 + .1, z + .35), '#120206', .6), paint(rbox(w + .5, .16, .5, .06).translate(0, y - h / 2 - .1, z + .35), '#120206', .6), paint(new THREE.PlaneGeometry(60, 30).translate(0, 8, z - .4), '#1A0309', .05)]); this.screen.add(new THREE.Mesh(fr, this.mat()));
    const o = [0, 12.5, 40], P = [], Q = [], I = []; for (let k = 0; k < 4; k++) { const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]], a = c[k], b = c[(k + 1) % 4], n = P.length / 3; P.push(...o, a[0] * w / 2, y + a[1] * h / 2, z, b[0] * w / 2, y + b[1] * h / 2, z); Q.push(k + .5, 1, k, 0, k + 1, 0); I.push(n, n + 1, n + 2); } const bg = this.beam.geometry; bg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); bg.setAttribute('aQ', new THREE.Float32BufferAttribute(Q, 2)); bg.setIndex(I);
  }
  setName(name) {
    if (this.nameKey === name + this.portrait) return; this.nameKey = name + this.portrait; this.stage.traverse((m) => m.geometry?.dispose()); this.stage.clear(); const L = letters(name, this.portrait ? 7.6 : 13.4, this.portrait ? 6.4 : 4.4); this.nm = L; if (!L) return; const zs = .4;
    const pl = paint(rbox(Math.max(L.w + 1.6, 4), .22, L.dep + 1.1, .06).translate(0, .11, 0), '#260409', .7), ln = paint(new THREE.BoxGeometry(Math.max(L.w + 1.5, 3.9), .05, .05).translate(0, .15, L.dep / 2 + .57), '#FF3218', 0, 2), g = mergeGeometries([L.g.translate(0, .22, 0), pl, ln, ...(L.plain ? L.cuts.map(([w, y]) => paint(new THREE.BoxGeometry(w - .06, 13 * L.s, L.dep * .55).translate(0, y + .22, -.05), '#FF2A14', 0, 2)) : [])]);
    [0, 1].forEach((m) => { const q = new THREE.Mesh(g, this.mat(m)); q.position.z = zs; if (m) q.renderOrder = -3; this.stage.add(q); });
  }
  title(draw) { const c = document.createElement('canvas'); c.width = 2048; c.height = 1024; draw(c.getContext('2d'), 2048, 1024); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4; this.K.uText.value?.dispose(); this.K.uText.value = t; }
  tag(draw) { const c = document.createElement('canvas'); c.width = 740; c.height = 340; draw(c.getContext('2d'), 740, 340); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4; this.card.material.map = t; this.card.material.needsUpdate = true; }
  /** A picture for the screen: its texture, and the colours it throws into the room, from top to bottom. */
  picture(img, focus = .5) {
    const t = new THREE.Texture(img); t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true; const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height, N = 32, c = document.createElement('canvas'); c.width = 4; c.height = N; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, 4, N); const d = x.getImageData(0, 0, 4, N).data, col = [];
    for (let j = 0; j < N; j++) { let r = 0, g = 0, b = 0; for (let i = 0; i < 4; i++) { const k = (j * 4 + i) * 4; r += (d[k] / 255) ** 2.2; g += (d[k + 1] / 255) ** 2.2; b += (d[k + 2] / 255) ** 2.2; } r /= 4; g /= 4; b /= 4; const l = r * .25 + g * .6 + b * .15, S = 1.9; col.push([Math.max(0, l + (r - l) * S), Math.max(0, l + (g - l) * S), Math.max(0, l + (b - l) * S)]); } this.r.initTexture(t); return { t, a: w / h, col, focus };
  }
  /** Where on a picture the screen looks: cover for short pictures, a slow scroll for tall ones. */
  frame(p, k, zoom, out) { const a = this.sc.w / this.sc.h; let w = 1, h = p.a / a; if (h > 1) { w = 1 / h; h = 1; } w /= zoom; h /= zoom; const x = cl(p.focus - w / 2, 0, 1 - w), tall = 1 - h, y = p.a < 1.2 || tall > .3 ? tall * (1 - k) : tall / 2; out.set(x, y, w, h); return 1 - (y + h / 2); }
  glow(p, y, half) { const at = (v) => { const i = cl(v, 0, .999) * p.col.length, a = Math.floor(i), b = Math.min(p.col.length - 1, a + 1), f = i - a; return p.col[a].map((q, n) => lerp(q, p.col[b][n], f)); }; return [at(y - half), at(y + half)]; }
  size(w, h) { this.w = w; this.h = h; const d = Math.min(devicePixelRatio || 1, this.touch ? 1.75 : 1.5, Math.sqrt(3.2e6 / (w * h))) * this.q; const [a, b] = this.ext || [0, 0]; this.r.setPixelRatio(d); this.r.setSize(w, h + a + b, false); this.cam.aspect = w / h; if (a + b) this.cam.setViewOffset(w, h, 0, -a, w, h + a + b); else if (this.cam.view) this.cam.clearViewOffset(); this.shape(w / h < .82); this.dust.material.uniforms.uPx.value = d; }
  pace(dt) { this.n = (this.n || 0) + 1; if (this.n < 90 || dt > .058 || window.__hq) return; if (dt > .026) { this.slow++; this.good = 0; } else { this.slow = Math.max(0, this.slow - .6); this.good = dt < .0185 ? (this.good || 0) + 1 : 0; } if (this.slow > 50 && this.q > .6) { this.slow = 0; this.good = -900; this.q = Math.max(.6, this.q * .86); this.size(this.w, this.h); } else if (this.good > 420 && this.q < 1) { this.good = 0; this.q = Math.min(1, this.q * 1.1); this.size(this.w, this.h); } }
  draw() { this.r.render(this.scene, this.cam); }
  end() { this.r.dispose(); this.r.forceContextLoss?.(); }
}
export { CY };

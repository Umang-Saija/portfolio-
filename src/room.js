// the portrait room: wall, name, portrait, red line and the ink reveal, all in one picture
import { THREE } from './live.js';
import { Pane } from './hub.js';
const VS = 'void main(){ gl_Position = vec4( position.xy, 0., 1. ); }';
const FS = `uniform vec2 R; uniform float D, z, on, by, fl, T, nk, side; uniform vec4 P; uniform vec2 m, e; uniform sampler2D tm, tr, ts, tn; uniform vec3 b[10];
const vec3 RED = vec3( 1.0000, 0.9216, 0.8388 ), DEEP = vec3( 0.9047, 0.7758, 0.6584 ), BONE = vec3( 0.7835, 0.0097, 0.0030 ), INK = vec3( 1.0000, 0.9216, 0.8388 ), DARK = vec3( 0.0232, 0.0015, 0.0024 );
float h( vec2 p ){ return fract( sin( dot( p, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ); }
void main(){
  vec2 s = vec2( gl_FragCoord.x, R.y * D - gl_FragCoord.y ) / D, p = ( s - e ) / z + e, q = p / R, c = vec2( side, .5 );
  float pool = exp( -( pow( abs( ( q.x - side ) / .42 ), 2. ) + pow( abs( ( q.y - .36 ) / .55 ), 2. ) ) ) * fl;
  vec3 col = mix( DEEP * ( .82 + .18 * fl ), RED, pool ); col *= 1. - .16 * pow( clamp( ( q.y - .62 ) / .38, 0., 1. ), 1.4 );
  // portrait with a little real depth
  vec2 u = ( p - P.xy ) / P.zw; vec2 hd = ( u - vec2( .4946, .345 ) ) / vec2( .150, .300 ); float r2 = dot( hd, hd ), nz = sqrt( clamp( 1. - r2, 0., 1. ) ); float dp = nz * .9 + smoothstep( .55, .9, u.y ) * .35;
  vec2 v = u - m * vec2( .0090, .0050 ) * dp - m * vec2( .0035, .0015 );
  float in01 = step( 0., v.x ) * step( v.x, 1. ) * step( 0., v.y ) * step( v.y, 1.02 ); vec4 t = texture2D( tm, clamp( v, .001, .999 ) ); float a = t.a * in01 * mix( 1., 1. - smoothstep( .74, .99, u.y ), step( P.y + P.w, R.y - 4. ) );
  vec2 g = vec2( 130. + 2800. * u.x + 900. - 178. + m.x * 46., 480. + 2000. * u.y + 600. - 83. + m.y * 26. ) / vec2( 4848., 4368. ); float sh = texture2D( ts, clamp( g, 0., 1. ) ).r;
  float nm = texture2D( tn, clamp( q + m * vec2( .0045, .003 ), 0., 1. ) ).r * nk; 
  vec3 wall = col * ( 1. - .34 * sh * fl ); wall = mix( wall, BONE, nm );
  float bw = pow( t.r, 2.2 ), alb = pow( t.g, 2.2 ) * 2.2; vec2 rm = texture2D( tr, clamp( v, .001, .999 ) ).rg;
  vec3 man = vec3( bw ) * ( .16 + .84 * fl ) + RED * .030 * exp( -bw * 9. ) * fl + DEEP * ( rm.x * .10 + rm.y * .22 ) * fl;
  // the red line of light
  float bend = ( t.b * 32. - 16. ) / 800., dl = abs( v.y - ( by + bend - ( v.x - .4946 ) * .0112 ) ), hw = .0206, k = 1. - smoothstep( hw * .93, hw * 1.07, dl ), core = exp( -pow( abs( dl / ( hw * .55 ) ), 2. ) ), ends = smoothstep( .385, .41, v.x ) * ( 1. - smoothstep( .582, .606, v.x ) );
  float r = k * alb * ( 1.05 + .45 * core ) * 2.5 * on * ends, sp = ( exp( -dl / hw * .55 ) * .20 + exp( -dl / hw * .16 ) * .05 ) * on * ends, rt = r + sp * ( .35 + 1.2 * alb ), rr = 1. - exp( -rt * 1.6 ), ht = pow( clamp( ( rt - 2.2 ) / 3., 0., 1. ), 1.5 );
  man = man * ( 1. - k * .96 * on * ends ) + vec3( rr * 1.05, rr * .006 + ht * .28, rr * .012 + ht * .20 );
  col = mix( wall, man, a );
  // ink: what is under the pointer turns into an engraving
  float f = 0.; for ( int i = 0; i < 10; i++ ){ vec2 d = p - b[ i ].xy; f += b[ i ].z * b[ i ].z / ( dot( d, d ) + 1. ); }
  f += ( sin( p.x * .021 + T * 1.3 ) + sin( p.y * .026 - T * 1.1 ) + sin( ( p.x + p.y ) * .013 + T * .8 ) ) * .055 * step( .2, f );
  float w = fwidthless( f );
  if ( f > .80 ){ float md = smoothstep( .985, 1.015, f );
    float lum = clamp( pow( t.r, .85 ) * 1.22, 0., 1. ), per = P.w / 176., y = p.y + ( nz * 3.4 - lum * .9 ) * per * a, ph = abs( fract( y / per ) - .5 ) * 2., th = mix( .05, .95, smoothstep( .04, .86, lum ) ); float ln = 1. - smoothstep( th - .16, th + .16, ph );
    vec3 paper = DARK; float wl = 1. - smoothstep( .16, .34, ph ); vec3 ink = mix( mix( paper, BONE, wl * .85 ), RED, nm ); vec3 face = mix( paper, INK, ln ); face = mix( face, mix( vec3( 1., .03, .015 ), vec3( .35, .0, .0 ), ln * .75 ), k * ends * on ); ink = mix( ink, face, a );
    col = mix( col, ink, md ); }
  col = pow( clamp( col, 0., 1. ), vec3( 1. / 2.2 ) ); col += ( h( floor( s * D ) + fract( T ) * 61. ) - .5 ) * .030; gl_FragColor = vec4( col, 1. ); }`.replace('  float w = fwidthless( f );\n', '');
const raw = (t) => { t.flipY = false; t.premultiplyAlpha = false; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.LinearFilter; t.colorSpace = THREE.NoColorSpace; return t; };
export class Room {
  constructor(cv, src, done) {
    this.p = new Pane(cv, 1.35); this.n = 0; this.b = Array.from({ length: 10 }, () => new THREE.Vector3(-999, -999, 0)); const v = (x) => ({ value: x });
    this.U = { R: v(new THREE.Vector2()), D: v(1), z: v(1), on: v(1), by: v(.3445), fl: v(1), T: v(0), nk: v(0), side: v(.5), P: v(new THREE.Vector4()), m: v(new THREE.Vector2()), e: v(new THREE.Vector2()), b: v(this.b), tm: v(null), tr: v(null), ts: v(null), tn: v(null) };
    this.scene = new THREE.Scene(); this.cam = new THREE.Camera(); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: this.U, vertexShader: VS, fragmentShader: FS, depthTest: false, depthWrite: false })); m.frustumCulled = false; this.scene.add(m);
    src.forEach((s, i) => { const im = new Image(); im.onload = async () => { let b = im; try { b = await createImageBitmap(im, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); } catch (e) {} const t = raw(new THREE.Texture(b)); t.needsUpdate = true; this.U[['tm', 'tr', 'ts'][i]].value = t; if (++this.n === 3) done && done(); }; im.src = s; });
  }
  // names: [[text, x, baseline, size, align]]
  size(W, H, names, o) { this.W = W; this.H = H; this.p.size(W, H); this.o = o; const h = o.h, w = h * 1.4; this.P = [o.x - w * .4946, o.y - h * .3445, w, h];
    const k = document.createElement('canvas'), f = Math.min(2, 2600 / W); k.width = Math.round(W * f); k.height = Math.round(H * f); const c = k.getContext('2d'); c.fillStyle = '#000'; c.fillRect(0, 0, k.width, k.height); c.fillStyle = '#fff'; c.scale(f, f); c.textBaseline = 'alphabetic'; for (const [t, x, y, s, al] of names) { c.font = `800 ${s}px Saija, Zal, "Arial Black", sans-serif`; if ('letterSpacing' in c) c.letterSpacing = -.058 * s + 'px'; c.textAlign = al; c.fillText(t, al === 'right' ? x - .058 * s : x, y); }
    if (this.U.tn.value) this.U.tn.value.dispose(); this.U.tn.value = raw(new THREE.CanvasTexture(k)); }
  draw(s) { if (this.n < 3 || !this.W) return; const U = this.U; U.R.value.set(this.W, this.H); U.D.value = this.p.H / this.H; for (const [k, v] of [['z', s.z], ['on', s.on], ['by', .3445 + (s.by || 0)], ['fl', s.fl], ['T', s.T % 1000], ['nk', s.nk], ['side', this.o.x / this.W]]) U[k].value = v; U.P.value.set(...this.P); U.m.value.set(s.mx, s.my); U.e.value.set(this.o.x, this.o.y); this.p.one(this.scene, this.cam); }
}

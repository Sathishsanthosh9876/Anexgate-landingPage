'use client';

import React, { useEffect, useRef } from 'react';
import '@/app/anexgate-100.css';
import { HERO_BG_PRESETS, type HeroBgPresetId } from '@/components/hero/heroBgPresets';

const PRE = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform float t,kd;uniform vec2 r;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.+7.;a*=.5;}return s;}
vec3 pl(float x){return .5+.5*cos(6.283*(x+vec3(0.,.33,.67)));}
mat2 R(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
float rb(vec2 p,float o){float y=p.y+.25*sin(p.x*2.+t*.5+o*3.)+.1*sin(p.x*5.-t+o*5.);return .012/(abs(y)+.002);}
`;

const SHADERS = [
  `vec2 q=p*3.;for(int i=1;i<5;i++){q+=.5/float(i)*sin(q.yx*float(i)*1.5+t*.6+float(i));}float v=.5+.5*sin(q.x+q.y+t*.4);c=mix(vec3(.03,.05,.1),vec3(.8,.88,1.),pow(v,3.))+vec3(.35,.1,.6)*pow(1.-v,6.);`,
  `float v=sin(p.x*5.5+t*.85)+sin(p.y*6.5-t*1.1)+sin((p.x+p.y)*4.5+t*.6)+sin(length(p)*8.-t*1.6);float w=.5+.5*sin(v);vec3 db=vec3(.10,.24,.64);vec3 pr=vec3(.48,.22,.78);vec3 rd=vec3(.84,.18,.34);vec3 wh=vec3(.97,.98,1.);vec3 band=w<.5?mix(db,pr,w*2.):mix(pr,rd,(w-.5)*2.);c=mix(wh,band,.52+.28*(.5+.5*cos(v*.8)));`,
  `float y=p.y+.15*sin(p.x*3.+t*.5)+.2*fb(vec2(p.x*2.,t*.2));float a=smoothstep(.5,0.,abs(y));c=vec3(.01,.02,.06)+a*mix(vec3(.1,1.,.6),vec3(.5,.3,1.),clamp(u.x+.3*sin(t*.3),0.,1.));`,
  `float a=atan(p.y,p.x),d=length(p);float z=1./(d+.01);c=pl(z*.3-t*.4+a*.1)*smoothstep(0.,.5,d)*(.5+.5*sin(a*8.+z*3.-t*2.));`,
  `vec2 q=p*5.+t*.2;vec2 g=floor(q),f=fract(q);float d=9.;for(int j=-1;j<=1;j++){for(int i=-1;i<=1;i++){vec2 o=vec2(float(i),float(j));vec2 rr=o+.5+.5*sin(t+6.283*vec2(h(g+o),h(g+o+9.)))-f;d=min(d,dot(rr,rr));}}c=pl(d+t*.1)*smoothstep(.3,0.,d)*1.2+.03;`,
  `vec2 z=p*2.;vec2 k=.7885*vec2(cos(t*.3),sin(t*.3));float s=0.;for(int i=0;i<40;i++){z=vec2(z.x*z.x-z.y*z.y,2.*z.x*z.y)+k;if(dot(z,z)>4.)break;s+=1.;}c=pl(s/20.+t*.05)*(s/40.);`,
  `float v=0.;for(int i=1;i<5;i++){v+=sin(p.x*float(i)*2.+t*.3*float(i)+sin(p.y*3.+t*.2)*2.)/float(i);}c=mix(vec3(.9,.94,1.),vec3(.75,.7,1.),.5+.4*v);c+=.15*pow(.5+.5*sin(v*4.),8.);`,
  `float v=fb(p*2.+t*.1);c=mix(pl(v*2.+p.x*.5+t*.05),vec3(1.),.6);`,
  `vec2 q=p*2.;q+=fb(q+t*.1);q+=fb(q*2.-t*.1);c=mix(vec3(.96,.97,1.),vec3(.25,.4,.95),smoothstep(.3,.7,fb(q)));c=mix(c,vec3(1.,.8,.9),.3*fb(q*2.));`,
  `vec3 q=vec3(p*6.,t*.5);float gg=abs(dot(sin(q),cos(q.yzx)));c=vec3(0.,.8,1.)*smoothstep(.15,0.,gg)+vec3(.02,.03,.08);`,
  `vec2 q=p*6.;vec2 s=vec2(1.,1.732);vec2 a=mod(q,s)-s*.5,b=mod(q+s*.5,s)-s*.5;vec2 gv=dot(a,a)<dot(b,b)?a:b;vec2 id=q-gv;float e=max(abs(gv.x)*.866+abs(gv.y)*.5,abs(gv.y));float w=.5+.5*sin(length(id)*.6-t*2.);c=vec3(0.,.5,1.)*smoothstep(.42,.5,e)*w*2.+vec3(.02,.03,.07)+vec3(.1,.3,.6)*(1.-e)*w*.3;`,
  `float d=length(p);float w=sin(d*30.-t*4.)*exp(-d*2.);c=vec3(0.,.6,.9)*smoothstep(.6,1.,w)+vec3(0.,.02,.05)+vec3(0.,.3,.5)*exp(-d*3.)*.5;`,
  `vec2 q=p;q.x+=.3*fb(vec2(q.y*3.,t*.8))-.15;float d=abs(q.x);c=vec3(.5,.7,1.)*.012/(d+.002)+vec3(.02,.01,.06);c=min(c,vec3(1.5));`,
  `float s=0.;for(int i=0;i<6;i++){float f=float(i);vec2 o=vec2(sin(t*.3+f*2.1)*.6,sin(t*.4+f*1.7)*.4);s+=.03/dot(p-o,p-o);}c=mix(vec3(.1,0.,.2),vec3(1.,.4,.5),smoothstep(.8,1.4,s));c+=vec3(1.,.8,.3)*smoothstep(1.6,2.5,s);`,
  `c=vec3(rb(p,0.),rb(p,.15),rb(p,.3))*vec3(1.,.8,1.2);c=min(c,vec3(1.5));`,
  `vec2 q=p*40.;vec2 g=floor(q);float s=step(.985,h(g))*pow(.5+.5*sin(t*2.+h(g+3.)*30.),3.)*smoothstep(.5,0.,length(fract(q)-.5));c=pl(fb(p*2.)+.5)*.3*fb(p*3.-t*.03)+vec3(s);`,
  `vec2 q=vec2(floor(p.x*40.),p.y*3.);float f=fract(q.y+t*(.3+h(vec2(q.x,0.))));float gg=pow(1.-f,4.)*step(.5,h(vec2(q.x,1.)));c=vec3(.1,1.,.5)*gg*step(.15,fract(p.x*40.))+vec3(0.,.02,.01);`,
  `c=vec3(.93,.95,1.);for(int i=0;i<12;i++){float f=float(i);vec2 o=vec2(sin(f*5.1+t*.1)*.9,sin(f*3.7+t*.13)*.5);c+=(pl(f*.1)-.5)*.4*smoothstep(.12,.1,length(p-o));}`,
  `vec2 q=p*4.;float v=0.;for(int i=0;i<3;i++){q+=vec2(sin(q.y+t*.5),cos(q.x+t*.4))*.6;v+=abs(sin(q.x)*cos(q.y));}c=mix(vec3(.7,.9,1.),vec3(.88,.96,1.),.3)+vec3(.3)*pow(v/3.,3.)*1.5;`,
  `float y=p.y+.15;c=mix(vec3(.02,0.,.08),vec3(.5,.1,.5),smoothstep(.5,-.1,y));if(y<0.){float z=.3/-y;vec2 q=vec2(p.x*z,z+t*1.5);float ln=min(abs(fract(q.x)-.5),abs(fract(q.y)-.5));c=vec3(.04,0.,.1)+vec3(1.,.2,.9)*smoothstep(.04,0.,ln)*min(1.,2./z);}`,
  `float d=length(p),a=atan(p.y,p.x);float ring=.02/(abs(d-.3-.02*sin(a*5.+t))+.002);c=vec3(1.,.6,.2)*ring*(.5+.5*sin(a*3.-t*2.))+vec3(.5,.7,1.)*.01/(abs(d-.2)+.002);c*=smoothstep(.17,.2,d);c+=fb(p*3.+t*.05)*.05;c=min(c,vec3(2.));`,
  `vec2 q=p*3.;for(int i=1;i<5;i++){q+=.6/float(i)*sin(q.yx*float(i)+t*.4);}float v=.5+.5*sin(q.x*1.2+q.y);c=mix(vec3(.08,.04,0.),vec3(1.,.75,.3),pow(v,2.5))+vec3(1.,.9,.6)*pow(v,12.);`,
  `vec2 q=p*2.;float f=fb(q+fb(q+t*.15)+t*.1);c=mix(vec3(.02,.03,.08),vec3(.3,.5,.9),f*f*2.)+vec3(.6,.3,1.)*pow(f,5.)*2.;`,
  `float a=atan(p.y,p.x),d=length(p);a=abs(mod(a,1.0472)-.5236);vec2 q=d*vec2(cos(a),sin(a));c=pl(fb(q*3.+t*.2)*2.+d)*.9;`,
  `vec2 q=p*8.;vec2 g=floor(q);float hh=h(g);vec2 f=fract(q)-.5;float l=hh>.5?abs(f.x):abs(f.y);float on=smoothstep(.05,0.,l)*step(.4,h(g+7.));float pulse=pow(.5+.5*sin(t*2.+hh*20.),6.);c=vec3(0.,.03,.05)+vec3(0.,.8,.9)*on*(.3+pulse);`,
  `float d=length(p),a=atan(p.y,p.x)+d*6.-t*.3;float arms=pow(.5+.5*cos(a*2.),3.);c=vec3(.02,.02,.06)+(vec3(.6,.7,1.)*arms+vec3(1.,.6,.3)*exp(-d*6.))*exp(-d*2.5)*fb(p*6.+3.)*2.;c+=exp(-d*14.);`,
  `vec2 q=p*3.;q.y-=t*.6;float f=fb(q);float gg=smoothstep(.5,.9,f)*smoothstep(-.6,.5,-p.y);c=mix(vec3(.04,0.,0.),vec3(1.,.4,0.),gg)+vec3(1.,.7,.2)*pow(gg,3.);`,
  `float ray=pow(.5+.5*sin(p.x*8.+sin(p.y*2.+t*.5)*2.+t*.3),4.)*smoothstep(-.5,.5,p.y);c=mix(vec3(0.,.08,.15),vec3(0.,.35,.45),u.y)+vec3(.3,.8,.9)*ray*.3;`,
  `float a=sin(length(p-vec2(sin(t*.3)*.3,0.))*80.),b=sin(length(p+vec2(sin(t*.3)*.3,0.))*80.);c=vec3(.97,.98,1.)-vec3(.5,.2,0.)*(.5+.5*a*b)*.6;`,
  `vec2 q=p*6.+vec2(t*.2,0.);vec2 g=floor(q),f=fract(q);if(h(g)>.5)f.x=1.-f.x;float l=min(abs(length(f)-.5),abs(length(f-1.)-.5));c=pl(g.x*.05+t*.1)*smoothstep(.08,.03,l)+.03;`,
  `vec2 q=p;vec3 a=vec3(0.);for(int i=0;i<8;i++){float f=float(i);q=R(.15*sin(t*.3)+.1)*q;float s=.1+f*.12+fract(t*.2)*.12;float d=max(abs(q.x),abs(q.y))-s;a+=pl(f*.1+t*.1)*smoothstep(.01,0.,abs(d))*(1.-f/8.);}c=a;`,
  `vec2 q=p*20.;vec2 g=floor(q);float w=sin(length(g)*.5-t*2.)*.5+.5;float dd=length(fract(q)-.5);c=pl(w+.5)*smoothstep(.4*w+.1,.05,dd)+.02;`,
  `vec2 q=abs(fract(p*10.)-.5);float gl=smoothstep(.03,0.,min(q.x,q.y));float sc=smoothstep(.2,0.,abs(p.y-.6*sin(t)));c=vec3(0.,.05,.1)+vec3(0.,.7,1.)*gl*(.15+sc*2.)+vec3(0.,.5,.8)*sc*.15;`,
  `c=vec3(.96);for(int i=0;i<5;i++){float f=float(i);vec2 o=.6*vec2(sin(t*.2+f*1.3),cos(t*.23+f*1.9));c+=(pl(f*.2)-.5)*.35*exp(-3.*dot(p-o,p-o));}`,
  `float b=floor(p.y*20.+floor(t*8.)*3.);float s=step(.9,h(vec2(b,floor(t*8.))))*.1;float v=fb(p*3.+t*.1);c=vec3(.02,0.,.06)+pl(v+.2)*.4*v;c.r+=step(.5,h(vec2(b,3.)))*s;c.b+=s;c*=.8+.2*sin(gl_FragCoord.y*3.);`,
  `float a=atan(p.y,p.x);float v=pow(.5+.5*sin(a*6.+t*.5+sin(length(p)*4.)),6.);c=pl(a/6.283+t*.05)*v+.02;`,
  `float v=0.;for(int i=0;i<3;i++){float f=float(i);vec2 o=.5*vec2(sin(t*.3+f*2.),cos(t*.37+f*1.3));v+=sin(length(p-o)*25.-t*3.)/(1.+length(p-o)*6.);}c=vec3(.8,.92,1.)+vec3(.2)*v*.5+pow(max(v,0.),3.)*.3;`,
  `vec2 q=p*5.;vec2 g=floor(q),f=fract(q);float k=h(g);float s=abs(f.x-.5)+abs(f.y-.5);c=mix(vec3(.85,.9,1.),vec3(1.),k)*(.85+.15*sin(t+k*20.));c+=vec3(.3)*smoothstep(.03,0.,abs(s-.5))+(pl(k)-.5)*.08;`,
  `float v=fb(p*3.+vec2(0.,-t*.3));float gg=abs(sin(v*12.+t));c=vec3(0.,.02,.08)+vec3(.2,.5,1.)*smoothstep(.1,0.,gg)+vec3(.6,.2,1.)*smoothstep(.04,0.,gg);`,
  `float v=fb(p*2.5+t*.05)*12.;float l=smoothstep(.1,0.,abs(fract(v)-.5)-.4);c=mix(vec3(.99,.97,.93),vec3(.85,.6,.2),l);`,
  `c=vec3(.01,.01,.05);for(int i=0;i<10;i++){float f=float(i);vec2 o=.7*vec2(sin(t*.5+f*3.),sin(t*.3+f*1.7));c+=pl(f*.1)*.004/(dot(p-o,p-o)+.0005);}`,
  `c=mix(pl(p.x*.4+p.y*.2+t*.05),vec3(1.),.6);c+=.05*sin(p.x*3.+t);`,
  `float v=sin(p.x*3.+t*.4+sin(p.y*2.+t*.3)*2.);c=mix(vec3(.9,.97,1.),vec3(1.,.9,.97),.5+.5*v);c-=.1*smoothstep(.3,0.,abs(p.y+.2*v));`,
  `vec2 g=floor(p*18.);c=pl(h(g)+t*.05)*pow(.5+.5*sin(t*1.5+h(g)*6.28),3.)*.8;`,
  `float w=p.x*3.+.3*sin(p.y*3.+t);float d=abs(fract(w)-.5);c=vec3(0.,.02,.05)+pl(floor(w)*.2)*smoothstep(.12,0.,d)*.9;`,
];

export default function HeroLogoWaveBg({ preset }: { preset: HeroBgPresetId }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const meta = HERO_BG_PRESETS[preset - 1] || HERO_BG_PRESETS[0];

  // Track pointer for Cursor Glow / Cursor Spotlight CSS presets
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!wrapRef.current) return;
      const rect = wrapRef.current.getBoundingClientRect();
      wrapRef.current.style.setProperty('--x', `${e.clientX - rect.left}px`);
      wrapRef.current.style.setProperty('--y', `${e.clientY - rect.top}px`);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // WebGL renderer for presets 1..45 (when !meta.cssClass)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || meta.cssClass) return;

    const gl = canvas.getContext('webgl');
    if (!gl) return;

    const shaderIdx = preset - 1;
    const fragBody = SHADERS[shaderIdx];
    if (!fragBody) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}');
    const fs = compile(
      gl.FRAGMENT_SHADER,
      `${PRE}void main(){vec2 u=gl_FragCoord.xy/r;vec2 p=(gl_FragCoord.xy-.5*r)/r.y;vec3 c=vec3(0.);${fragBody}if(kd>.5){float m=max(c.r,max(c.g,c.b));vec3 hu=c/(m+.001);c=mix(vec3(.96,.97,1.),hu*.75+.25,clamp(m*1.1,0.,1.)*.8);}gl_FragColor=vec4(c,1.);}`
    );
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.bindAttribLocation(prog, 0, 'a');
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const ut = gl.getUniformLocation(prog, 't');
    const ur = gl.getUniformLocation(prog, 'r');
    const uk = gl.getUniformLocation(prog, 'kd');

    const resize = () => {
      const w = Math.ceil((canvas.offsetWidth || window.innerWidth) * 0.65);
      const h = Math.ceil((canvas.offsetHeight || 640) * 0.65);
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    let rafId = 0;
    let inView = true;
    let pageVisible = !document.hidden;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const kv = meta.dark ? 1 : 0;

    const render = (now: number) => {
      rafId = 0;
      gl.useProgram(prog);
      gl.uniform1f(ut, now / 1000);
      gl.uniform1f(uk, kv);
      gl.uniform2f(ur, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!reduced && inView && pageVisible) {
        rafId = requestAnimationFrame(render);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView && !reduced && pageVisible && rafId === 0) rafId = requestAnimationFrame(render);
        else if (!inView && rafId !== 0) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    const onVis = () => {
      pageVisible = !document.hidden;
      if (pageVisible && inView && !reduced && rafId === 0) rafId = requestAnimationFrame(render);
      else if (!pageVisible && rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };
    document.addEventListener('visibilitychange', onVis);

    rafId = requestAnimationFrame(render);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('resize', resize);
      if (rafId !== 0) cancelAnimationFrame(rafId);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buf);
    };
  }, [preset, meta.cssClass, meta.dark]);

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none absolute inset-0 overflow-hidden select-none bg-[#F5F9FF]"
      aria-hidden="true"
    >
      {/* CSS Effect Layer (balanced clarity without eye strain) */}
      {meta.cssClass && (
        <div className={`ag100-wrap opacity-75 saturate-[0.88] ${meta.dark ? 'inv' : ''}`}>
          <div className={`ag100-bg ${meta.cssClass}`} />
        </div>
      )}

      {/* WebGL Shader Canvas Layer (balanced clarity without eye strain) */}
      {!meta.cssClass && (
        <canvas ref={canvasRef} className="w-full h-full block opacity-75 saturate-[0.88]" />
      )}

      {/* Light Gloss Diffusion + Gentle Center Safe-Zone Halo */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 44% at 50% 48%, rgba(248, 251, 255, 0.44) 0%, rgba(248, 251, 255, 0.14) 58%, rgba(248, 251, 255, 0.08) 100%)',
        }}
      />
    </div>
  );
}

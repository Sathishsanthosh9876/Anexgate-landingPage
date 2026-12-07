'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ShieldCheck, ArrowRight } from 'lucide-react';

const GRAVITY_LENS_FRAG = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform float t,kd;uniform vec2 r;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.+7.;a*=.5;}return s;}
void main(){
  vec2 p=(gl_FragCoord.xy-.5*r)/r.y;
  vec3 c=vec3(0.);
  float d=length(p),a=atan(p.y,p.x);
  float ring=.02/(abs(d-.3-.02*sin(a*5.+t))+.002);
  c=vec3(1.,.6,.2)*ring*(.5+.5*sin(a*3.-t*2.))+vec3(.5,.7,1.)*.01/(abs(d-.2)+.002);
  c*=smoothstep(.17,.2,d);
  c+=fb(p*3.+t*.05)*.05;
  c=min(c,vec3(2.));
  if(kd>.5){float m=max(c.r,max(c.g,c.b));vec3 hu=c/(m+.001);c=mix(vec3(.96,.97,1.),hu*.75+.25,clamp(m*1.1,0.,1.)*.8);}
  gl_FragColor=vec4(c,1.);
}`;

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [glReady, setGlReady] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      const ctx = gsap.context(() => {
        gsap.from('.hero-mask-line', {
          clipPath: 'inset(0 0 100% 0)',
          y: 26,
          opacity: 0,
          duration: 0.72,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'clipPath,transform,opacity',
        });
        gsap.from('.hero-fade-item', {
          y: 18,
          opacity: 0,
          duration: 0.6,
          delay: 0.14,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      });
      return () => ctx.revert();
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl');
    if (!gl) return;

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
    const fs = compile(gl.FRAGMENT_SHADER, GRAVITY_LENS_FRAG);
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

    const render = (now: number) => {
      rafId = 0;
      gl.useProgram(prog);
      gl.uniform1f(ut, now / 1000);
      gl.uniform1f(uk, 1);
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

    // Draw first frame immediately on mount without waiting for next rAF
    render(performance.now());
    setGlReady(true);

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
  }, []);

  return (
    <section
      id="home"
      className="relative overflow-hidden gradient-hero-glow min-h-[78vh] sm:min-h-[82vh] py-20 sm:py-28 flex items-center justify-center"
    >
      {/* Hardcoded Gravity Lens WebGL Backdrop + Static Center Logo */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden select-none bg-[#F5F9FF]"
        aria-hidden="true"
      >
        <canvas ref={canvasRef} className="w-full h-full block opacity-75 saturate-[0.88]" />

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <img
            src="/anexgate-emblem.jpg"
            alt="AnexGATE emblem"
            style={
              !glReady
                ? { animation: 'heroLogoZoom 1.6s ease-in-out infinite' }
                : undefined
            }
            className="w-[200px] h-[200px] sm:w-[260px] sm:h-[260px] object-contain rounded-full opacity-[0.18] mix-blend-multiply transition-transform duration-500"
          />
          {!glReady && (
            <style>{`@keyframes heroLogoZoom{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}`}</style>
          )}
        </div>

        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 52% 44% at 50% 48%, rgba(248, 251, 255, 0.44) 0%, rgba(248, 251, 255, 0.14) 58%, rgba(248, 251, 255, 0.08) 100%)',
          }}
        />
      </div>

      {/* Centered Minimal Hero Copy */}
      <div className="relative z-10 max-w-4xl mx-auto w-full px-5 sm:px-8 text-center flex flex-col items-center space-y-6 sm:space-y-7">
        <h1 className="text-4xl sm:text-6xl xl:text-[66px] font-extrabold tracking-tight text-slate-800 leading-[1.14]">
          <span className="hero-mask-line block pb-1.5">Understanding networks,</span>
          <span className="hero-mask-line block bg-gradient-to-r from-[#1E3A8A] via-[#4F46E5] to-[#7C3AED] bg-clip-text text-transparent mt-1.5 pb-2">
            Engineering security.
          </span>
        </h1>

        <p className="hero-fade-item text-base sm:text-xl text-slate-600/95 leading-relaxed max-w-2xl">
          Built on deep network intelligence and indigenous security engineering—AnexGATE delivers
          unified firewalls, SD-WAN, and zero-trust OT/IT defense for resilient enterprise infrastructure.
        </p>

        {/* Minimal Primary & Secondary CTAs */}
        <div className="hero-fade-item flex flex-wrap items-center justify-center gap-3.5 pt-2">
          <Link
            href="/solutions"
            className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#1E3A8A] via-[#1E40AF] to-[#6D28D9] text-white font-bold text-sm sm:text-base inline-flex items-center gap-2 hover:brightness-105 transition-all shadow-[0_10px_28px_-6px_rgba(37,99,235,0.32),inset_0_1px_0_rgba(255,255,255,0.35)]"
          >
            <span>Explore Solutions</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/about"
            className="px-7 py-3.5 rounded-xl glossy-surface hover:bg-white text-slate-800 font-semibold text-sm sm:text-base inline-flex items-center gap-2 hover:border-[#1D4ED8]/50 transition-all"
          >
            <ShieldCheck className="w-4 h-4 text-[#1E3A8A]" />
            <span>Our Story</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

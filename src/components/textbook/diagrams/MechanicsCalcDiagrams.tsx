// src/components/textbook/diagrams/MechanicsCalcDiagrams.tsx
'use client';

import React, { useId } from 'react';

const INK = 'var(--tb-svg-ink)';
const MUTED = 'var(--tb-svg-muted)';
const BLUE = 'var(--tb-svg-blue)';
const RED = 'var(--tb-svg-red)';
const GREEN = 'var(--tb-svg-green)';
const AMBER = 'var(--tb-svg-amber)';
const PURPLE = 'var(--tb-svg-purple)';
const GRID = 'var(--tb-svg-grid)';

const FONT_MATH = "'Computer Modern', 'Times New Roman', serif";
const FONT_TH = "'Computer Modern', var(--font-noto-serif-thai), serif";

function ArrowDefs({ uid }: { uid: string }) {
  return (
    <defs>
      {[
        ['ink', INK],
        ['blue', BLUE],
        ['red', RED],
        ['green', GREEN],
        ['amber', AMBER],
        ['purple', PURPLE],
      ].map(([name, fill]) => (
        <marker
          key={name}
          id={`${uid}-arr-${name}`}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill={fill} />
        </marker>
      ))}
    </defs>
  );
}

/**
 * 7. Geometric Meaning of Derivative, Differential, Taylor Expansion & Integral Strip
 */
export function CalcDerivativeIntegralGeom() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 310" className="w-full h-auto block" role="img" aria-label="เรขาคณิตของอนุพันธ์ อนุกรมเทย์เลอร์ และพื้นที่ริมันน์">
      <ArrowDefs uid={uid} />
      {/* Left: Tangent vs Secant + df vs Δf */}
      <g transform="translate(15, 18)">
        <rect x="0" y="0" width="276" height="274" rx="8" fill="var(--surface-card)" fillOpacity="0.8" stroke={INK} strokeOpacity="0.18" />
        <text x="138" y="22" textAnchor="middle" fill={INK} fontSize="13" fontFamily={FONT_TH} fontWeight="bold">1. อนุพันธ์ &amp; การประมาณเชิงเส้น (Taylor)</text>

        <line x1="34" y1="235" x2="34" y2="42" stroke={INK} strokeWidth="1.7" markerEnd={`url(#${uid}-arr-ink)`} />
        <line x1="26" y1="226" x2="258" y2="226" stroke={INK} strokeWidth="1.7" markerEnd={`url(#${uid}-arr-ink)`} />
        <text x="18" y="50" fill={INK} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>f(x)</text>
        <text x="256" y="242" fill={INK} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>x</text>

        {/* Smooth convex curve f(x) */}
        <path d="M 42 212 Q 145 198 238 66" fill="none" stroke={BLUE} strokeWidth="2.6" />

        {/* Point P(x, f(x)) at (115, 178) and Q(x+dx, f(x+dx)) at (208, 100) */}
        {/* Tangent line at P */}
        <line x1="56" y1="210" x2="240" y2="112" stroke={RED} strokeWidth="2" />
        {/* dx and df / Δf */}
        <line x1="115" y1="178" x2="208" y2="178" stroke={MUTED} strokeWidth="1.4" strokeDasharray="4,3" />
        <line x1="208" y1="178" x2="208" y2="129" stroke={RED} strokeWidth="2.2" />
        <line x1="208" y1="129" x2="208" y2="100" stroke={PURPLE} strokeWidth="2.4" />
        <circle cx="115" cy="178" r="4" fill={BLUE} />
        <circle cx="208" cy="100" r="4" fill={BLUE} />
        <circle cx="208" cy="129" r="3.5" fill={RED} />

        <text x="160" y="195" textAnchor="middle" fill={INK} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>dx</text>
        <text x="215" y="158" fill={RED} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">df = f&apos;dx</text>
        <text x="215" y="116" fill={PURPLE} fontSize="11" fontFamily={FONT_MATH} fontWeight="bold">½f&apos;&apos;(dx)²</text>
        <text x="90" y="168" fill={BLUE} fontSize="11.5" fontFamily={FONT_MATH}>P(x)</text>

        <text x="138" y="260" textAnchor="middle" fill={MUTED} fontSize="11" fontFamily={FONT_MATH}>
          f(x+dx) ≈ f(x) + f&apos;(x)dx + ½f&apos;&apos;(x)(dx)²
        </text>
      </g>

      {/* Right: Definite Integral Riemann Strip + FTC */}
      <g transform="translate(309, 18)">
        <rect x="0" y="0" width="276" height="274" rx="8" fill="var(--surface-card)" fillOpacity="0.8" stroke={INK} strokeOpacity="0.18" />
        <text x="138" y="22" textAnchor="middle" fill={INK} fontSize="13" fontFamily={FONT_TH} fontWeight="bold">2. ปริพันธ์จำกัดเขต &amp; แถบพื้นที่ dA</text>

        {/* Shaded Area under curve */}
        <path d="M 64 226 L 64 152 C 110 112, 165 76, 224 102 L 224 226 Z" fill={GREEN} fillOpacity="0.16" />
        {/* Single infinitesimal strip dx */}
        <rect x="136" y="101" width="18" height="125" fill={AMBER} fillOpacity="0.38" stroke={AMBER} strokeWidth="1.8" />

        <line x1="34" y1="235" x2="34" y2="42" stroke={INK} strokeWidth="1.7" markerEnd={`url(#${uid}-arr-ink)`} />
        <line x1="26" y1="226" x2="258" y2="226" stroke={INK} strokeWidth="1.7" markerEnd={`url(#${uid}-arr-ink)`} />
        <path d="M 46 168 C 102 122, 165 74, 240 112" fill="none" stroke={GREEN} strokeWidth="2.6" />

        <text x="64" y="242" textAnchor="middle" fill={INK} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>a</text>
        <text x="145" y="242" textAnchor="middle" fill={AMBER} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">x</text>
        <text x="224" y="242" textAnchor="middle" fill={INK} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>b</text>
        <text x="145" y="88" textAnchor="middle" fill={AMBER} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">dx</text>
        <text x="164" y="168" fill={AMBER} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">dA = f(x)dx</text>

        <text x="138" y="262" textAnchor="middle" fill={GREEN} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">
          dA/dx = f(x) ⇔ A = ∫ f(x)dx (FTC)
        </text>
      </g>
    </svg>
  );
}

/**
 * 8. Polar Coordinates Rotating Unit Vectors Geometric Proof
 */
export function PolarUnitVectorsGeom() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 315" className="w-full h-auto block" role="img" aria-label="การพิสูจน์เชิงเรขาคณิตของอนุพันธ์เวกเตอร์ฐานพิกัดเชิงขั้ว r-hat และ theta-hat">
      <ArrowDefs uid={uid} />
      {/* Left: Particle at (r, theta) with r-hat and theta-hat */}
      <g transform="translate(15, 16)">
        <rect x="0" y="0" width="265" height="282" rx="8" fill="var(--surface-card)" fillOpacity="0.8" stroke={INK} strokeOpacity="0.18" />
        <text x="132" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">1. พิกัดเชิงขั้วและเวกเตอร์ฐาน (r̂, θ̂)</text>

        <line x1="42" y1="240" x2="42" y2="48" stroke={INK} strokeWidth="1.6" markerEnd={`url(#${uid}-arr-ink)`} />
        <line x1="34" y1="232" x2="245" y2="232" stroke={INK} strokeWidth="1.6" markerEnd={`url(#${uid}-arr-ink)`} />
        <text x="26" y="54" fill={INK} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>y</text>
        <text x="242" y="248" fill={INK} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>x</text>

        {/* Position vector r */}
        <line x1="42" y1="232" x2="156" y2="132" stroke={INK} strokeWidth="2.2" />
        <circle cx="156" cy="132" r="4.5" fill={BLUE} />
        <path d="M 96 232 A 54 54 0 0 0 83 196" fill="none" stroke={INK} strokeWidth="1.4" />
        <text x="98" y="216" fill={INK} fontSize="13" fontStyle="italic" fontFamily={FONT_MATH}>θ(t)</text>
        <text x="94" y="174" fill={INK} fontSize="13" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">r⃗</text>

        {/* r-hat along radial */}
        <line x1="156" y1="132" x2="216" y2="79" stroke={BLUE} strokeWidth="2.8" markerEnd={`url(#${uid}-arr-blue)`} />
        <text x="220" y="80" fill={BLUE} fontSize="14" fontFamily={FONT_MATH} fontWeight="bold">r̂</text>

        {/* theta-hat perpendicular */}
        <line x1="156" y1="132" x2="103" y2="72" stroke={RED} strokeWidth="2.8" markerEnd={`url(#${uid}-arr-red)`} />
        <text x="92" y="68" fill={RED} fontSize="14" fontFamily={FONT_MATH} fontWeight="bold">θ̂</text>

        {/* Right angle box */}
        <path d="M 167 122 L 157 111 L 146 121" fill="none" stroke={INK} strokeWidth="1.4" />

        <text x="132" y="266" textAnchor="middle" fill={MUTED} fontSize="11.5" fontFamily={FONT_MATH}>
          r̂ = cosθ î + sinθ ĵ ,  θ̂ = −sinθ î + cosθ ĵ
        </text>
      </g>

      {/* Right: Unit circle tail-to-tail geometric proof of dr-hat & dtheta-hat */}
      <g transform="translate(296, 16)">
        <rect x="0" y="0" width="288" height="282" rx="8" fill="var(--surface-card)" fillOpacity="0.8" stroke={INK} strokeOpacity="0.18" />
        <text x="144" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">2. พิสูจน์เรขาคณิตเมื่อหมุนไปมุม dθ</text>

        {/* Unit circle centered at (144, 152) radius 78 */}
        <circle cx="144" cy="152" r="78" fill="none" stroke={GRID} strokeWidth="1.6" strokeDasharray="4,3" />
        <circle cx="144" cy="152" r="3" fill={INK} />

        {/* r-hat(theta) at 30 deg & r-hat(theta + dtheta) at 52 deg */}
        <line x1="144" y1="152" x2="212" y2="113" stroke={BLUE} strokeWidth="2.4" markerEnd={`url(#${uid}-arr-blue)`} />
        <line x1="144" y1="152" x2="192" y2="90" stroke={BLUE} strokeWidth="2" strokeDasharray="4,2" markerEnd={`url(#${uid}-arr-blue)`} />
        {/* dr-hat pointing in +theta-hat direction */}
        <line x1="212" y1="113" x2="192" y2="90" stroke={GREEN} strokeWidth="2.8" markerEnd={`url(#${uid}-arr-green)`} />
        <text x="218" y="122" fill={BLUE} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">r̂(θ)</text>
        <text x="204" y="88" fill={GREEN} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">dr̂ = dθ θ̂</text>

        {/* theta-hat(theta) at 120 deg & theta-hat(theta+dtheta) at 142 deg */}
        <line x1="144" y1="152" x2="105" y2="84" stroke={RED} strokeWidth="2.4" markerEnd={`url(#${uid}-arr-red)`} />
        <line x1="144" y1="152" x2="82" y2="104" stroke={RED} strokeWidth="2" strokeDasharray="4,2" markerEnd={`url(#${uid}-arr-red)`} />
        {/* dtheta-hat pointing in -r-hat direction */}
        <line x1="105" y1="84" x2="82" y2="104" stroke={PURPLE} strokeWidth="2.8" markerEnd={`url(#${uid}-arr-purple)`} />
        <text x="108" y="76" fill={RED} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">θ̂(θ)</text>
        <text x="18" y="96" fill={PURPLE} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">dθ̂ = −dθ r̂</text>

        {/* Summary result */}
        <rect x="14" y="232" width="260" height="40" rx="6" fill={AMBER} fillOpacity="0.16" stroke={AMBER} strokeWidth="1.2" />
        <text x="144" y="249" textAnchor="middle" fill={INK} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">
          r̂̇ = θ̇ θ̂ ,   θ̂̇ = −θ̇ r̂  (|r̂| = |θ̂| = 1)
        </text>
        <text x="144" y="265" textAnchor="middle" fill={MUTED} fontSize="10.8" fontFamily={FONT_MATH}>
          a⃗ = (r̈ − rθ̇²) r̂ + (rθ̈ + 2ṙθ̇) θ̂
        </text>
      </g>
    </svg>
  );
}

/**
 * 9. Stokes Drag Exponential v(t) Graph + Time Constant Tangent Construction
 */
export function DragVtExponentialGraph() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 300" className="w-full h-auto block" role="img" aria-label="กราฟความเร็วภายใต้แรงต้านอากาศเชิงเส้น v(t) = v_t(1 - e^-t/tau)">
      <ArrowDefs uid={uid} />
      {[80, 125, 170, 215].map((y) => (
        <line key={y} x1="72" y1={y} x2="545" y2={y} stroke={GRID} strokeWidth="1" />
      ))}

      {/* Shaded area under curve = y(t) */}
      <path d="M 72 250 C 130 140, 220 92, 495 82 L 495 250 Z" fill={BLUE} fillOpacity="0.12" />

      {/* Axes */}
      <line x1="72" y1="262" x2="72" y2="30" stroke={INK} strokeWidth="2" markerEnd={`url(#${uid}-arr-ink)`} />
      <line x1="60" y1="250" x2="560" y2="250" stroke={INK} strokeWidth="2" markerEnd={`url(#${uid}-arr-ink)`} />
      <text x="48" y="38" fill={INK} fontSize="14" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">v(t)</text>
      <text x="564" y="255" fill={INK} fontSize="14" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">t</text>

      {/* Asymptote v_t = mg/b */}
      <line x1="72" y1="78" x2="540" y2="78" stroke={RED} strokeWidth="1.8" strokeDasharray="6,4" />
      <text x="16" y="83" fill={RED} fontSize="13.5" fontFamily={FONT_MATH} fontWeight="bold">vₜ=mg/b</text>

      {/* Initial tangent line slope = g, hits v_t at exactly t = tau (x = 182) */}
      <line x1="72" y1="250" x2="182" y2="78" stroke={AMBER} strokeWidth="2" strokeDasharray="5,4" />
      <line x1="182" y1="78" x2="182" y2="250" stroke={AMBER} strokeWidth="1.4" strokeDasharray="4,3" />
      <circle cx="182" cy="78" r="3.5" fill={AMBER} />
      <circle cx="182" cy="141" r="4.5" fill={GREEN} />
      <line x1="72" y1="141" x2="182" y2="141" stroke={GREEN} strokeWidth="1.3" strokeDasharray="3,3" />

      {/* Main exponential curve: v(t)/v_t = 1 - exp(-t/tau), tau = 110px, height = 172px */}
      {/* t=0: (72,250); t=0.5tau: (127, 182); t=tau: (182, 141); t=2tau: (292, 101); t=3tau: (402, 86.6); t=4tau: (512, 81.1) */}
      <path d="M 72 250 Q 112 175, 182 141 T 340 93 T 530 80" fill="none" stroke={BLUE} strokeWidth="3" />

      {/* Annotations */}
      <text x="182" y="268" textAnchor="middle" fill={AMBER} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">τ = m/b</text>
      <text x="292" y="268" textAnchor="middle" fill={MUTED} fontSize="12" fontFamily={FONT_MATH}>2τ</text>
      <text x="402" y="268" textAnchor="middle" fill={MUTED} fontSize="12" fontFamily={FONT_MATH}>3τ</text>
      <text x="16" y="145" fill={GREEN} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">0.632 vₜ</text>

      <text x="108" y="168" fill={AMBER} fontSize="12" fontFamily={FONT_TH} fontWeight="bold" transform="rotate(-56, 108, 168)">
        เส้นสัมผัสเริ่มต้น: v ≈ gt
      </text>
      <text x="355" y="128" fill={BLUE} fontSize="13.5" fontFamily={FONT_MATH} fontWeight="bold">
        v(t) = vₜ(1 − e⁻ᵗ/τ)
      </text>
      <text x="355" y="148" fill={MUTED} fontSize="11.5" fontFamily={FONT_TH}>
        ความชัน dv/dt = g·e⁻ᵗ/τ → 0 เมื่อ t ≫ τ
      </text>
      <text x="355" y="218" fill={BLUE} fontSize="12" fontFamily={FONT_TH}>
        พื้นที่ใต้กราฟ = ระยะตก y(t) = ∫v(t)dt
      </text>
    </svg>
  );
}

/**
 * 10. Capstan Belt Infinitesimal Slice dtheta Force-Balance Geometry
 */
export function CapstanInfinitesimalSlice() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 315" className="w-full h-auto block" role="img" aria-label="การพิสูจน์สมการแคปสแตนจากชิ้นส่วนเชือกเล็กๆ d-theta">
      <ArrowDefs uid={uid} />
      {/* Left: Cylinder & full wrap angle */}
      <g transform="translate(15, 16)">
        <rect x="0" y="0" width="210" height="282" rx="8" fill="var(--surface-card)" fillOpacity="0.8" stroke={INK} strokeOpacity="0.18" />
        <text x="105" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">1. เชือกพันเสาทำมุม θ</text>
        <circle cx="105" cy="145" r="52" fill={AMBER} fillOpacity="0.18" stroke={AMBER} strokeWidth="2.4" />
        {/* Rope wrapping top semicircle */}
        <path d="M 53 230 L 53 145 A 52 52 0 0 1 157 145 L 157 245" fill="none" stroke={BLUE} strokeWidth="3.2" />
        {/* Arrows T1 and T2 */}
        <line x1="53" y1="210" x2="53" y2="245" stroke={GREEN} strokeWidth="2.4" markerEnd={`url(#${uid}-arr-green)`} />
        <line x1="157" y1="210" x2="157" y2="255" stroke={RED} strokeWidth="2.6" markerEnd={`url(#${uid}-arr-red)`} />
        <text x="32" y="242" fill={GREEN} fontSize="13.5" fontFamily={FONT_MATH} fontWeight="bold">T₁</text>
        <text x="166" y="248" fill={RED} fontSize="13.5" fontFamily={FONT_MATH} fontWeight="bold">T₂</text>
        {/* Highlighted slice at top */}
        <path d="M 88 96 A 52 52 0 0 1 122 96" fill="none" stroke={PURPLE} strokeWidth="5.5" />
        <text x="105" y="84" textAnchor="middle" fill={PURPLE} fontSize="11.5" fontFamily={FONT_TH} fontWeight="bold">ขยายชิ้น dθ</text>
        <text x="105" y="150" textAnchor="middle" fill={INK} fontSize="12" fontFamily={FONT_MATH}>R</text>
        <text x="105" y="272" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">T₂ = T₁ e^(μθ)</text>
      </g>

      {/* Right: Magnified infinitesimal element ds = R dtheta */}
      <g transform="translate(240, 16)">
        <rect x="0" y="0" width="345" height="282" rx="8" fill="var(--surface-card)" fillOpacity="0.84" stroke={INK} strokeOpacity="0.18" />
        <text x="172" y="22" textAnchor="middle" fill={INK} fontSize="13" fontFamily={FONT_TH} fontWeight="bold">2. ขยายชิ้นเชือกเล็กมาก ds = R dθ (เรขาคณิตแรง)</text>

        {/* Center of curvature below */}
        <circle cx="172" cy="248" r="3" fill={INK} />
        <line x1="172" y1="248" x2="112" y2="122" stroke={MUTED} strokeWidth="1.3" strokeDasharray="4,3" />
        <line x1="172" y1="248" x2="232" y2="122" stroke={MUTED} strokeWidth="1.3" strokeDasharray="4,3" />
        <line x1="172" y1="248" x2="172" y2="62" stroke={MUTED} strokeWidth="1.1" strokeDasharray="3,3" />
        <text x="155" y="220" fill={INK} fontSize="11.5" fontFamily={FONT_MATH}>dθ/2</text>
        <text x="176" y="220" fill={INK} fontSize="11.5" fontFamily={FONT_MATH}>dθ/2</text>

        {/* Magnified rope arc */}
        <path d="M 112 122 A 138 138 0 0 1 232 122" fill="none" stroke={PURPLE} strokeWidth="6" strokeLinecap="round" />

        {/* Horizontal tangent reference at center */}
        <line x1="50" y1="108" x2="294" y2="108" stroke={MUTED} strokeWidth="1.1" strokeDasharray="3,3" />

        {/* T vector left tangent (tilted down by dtheta/2) */}
        <line x1="112" y1="122" x2="48" y2="152" stroke={GREEN} strokeWidth="2.8" markerEnd={`url(#${uid}-arr-green)`} />
        <text x="34" y="142" fill={GREEN} fontSize="14" fontFamily={FONT_MATH} fontWeight="bold">T</text>
        <text x="64" y="122" fill={GREEN} fontSize="11" fontFamily={FONT_MATH}>dθ/2</text>

        {/* T + dT vector right tangent (tilted down by dtheta/2) */}
        <line x1="232" y1="122" x2="306" y2="157" stroke={RED} strokeWidth="2.8" markerEnd={`url(#${uid}-arr-red)`} />
        <text x="292" y="142" fill={RED} fontSize="13.5" fontFamily={FONT_MATH} fontWeight="bold">T + dT</text>
        <text x="258" y="122" fill={RED} fontSize="11" fontFamily={FONT_MATH}>dθ/2</text>

        {/* Normal force dN pointing radially outward */}
        <line x1="172" y1="108" x2="172" y2="45" stroke={BLUE} strokeWidth="2.8" markerEnd={`url(#${uid}-arr-blue)`} />
        <text x="180" y="60" fill={BLUE} fontSize="13.5" fontFamily={FONT_MATH} fontWeight="bold">dN</text>

        {/* Friction df pointing left tangent */}
        <line x1="172" y1="108" x2="112" y2="108" stroke={AMBER} strokeWidth="2.6" markerEnd={`url(#${uid}-arr-amber)`} />
        <text x="128" y="96" fill={AMBER} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">df = μ dN</text>

        {/* Equations summary */}
        <text x="172" y="264" textAnchor="middle" fill={INK} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">
          แนวรัศมี: dN = 2T sin(dθ/2) ≈ T dθ  •  แนวสัมผัส: dT = μ dN = μT dθ
        </text>
      </g>
    </svg>
  );
}

/**
 * 11. Variable-Mass Rocket Control Volume (t vs t+dt)
 */
export function RocketControlVolume() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 285" className="w-full h-auto block" role="img" aria-label="ปริมาตรควบคุมระบบมวลแปรผันและสมการจรวดซิโอลคอฟสกี">
      <ArrowDefs uid={uid} />
      {/* Top: Time t */}
      <rect x="20" y="18" width="560" height="106" rx="8" fill="var(--surface-card)" fillOpacity="0.78" stroke={INK} strokeOpacity="0.18" />
      <text x="36" y="42" fill={BLUE} fontSize="13" fontFamily={FONT_TH} fontWeight="bold">เวลา t (ก่อนพ่นแก๊ส):</text>
      <text x="36" y="62" fill={MUTED} fontSize="12" fontFamily={FONT_MATH}>P(t) = m · v</text>
      {/* Rocket body */}
      <path d="M 225 56 L 345 56 L 385 74 L 345 92 L 225 92 Z" fill={BLUE} fillOpacity="0.18" stroke={BLUE} strokeWidth="2.2" />
      <text x="295" y="79" textAnchor="middle" fill={INK} fontSize="13.5" fontFamily={FONT_MATH} fontWeight="bold">m(t)</text>
      <line x1="395" y1="74" x2="472" y2="74" stroke={BLUE} strokeWidth="2.6" markerEnd={`url(#${uid}-arr-blue)`} />
      <text x="480" y="79" fill={BLUE} fontSize="14" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">v</text>

      {/* Bottom: Time t + dt */}
      <rect x="20" y="140" width="560" height="128" rx="8" fill="var(--surface-card)" fillOpacity="0.78" stroke={INK} strokeOpacity="0.18" />
      <text x="36" y="164" fill={RED} fontSize="13" fontFamily={FONT_TH} fontWeight="bold">เวลา t + dt (พ่นแก๊ส −dm &gt; 0):</text>
      <text x="36" y="184" fill={MUTED} fontSize="11.5" fontFamily={FONT_MATH}>P(t+dt) = (m+dm)(v+dv)</text>
      <text x="58" y="200" fill={MUTED} fontSize="11.5" fontFamily={FONT_MATH}>+ (−dm)(v − u_ex)</text>

      {/* Exhaust puff */}
      <ellipse cx="222" cy="198" rx="28" ry="15" fill={AMBER} fillOpacity="0.28" stroke={AMBER} strokeWidth="1.8" strokeDasharray="4,2" />
      <text x="222" y="203" textAnchor="middle" fill={AMBER} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">−dm</text>
      <line x1="190" y1="198" x2="132" y2="198" stroke={AMBER} strokeWidth="2.2" markerEnd={`url(#${uid}-arr-amber)`} />
      <text x="148" y="220" textAnchor="middle" fill={AMBER} fontSize="11.5" fontFamily={FONT_MATH}>v − u_ex (ในกรอบแล็บ)</text>

      {/* Rocket shifted right */}
      <path d="M 278 180 L 392 180 L 432 198 L 392 216 L 278 216 Z" fill={RED} fillOpacity="0.16" stroke={RED} strokeWidth="2.2" />
      <text x="342" y="203" textAnchor="middle" fill={INK} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">m + dm</text>
      <line x1="440" y1="198" x2="528" y2="198" stroke={RED} strokeWidth="2.6" markerEnd={`url(#${uid}-arr-red)`} />
      <text x="536" y="203" fill={RED} fontSize="13.5" fontFamily={FONT_MATH} fontWeight="bold">v + dv</text>

      {/* Equation strip */}
      <text x="300" y="254" textAnchor="middle" fill={GREEN} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">
        F_ext = dP/dt ⇒ m(dv/dt) = F_ext + u_ex(−dm/dt)  ⇒  Δv = u_ex ln(m₀/m)
      </text>
    </svg>
  );
}

/**
 * 12. Potential Energy Well U(x), Turning Points & SHM Taylor Parabola
 */
export function PotentialWellPhaseGraph() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 315" className="w-full h-auto block" role="img" aria-label="แผนภาพหลุมพลังงานศักย์ U(x) จุดกลับตัว และการประมาณพาราโบลา SHM">
      <ArrowDefs uid={uid} />
      {/* Axes */}
      <line x1="58" y1="275" x2="58" y2="28" stroke={INK} strokeWidth="2" markerEnd={`url(#${uid}-arr-ink)`} />
      <line x1="46" y1="168" x2="555" y2="168" stroke={INK} strokeWidth="1.8" markerEnd={`url(#${uid}-arr-ink)`} />
      <text x="26" y="38" fill={INK} fontSize="14" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">U(x)</text>
      <text x="560" y="173" fill={INK} fontSize="14" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">x</text>

      {/* Potential well curve (Lennard-Jones-like) */}
      <path d="M 96 42 C 110 218, 152 252, 200 252 C 260 252, 295 190, 355 130 C 402 85, 442 152, 530 162" fill="none" stroke={BLUE} strokeWidth="3" />

      {/* Local Taylor SHM parabola around minimum (200, 252) */}
      <path d="M 136 168 Q 200 336 264 168" fill="none" stroke={PURPLE} strokeWidth="2" strokeDasharray="5,4" />

      {/* Total Energy Line E */}
      <line x1="58" y1="205" x2="365" y2="205" stroke={RED} strokeWidth="2" strokeDasharray="6,3" />
      <text x="372" y="210" fill={RED} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">E_tot (Bound)</text>

      {/* Turning points */}
      <circle cx="122" cy="205" r="4.5" fill={RED} />
      <circle cx="277" cy="205" r="4.5" fill={RED} />
      <text x="108" y="196" fill={RED} fontSize="11.5" fontFamily={FONT_MATH}>x_min</text>
      <text x="282" y="196" fill={RED} fontSize="11.5" fontFamily={FONT_MATH}>x_max</text>

      {/* Kinetic Energy K = E - U arrow at x_0 */}
      <line x1="200" y1="252" x2="200" y2="205" stroke={GREEN} strokeWidth="2.4" markerStart={`url(#${uid}-arr-green)`} markerEnd={`url(#${uid}-arr-green)`} />
      <text x="208" y="232" fill={GREEN} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">K = E − U</text>

      {/* Stable minimum dot */}
      <circle cx="200" cy="252" r="5" fill={GREEN} />
      <text x="200" y="272" textAnchor="middle" fill={GREEN} fontSize="12" fontFamily={FONT_TH} fontWeight="bold">สมดุลเสถียร (U&apos;=0, U&apos;&apos;&gt;0)</text>

      {/* Unstable maximum dot around (388, 108) */}
      <circle cx="386" cy="112" r="5" fill={AMBER} />
      <text x="392" y="96" fill={AMBER} fontSize="12" fontFamily={FONT_TH} fontWeight="bold">สมดุลไม่เสถียร (U&apos;&apos;&lt;0)</text>

      {/* Force direction arrows F = -dU/dx */}
      <line x1="152" y1="234" x2="184" y2="234" stroke={AMBER} strokeWidth="2.2" markerEnd={`url(#${uid}-arr-amber)`} />
      <line x1="248" y1="234" x2="216" y2="234" stroke={AMBER} strokeWidth="2.2" markerEnd={`url(#${uid}-arr-amber)`} />
      <text x="108" y="90" fill={BLUE} fontSize="12" fontFamily={FONT_MATH}>F = −dU/dx &gt; 0</text>
      <text x="255" y="146" fill={PURPLE} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">
        Taylor: U ≈ U₀ + ½k_eff(x−x₀)²
      </text>
      <text x="255" y="162" fill={PURPLE} fontSize="11.5" fontFamily={FONT_MATH}>
        k_eff = U&apos;&apos;(x₀) ⇒ ω = √(U&apos;&apos;(x₀)/m)
      </text>
    </svg>
  );
}

/**
 * 13. Pure Rolling Velocity Superposition (ICR) + Parallel-Axis Theorem Geometry
 */
export function RollingIcrParallelAxis() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 315" className="w-full h-auto block" role="img" aria-label="การซ้อนทับความเร็วการกลิ้งไม่ไถล (ICR) และเรขาคณิตทฤษฎีบทแกนขนาน">
      <ArrowDefs uid={uid} />
      {/* Left: Pure Rolling = Translation + Rotation -> ICR */}
      <g transform="translate(12, 16)">
        <rect x="0" y="0" width="352" height="282" rx="8" fill="var(--surface-card)" fillOpacity="0.82" stroke={INK} strokeOpacity="0.18" />
        <text x="176" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">
          1. การกลิ้งไม่ไถล (v_CM = ωR) และจุดหมุนชั่วขณะ (ICR)
        </text>

        {/* Ground line */}
        <line x1="18" y1="224" x2="334" y2="224" stroke={INK} strokeWidth="2" />

        {/* Wheel 1: Translation */}
        <circle cx="62" cy="182" r="42" fill={BLUE} fillOpacity="0.1" stroke={BLUE} strokeWidth="2" />
        <line x1="62" y1="140" x2="94" y2="140" stroke={BLUE} strokeWidth="2" markerEnd={`url(#${uid}-arr-blue)`} />
        <line x1="62" y1="182" x2="94" y2="182" stroke={BLUE} strokeWidth="2" markerEnd={`url(#${uid}-arr-blue)`} />
        <line x1="62" y1="224" x2="94" y2="224" stroke={BLUE} strokeWidth="2" markerEnd={`url(#${uid}-arr-blue)`} />
        <text x="62" y="128" textAnchor="middle" fill={BLUE} fontSize="11" fontFamily={FONT_TH} fontWeight="bold">เลื่อนที่ (v)</text>

        <text x="118" y="187" textAnchor="middle" fill={INK} fontSize="18" fontWeight="bold">+</text>

        {/* Wheel 2: Pure Rotation */}
        <circle cx="172" cy="182" r="42" fill={RED} fillOpacity="0.1" stroke={RED} strokeWidth="2" />
        <line x1="172" y1="140" x2="204" y2="140" stroke={RED} strokeWidth="2" markerEnd={`url(#${uid}-arr-red)`} />
        <circle cx="172" cy="182" r="3" fill={RED} />
        <line x1="172" y1="224" x2="140" y2="224" stroke={RED} strokeWidth="2" markerEnd={`url(#${uid}-arr-red)`} />
        <text x="172" y="128" textAnchor="middle" fill={RED} fontSize="11" fontFamily={FONT_TH} fontWeight="bold">หมุน (ωR)</text>

        <text x="228" y="187" textAnchor="middle" fill={INK} fontSize="18" fontWeight="bold">=</text>

        {/* Wheel 3: Superposition (ICR) */}
        <circle cx="282" cy="182" r="42" fill={GREEN} fillOpacity="0.12" stroke={GREEN} strokeWidth="2.3" />
        {/* Velocity profile line from bottom ICR */}
        <line x1="282" y1="224" x2="340" y2="140" stroke={GREEN} strokeWidth="1.4" strokeDasharray="3,3" />
        <line x1="282" y1="140" x2="340" y2="140" stroke={GREEN} strokeWidth="2.6" markerEnd={`url(#${uid}-arr-green)`} />
        <line x1="282" y1="182" x2="311" y2="182" stroke={GREEN} strokeWidth="2.2" markerEnd={`url(#${uid}-arr-green)`} />
        <circle cx="282" cy="224" r="4.5" fill={PURPLE} />
        <text x="314" y="132" fill={GREEN} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">2v_CM</text>
        <text x="282" y="242" textAnchor="middle" fill={PURPLE} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">ICR: v = 0</text>

        <text x="176" y="266" textAnchor="middle" fill={MUTED} fontSize="11" fontFamily={FONT_MATH}>
          K = ½I_ICR ω² = ½(I_CM + MR²)ω² = ½Mv² + ½I_CM ω²
        </text>
      </g>

      {/* Right: Parallel Axis Theorem Geometric Proof */}
      <g transform="translate(376, 16)">
        <rect x="0" y="0" width="212" height="282" rx="8" fill="var(--surface-card)" fillOpacity="0.82" stroke={INK} strokeOpacity="0.18" />
        <text x="106" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">2. ทฤษฎีบทแกนขนาน</text>

        {/* Rigid body blob */}
        <path d="M 48 168 C 34 115, 86 68, 148 82 C 194 94, 198 164, 152 198 C 110 226, 58 210, 48 168 Z" fill={AMBER} fillOpacity="0.16" stroke={AMBER} strokeWidth="1.8" />

        {/* Pivot O, CM, and mass element dm */}
        <circle cx="62" cy="186" r="4" fill={RED} />
        <text x="48" y="198" fill={RED} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">O</text>

        <circle cx="118" cy="148" r="4.5" fill={BLUE} />
        <text x="122" y="164" fill={BLUE} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">CM</text>

        <circle cx="152" cy="106" r="4" fill={GREEN} />
        <text x="158" y="106" fill={GREEN} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">dm</text>

        {/* Vector triangle: r = d + r' */}
        <line x1="62" y1="186" x2="118" y2="148" stroke={RED} strokeWidth="2.2" markerEnd={`url(#${uid}-arr-red)`} />
        <line x1="118" y1="148" x2="152" y2="106" stroke={BLUE} strokeWidth="2.2" markerEnd={`url(#${uid}-arr-blue)`} />
        <line x1="62" y1="186" x2="152" y2="106" stroke={GREEN} strokeWidth="2.2" strokeDasharray="4,3" markerEnd={`url(#${uid}-arr-green)`} />

        <text x="92" y="180" fill={RED} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">d⃗</text>
        <text x="142" y="136" fill={BLUE} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">r⃗&apos;</text>
        <text x="86" y="138" fill={GREEN} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">r⃗</text>

        <text x="106" y="232" textAnchor="middle" fill={INK} fontSize="11.5" fontFamily={FONT_MATH}>|r⃗|² = |d⃗ + r⃗&apos;|² = d² + r&apos;² + 2d⃗·r⃗&apos;</text>
        <text x="106" y="250" textAnchor="middle" fill={MUTED} fontSize="11" fontFamily={FONT_MATH}>∫ r⃗&apos; dm = 0 (นิยามจุด CM)</text>
        <text x="106" y="270" textAnchor="middle" fill={BLUE} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">I = I_CM + Md²</text>
      </g>
    </svg>
  );
}

/**
 * 14. Kepler 2nd Law Swept Area Triangle + Effective Potential U_eff(r)
 */
export function KeplerEqualAreaTriangle() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 310" className="w-full h-auto block" role="img" aria-label="กฎข้อที่สองของเคปเลอร์พื้นที่กวาดเท่ากันและกราฟศักย์ยังผล">
      <ArrowDefs uid={uid} />
      {/* Left: Kepler Ellipse + Swept Triangle dA */}
      <g transform="translate(15, 16)">
        <rect x="0" y="0" width="276" height="278" rx="8" fill="var(--surface-card)" fillOpacity="0.8" stroke={INK} strokeOpacity="0.18" />
        <text x="138" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">1. พื้นที่สามเหลี่ยมกวาด dA = ½r² dθ</text>

        {/* Orbit ellipse */}
        <ellipse cx="145" cy="142" rx="108" ry="70" fill="none" stroke={BLUE} strokeWidth="2.2" />
        {/* Sun at left focus (82, 142) */}
        <circle cx="82" cy="142" r="9" fill={AMBER} />
        <text x="82" y="164" textAnchor="middle" fill={AMBER} fontSize="11" fontFamily={FONT_MATH} fontWeight="bold">M</text>

        {/* Swept wedge at aphelion (right side) */}
        <polygon points="82,142 246,115 251,148" fill={GREEN} fillOpacity="0.28" stroke={GREEN} strokeWidth="1.6" />
        {/* Swept wedge at perihelion (left side, wider angle!) */}
        <polygon points="82,142 42,115 44,172" fill={RED} fillOpacity="0.24" stroke={RED} strokeWidth="1.6" />

        <text x="195" y="138" fill={GREEN} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">dA</text>
        <text x="58" y="146" fill={RED} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">dA</text>
        <text x="155" y="116" fill={INK} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>r</text>
        <text x="242" y="108" fill={GREEN} fontSize="11" fontFamily={FONT_MATH}>r dθ</text>

        <text x="138" y="236" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">
          dA/dt = ½ r² θ̇ = L / (2m) = const
        </text>
        <text x="138" y="258" textAnchor="middle" fill={MUTED} fontSize="11" fontFamily={FONT_TH}>
          ใกล้ดวงอาทิตย์ (r เล็ก) ต้องวิ่งเร็วขึ้นเพื่อกวาดพื้นที่เท่าเดิม
        </text>
      </g>

      {/* Right: Effective Potential U_eff(r) */}
      <g transform="translate(306, 16)">
        <rect x="0" y="0" width="278" height="278" rx="8" fill="var(--surface-card)" fillOpacity="0.8" stroke={INK} strokeOpacity="0.18" />
        <text x="139" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">2. กราฟศักย์ยังผล U_eff(r)</text>

        <line x1="42" y1="252" x2="42" y2="42" stroke={INK} strokeWidth="1.7" markerEnd={`url(#${uid}-arr-ink)`} />
        <line x1="34" y1="150" x2="262" y2="150" stroke={INK} strokeWidth="1.7" markerEnd={`url(#${uid}-arr-ink)`} />
        <text x="24" y="50" fill={INK} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>U</text>
        <text x="260" y="164" fill={INK} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>r</text>

        {/* Centrifugal barrier +L^2/(2mr^2) dashed */}
        <path d="M 54 48 C 68 118, 120 142, 250 147" fill="none" stroke={RED} strokeWidth="1.4" strokeDasharray="4,3" />
        {/* Gravity -GMm/r dashed */}
        <path d="M 58 250 C 78 192, 130 164, 250 155" fill="none" stroke={GREEN} strokeWidth="1.4" strokeDasharray="4,3" />
        {/* Total U_eff(r) solid */}
        <path d="M 62 48 C 76 195, 102 222, 126 222 C 165 222, 200 170, 254 158" fill="none" stroke={BLUE} strokeWidth="3" />

        {/* Energy levels */}
        <line x1="42" y1="186" x2="242" y2="186" stroke={PURPLE} strokeWidth="1.7" strokeDasharray="5,3" />
        <circle cx="126" cy="222" r="4" fill={AMBER} />
        <text x="150" y="76" fill={RED} fontSize="11" fontFamily={FONT_MATH}>+L²/(2mr²) (แรงหนีศูนย์)</text>
        <text x="150" y="242" fill={GREEN} fontSize="11" fontFamily={FONT_MATH}>−GMm/r (แรงดึงดูด)</text>
        <text x="156" y="180" fill={PURPLE} fontSize="11" fontFamily={FONT_MATH} fontWeight="bold">E &lt; 0: วงรี (r_min, r_max)</text>
        <text x="126" y="266" textAnchor="middle" fill={AMBER} fontSize="11" fontFamily={FONT_TH} fontWeight="bold">จุดต่ำสุด = วงโคจรวงกลม (r₀)</text>
      </g>
    </svg>
  );
}

/**
 * 15. SHM Reference Circle Projection & Phase-Space Ellipse
 */
export function ShmPhasorCircleEllipse() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 305" className="w-full h-auto block" role="img" aria-label="เงาของวงกลมอ้างอิง SHM เฟสเซอร์ และวงรีเฟสสเปซ">
      <ArrowDefs uid={uid} />
      {/* Left: Reference Circle & Phasor Projection */}
      <g transform="translate(14, 16)">
        <rect x="0" y="0" width="334" height="274" rx="8" fill="var(--surface-card)" fillOpacity="0.8" stroke={INK} strokeOpacity="0.18" />
        <text x="167" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">1. เงาของวงกลมอ้างอิง (Phasor Circle → Cosine)</text>

        {/* Reference circle centered at (88, 152) radius 58 */}
        <circle cx="88" cy="152" r="58" fill={BLUE} fillOpacity="0.08" stroke={BLUE} strokeWidth="2" />
        <line x1="22" y1="152" x2="154" y2="152" stroke={MUTED} strokeWidth="1.2" />
        <line x1="88" y1="86" x2="88" y2="218" stroke={MUTED} strokeWidth="1.2" />

        {/* Phasor arrow at 42 deg above horizontal */}
        <line x1="88" y1="152" x2="131" y2="113" stroke={RED} strokeWidth="2.6" markerEnd={`url(#${uid}-arr-red)`} />
        <circle cx="131" cy="113" r="4" fill={RED} />
        <path d="M 114 152 A 26 26 0 0 0 107 134" fill="none" stroke={RED} strokeWidth="1.4" />
        <text x="112" y="146" fill={RED} fontSize="11" fontFamily={FONT_MATH}>ωt</text>
        <text x="98" y="124" fill={RED} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">A</text>

        {/* Horizontal projection dashed line to sine/cosine plot */}
        <line x1="131" y1="113" x2="205" y2="113" stroke={GREEN} strokeWidth="1.6" strokeDasharray="4,3" />
        {/* Sine wave axes */}
        <line x1="176" y1="152" x2="322" y2="152" stroke={INK} strokeWidth="1.5" markerEnd={`url(#${uid}-arr-ink)`} />
        <line x1="176" y1="220" x2="176" y2="82" stroke={INK} strokeWidth="1.5" markerEnd={`url(#${uid}-arr-ink)`} />
        <text x="318" y="166" fill={INK} fontSize="11.5" fontStyle="italic" fontFamily={FONT_MATH}>t</text>
        <text x="166" y="88" fill={INK} fontSize="11.5" fontStyle="italic" fontFamily={FONT_MATH}>x</text>

        {/* Sine wave */}
        <path d="M 176 152 Q 204 82, 232 152 T 288 152 T 318 118" fill="none" stroke={GREEN} strokeWidth="2.5" />
        <circle cx="205" cy="113" r="4" fill={GREEN} />

        <text x="167" y="244" textAnchor="middle" fill={INK} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">
          x(t) = A sin(ωt + φ)  ⇒  a = −ω²x
        </text>
        <text x="167" y="262" textAnchor="middle" fill={MUTED} fontSize="11" fontFamily={FONT_TH}>
          เฟสของ v นำ x อยู่ 90° และ a ตรงข้าม x เสมอ (180°)
        </text>
      </g>

      {/* Right: Phase-Space Energy Ellipse */}
      <g transform="translate(362, 16)">
        <rect x="0" y="0" width="224" height="274" rx="8" fill="var(--surface-card)" fillOpacity="0.8" stroke={INK} strokeOpacity="0.18" />
        <text x="112" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">2. วงรีเฟสสเปซ (Phase Space)</text>

        <line x1="112" y1="220" x2="112" y2="50" stroke={INK} strokeWidth="1.6" markerEnd={`url(#${uid}-arr-ink)`} />
        <line x1="24" y1="138" x2="204" y2="138" stroke={INK} strokeWidth="1.6" markerEnd={`url(#${uid}-arr-ink)`} />
        <text x="120" y="58" fill={INK} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>v</text>
        <text x="198" y="152" fill={INK} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>x</text>

        {/* Undamped closed ellipse */}
        <ellipse cx="112" cy="138" rx="70" ry="52" fill={PURPLE} fillOpacity="0.1" stroke={PURPLE} strokeWidth="2.4" />
        {/* Damped inward spiral */}
        <path d="M 182 138 C 182 178, 52 184, 52 138 C 52 102, 162 100, 162 138 C 162 162, 74 164, 74 138 C 74 120, 140 120, 140 138" fill="none" stroke={AMBER} strokeWidth="1.8" strokeDasharray="4,2" />

        <text x="176" y="130" fill={PURPLE} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">+A</text>
        <text x="118" y="80" fill={PURPLE} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">ωA</text>
        <text x="112" y="242" textAnchor="middle" fill={PURPLE} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">
          (x/A)² + (v/ωA)² = 1 (E = const)
        </text>
        <text x="112" y="261" textAnchor="middle" fill={AMBER} fontSize="11" fontFamily={FONT_TH}>
          เส้นประสีทอง: แบบหน่วง (Damped Spiral)
        </text>
      </g>
    </svg>
  );
}

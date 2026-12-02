// src/components/textbook/diagrams/OpticsWavesModernDiagrams.tsx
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
 * 28. Thin Lens / Spherical Mirror Similar-Triangle Geometric Proof of 1/u + 1/v = 1/f
 */
export function OpticsMirrorSimilarTriangles() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 300" className="w-full h-auto block" role="img" aria-label="การพิสูจน์สมการเลนส์บางและกระจกโค้ง 1/u + 1/v = 1/f ด้วยสามเหลี่ยมคล้าย">
      <ArrowDefs uid={uid} />
      {/* Optical axis */}
      <line x1="25" y1="162" x2="575" y2="162" stroke={INK} strokeWidth="1.6" />

      {/* Thin converging lens at x = 285 */}
      <path d="M 285 48 Q 302 162, 285 268 Q 268 162, 285 48 Z" fill={BLUE} fillOpacity="0.16" stroke={BLUE} strokeWidth="2.2" />
      <line x1="285" y1="42" x2="285" y2="274" stroke={BLUE} strokeWidth="1.2" strokeDasharray="4,3" />

      {/* Focus points F at x=195 and F' at x=375 (f = 90) */}
      <circle cx="195" cy="162" r="3.5" fill={INK} />
      <circle cx="375" cy="162" r="3.5" fill={INK} />
      <text x="195" y="180" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">F</text>
      <text x="375" y="180" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">F&apos;</text>

      {/* Object at x = 105 (u = 180 = 2f), height h = 76 -> top (105, 86) */}
      {/* Image at x = 465 (v = 180 = 2f), height h' = -76 -> bottom (465, 238) */}
      {/* Let's use u = 150 (x=135), f = 90 => 1/v = 1/90 - 1/150 = 2/450 => v = 225 (x=510), h=60 -> h'=-90 */}
      {/* Similar triangle shading 1 (blue): O-top-lens-center & lens-center-image */}
      <polygon points="135,162 135,102 285,162" fill={BLUE} fillOpacity="0.14" />
      <polygon points="285,162 510,162 510,252" fill={BLUE} fillOpacity="0.14" />

      {/* Similar triangle shading 2 (amber): lens-top-F' & F'-image */}
      <polygon points="285,162 285,102 375,162" fill={AMBER} fillOpacity="0.2" />
      <polygon points="375,162 510,162 510,252" fill={AMBER} fillOpacity="0.16" />

      {/* Object arrow */}
      <line x1="135" y1="162" x2="135" y2="104" stroke={GREEN} strokeWidth="3.2" markerEnd={`url(#${uid}-arr-green)`} />
      <text x="122" y="136" fill={GREEN} fontSize="13.5" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">h</text>

      {/* Image arrow */}
      <line x1="510" y1="162" x2="510" y2="250" stroke={RED} strokeWidth="3.2" markerEnd={`url(#${uid}-arr-red)`} />
      <text x="520" y="214" fill={RED} fontSize="13.5" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">h&apos;</text>

      {/* Principal Ray 1: parallel then through F' */}
      <line x1="135" y1="102" x2="285" y2="102" stroke={AMBER} strokeWidth="2.2" markerEnd={`url(#${uid}-arr-amber)`} />
      <line x1="285" y1="102" x2="510" y2="252" stroke={AMBER} strokeWidth="2.2" markerEnd={`url(#${uid}-arr-amber)`} />

      {/* Principal Ray 2: straight through optical center O */}
      <line x1="135" y1="102" x2="510" y2="252" stroke={BLUE} strokeWidth="2.2" markerEnd={`url(#${uid}-arr-blue)`} />

      {/* Distance braces u, f, v */}
      <line x1="135" y1="274" x2="285" y2="274" stroke={GREEN} strokeWidth="1.6" markerStart={`url(#${uid}-arr-green)`} markerEnd={`url(#${uid}-arr-green)`} />
      <text x="210" y="290" textAnchor="middle" fill={GREEN} fontSize="13" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">u</text>

      <line x1="285" y1="274" x2="510" y2="274" stroke={RED} strokeWidth="1.6" markerStart={`url(#${uid}-arr-red)`} markerEnd={`url(#${uid}-arr-red)`} />
      <text x="398" y="290" textAnchor="middle" fill={RED} fontSize="13" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">v</text>

      <line x1="285" y1="196" x2="375" y2="196" stroke={AMBER} strokeWidth="1.5" markerStart={`url(#${uid}-arr-amber)`} markerEnd={`url(#${uid}-arr-amber)`} />
      <text x="330" y="210" textAnchor="middle" fill={AMBER} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">f</text>

      {/* Proof Equation Banner */}
      <rect x="318" y="18" width="266" height="72" rx="7" fill="var(--surface-card)" fillOpacity="0.9" stroke={INK} strokeOpacity="0.2" />
      <text x="451" y="39" textAnchor="middle" fill={BLUE} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">
        △สีฟ้าคล้ายกัน:  h&apos;/h = v/u
      </text>
      <text x="451" y="58" textAnchor="middle" fill={AMBER} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">
        △สีส้มคล้ายกัน:  h&apos;/h = (v − f)/f
      </text>
      <text x="451" y="79" textAnchor="middle" fill={RED} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">
        ⇒ v/u = v/f − 1  ⇔  1/u + 1/v = 1/f
      </text>
    </svg>
  );
}

/**
 * 29. Geometric Wavefront Proof of Snell's Law (Huygens + Fermat) & Brewster's Angle
 */
export function OpticsSnellWavefrontFermat() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 305" className="w-full h-auto block" role="img" aria-label="การพิสูจน์กฎของสเนลล์จากเรขาคณิตหน้าคลื่นฮอยเกนส์">
      <ArrowDefs uid={uid} />
      {/* Medium 2 shaded below interface y = 152 */}
      <rect x="20" y="152" width="365" height="134" fill={BLUE} fillOpacity="0.12" />
      <line x1="20" y1="152" x2="385" y2="152" stroke={INK} strokeWidth="2.4" />
      <text x="34" y="42" fill={INK} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">ตัวกลาง 1 (n₁, v₁ = c/n₁)</text>
      <text x="34" y="274" fill={BLUE} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">ตัวกลาง 2 (n₂ &gt; n₁, v₂ = c/n₂)</text>

      {/* Normal lines at A(115, 152) and B(275, 152) */}
      <line x1="115" y1="45" x2="115" y2="255" stroke={MUTED} strokeWidth="1.3" strokeDasharray="4,3" />

      {/* Incident parallel rays hitting A(115,152) and B(275,152) at angle theta1 = 48 deg */}
      <line x1="45" y1="78" x2="115" y2="152" stroke={RED} strokeWidth="2.4" markerEnd={`url(#${uid}-arr-red)`} />
      <line x1="155" y1="26" x2="275" y2="152" stroke={RED} strokeWidth="2.4" markerEnd={`url(#${uid}-arr-red)`} />

      {/* Incident wavefront AC perpendicular to rays: A(115,152) to C(202, 75) */}
      <line x1="115" y1="152" x2="202" y2="75" stroke={AMBER} strokeWidth="3" />
      <polygon points="115,152 275,152 202,75" fill={AMBER} fillOpacity="0.18" />

      {/* Refracted rays in medium 2 at smaller angle theta2 = 28 deg */}
      <line x1="115" y1="152" x2="176" y2="262" stroke={BLUE} strokeWidth="2.4" markerEnd={`url(#${uid}-arr-blue)`} />
      <line x1="275" y1="152" x2="332" y2="255" stroke={BLUE} strokeWidth="2.4" markerEnd={`url(#${uid}-arr-blue)`} />

      {/* Refracted wavefront DB perpendicular to refracted rays: D(148, 212) to B(275, 152) */}
      <line x1="148" y1="212" x2="275" y2="152" stroke={GREEN} strokeWidth="3" />
      <polygon points="115,152 275,152 148,212" fill={GREEN} fillOpacity="0.18" />

      {/* Labels A, B, C, D */}
      <text x="100" y="168" fill={INK} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">A</text>
      <text x="282" y="148" fill={INK} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">B</text>
      <text x="206" y="70" fill={AMBER} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">C</text>
      <text x="134" y="224" fill={GREEN} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">D</text>

      <text x="242" y="108" fill={RED} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">v₁Δt</text>
      <text x="122" y="192" fill={BLUE} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">v₂Δt</text>
      <text x="90" y="114" fill={RED} fontSize="12.5" fontStyle="italic" fontFamily={FONT_MATH}>θ₁</text>
      <text x="122" y="220" fill={BLUE} fontSize="12.5" fontStyle="italic" fontFamily={FONT_MATH}>θ₂</text>

      {/* Right panel: Geometric right-triangle proof */}
      <rect x="402" y="20" width="186" height="266" rx="8" fill="var(--surface-card)" fillOpacity="0.88" stroke={INK} strokeOpacity="0.2" />
      <text x="495" y="42" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">พิสูจน์จากสามเหลี่ยมมุมฉาก</text>
      <line x1="414" y1="52" x2="576" y2="52" stroke={INK} strokeOpacity="0.18" />

      <text x="414" y="76" fill={AMBER} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">△ABC: sin θ₁ = CB / AB</text>
      <text x="424" y="94" fill={INK} fontSize="12" fontFamily={FONT_MATH}>= (v₁ Δt) / AB</text>

      <text x="414" y="122" fill={GREEN} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">△ABD: sin θ₂ = AD / AB</text>
      <text x="424" y="140" fill={INK} fontSize="12" fontFamily={FONT_MATH}>= (v₂ Δt) / AB</text>

      <text x="414" y="168" fill={INK} fontSize="12" fontFamily={FONT_MATH}>หารกัน (ตัด AB และ Δt):</text>
      <text x="414" y="188" fill={BLUE} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">sinθ₁ / sinθ₂ = v₁ / v₂ = n₂ / n₁</text>

      <rect x="414" y="202" width="162" height="36" rx="5" fill={RED} fillOpacity="0.14" stroke={RED} strokeWidth="1.5" />
      <text x="495" y="225" textAnchor="middle" fill={RED} fontSize="13.5" fontFamily={FONT_MATH} fontWeight="bold">n₁ sin θ₁ = n₂ sin θ₂</text>

      <text x="495" y="256" textAnchor="middle" fill={PURPLE} fontSize="11" fontFamily={FONT_TH} fontWeight="bold">มุมบริวสเตอร์ (รังสีตั้งฉากกัน):</text>
      <text x="495" y="274" textAnchor="middle" fill={PURPLE} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">θ_B + θ₂ = 90° ⇒ tan θ_B = n₂/n₁</text>
    </svg>
  );
}

/**
 * 30. Standing Wave Harmonics & Asymmetric Doppler Wavefront Circles
 */
export function WavesSuperpositionStandingDoppler() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 300" className="w-full h-auto block" role="img" aria-label="คลื่นนิ่งบนเส้นเชือกและวงกลมหน้าคลื่นปรากฏการณ์ดอปเพลอร์">
      <ArrowDefs uid={uid} />
      {/* Left: Standing Wave Nodes & Antinodes (n=3) */}
      <g transform="translate(14, 16)">
        <rect x="0" y="0" width="276" height="268" rx="8" fill="var(--surface-card)" fillOpacity="0.8" stroke={INK} strokeOpacity="0.18" />
        <text x="138" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">1. คลื่นนิ่ง (Standing Wave: n = 3)</text>

        {/* Fixed walls */}
        <line x1="28" y1="68" x2="28" y2="188" stroke={INK} strokeWidth="3.5" />
        <line x1="248" y1="68" x2="248" y2="188" stroke={INK} strokeWidth="3.5" />
        <line x1="28" y1="128" x2="248" y2="128" stroke={MUTED} strokeWidth="1.2" strokeDasharray="4,3" />

        {/* Upper and lower standing wave envelopes (3 half-wavelengths) */}
        <path d="M 28 128 Q 64.7 68, 101.3 128 T 174.7 128 T 248 128" fill="none" stroke={BLUE} strokeWidth="2.8" />
        <path d="M 28 128 Q 64.7 188, 101.3 128 T 174.7 128 T 248 128" fill="none" stroke={RED} strokeWidth="2.2" strokeDasharray="5,3" />

        {/* Nodes */}
        {[28, 101.3, 174.7, 248].map((x) => (
          <circle key={x} cx={x} cy="128" r="4" fill={INK} />
        ))}
        <text x="101" y="148" textAnchor="middle" fill={INK} fontSize="11" fontFamily={FONT_MATH} fontWeight="bold">N</text>
        <text x="175" y="148" textAnchor="middle" fill={INK} fontSize="11" fontFamily={FONT_MATH} fontWeight="bold">N</text>
        <text x="65" y="88" textAnchor="middle" fill={BLUE} fontSize="11" fontFamily={FONT_MATH} fontWeight="bold">A</text>
        <text x="138" y="176" textAnchor="middle" fill={RED} fontSize="11" fontFamily={FONT_MATH} fontWeight="bold">A</text>

        {/* Half-wavelength brace */}
        <line x1="101.3" y1="196" x2="174.7" y2="196" stroke={GREEN} strokeWidth="1.8" markerStart={`url(#${uid}-arr-green)`} markerEnd={`url(#${uid}-arr-green)`} />
        <text x="138" y="214" textAnchor="middle" fill={GREEN} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">λ/2 = L/n</text>
        <text x="138" y="238" textAnchor="middle" fill={INK} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">y = 2A sin(kx) cos(ωt)</text>
        <text x="138" y="256" textAnchor="middle" fill={MUTED} fontSize="11" fontFamily={FONT_MATH}>f_n = n(v / 2L), v = √(T/μ)</text>
      </g>

      {/* Right: Doppler Effect Moving Source Circles */}
      <g transform="translate(306, 16)">
        <rect x="0" y="0" width="280" height="268" rx="8" fill="var(--surface-card)" fillOpacity="0.8" stroke={INK} strokeOpacity="0.18" />
        <text x="140" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">2. เรขาคณิตดอปเพลอร์ (แหล่งกำเนิดวิ่ง v_s)</text>

        {/* Nested non-concentric wavefront circles shifted rightward */}
        <circle cx="110" cy="134" r="88" fill="none" stroke={BLUE} strokeWidth="1.5" strokeOpacity="0.55" />
        <circle cx="132" cy="134" r="64" fill="none" stroke={BLUE} strokeWidth="1.8" strokeOpacity="0.72" />
        <circle cx="154" cy="134" r="40" fill="none" stroke={BLUE} strokeWidth="2.1" />
        <circle cx="176" cy="134" r="16" fill="none" stroke={BLUE} strokeWidth="2.4" />

        {/* Moving source dot */}
        <circle cx="186" cy="134" r="5" fill={RED} />
        <line x1="186" y1="134" x2="232" y2="134" stroke={RED} strokeWidth="2.4" markerEnd={`url(#${uid}-arr-red)`} />
        <text x="218" y="124" fill={RED} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">v_s</text>

        {/* Front compressed lambda' vs back stretched lambda'' */}
        <text x="228" y="176" textAnchor="middle" fill={RED} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">λ_หน้า = (v−v_s)T</text>
        <text x="58" y="176" textAnchor="middle" fill={GREEN} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">λ_หลัง = (v+v_s)T</text>

        <text x="140" y="240" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">
          f_obs = f₀ · (v ± v_o) / (v ∓ v_s)
        </text>
        <text x="140" y="258" textAnchor="middle" fill={MUTED} fontSize="10.8" fontFamily={FONT_TH}>
          ด้านหน้าคลื่นถูกบีบอัด (ความถี่สูงขึ้น) • ด้านหลังคลื่นถูกยืดออก
        </text>
      </g>
    </svg>
  );
}

/**
 * 31. Hamilton's Principle Varied Path q(t) + eps*eta(t) Geometry
 */
export function TphoLagrangianVariation() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 295" className="w-full h-auto block" role="img" aria-label="การแปรผันวิถี q(t) + epsilon*eta(t) ในหลักการแอกชันต่ำสุดของแฮมิลตัน">
      <ArrowDefs uid={uid} />
      {/* Axes */}
      <line x1="58" y1="255" x2="58" y2="30" stroke={INK} strokeWidth="2" markerEnd={`url(#${uid}-arr-ink)`} />
      <line x1="46" y1="245" x2="405" y2="245" stroke={INK} strokeWidth="2" markerEnd={`url(#${uid}-arr-ink)`} />
      <text x="40" y="38" fill={INK} fontSize="14" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">q(t)</text>
      <text x="408" y="250" fill={INK} fontSize="14" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">t</text>

      {/* Endpoints t1, t2 vertical guides */}
      <line x1="102" y1="186" x2="102" y2="245" stroke={MUTED} strokeWidth="1.4" strokeDasharray="4,3" />
      <line x1="358" y1="92" x2="358" y2="245" stroke={MUTED} strokeWidth="1.4" strokeDasharray="4,3" />
      <text x="102" y="262" textAnchor="middle" fill={INK} fontSize="13" fontStyle="italic" fontFamily={FONT_MATH}>t₁</text>
      <text x="358" y="262" textAnchor="middle" fill={INK} fontSize="13" fontStyle="italic" fontFamily={FONT_MATH}>t₂</text>

      {/* True physical path q(t) */}
      <path d="M 102 186 C 175 182, 265 135, 358 92" fill="none" stroke={BLUE} strokeWidth="3.2" />
      {/* Varied path q(t) + eps*eta(t) pinned at endpoints */}
      <path d="M 102 186 C 165 92, 255 44, 358 92" fill="none" stroke={RED} strokeWidth="2.4" strokeDasharray="6,4" />
      {/* Second varied path below */}
      <path d="M 102 186 C 185 224, 285 182, 358 92" fill="none" stroke={PURPLE} strokeWidth="1.8" strokeDasharray="3,3" strokeOpacity="0.7" />

      {/* Vertical variation arrow eps*eta(t) */}
      <line x1="226" y1="152" x2="226" y2="86" stroke={GREEN} strokeWidth="2.4" markerEnd={`url(#${uid}-arr-green)`} />
      <text x="234" y="124" fill={GREEN} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">ε η(t)</text>

      {/* Pinned endpoints */}
      <circle cx="102" cy="186" r="5" fill={INK} />
      <circle cx="358" cy="92" r="5" fill={INK} />
      <text x="72" y="176" fill={INK} fontSize="11.5" fontFamily={FONT_MATH}>η(t₁)=0</text>
      <text x="336" y="76" fill={INK} fontSize="11.5" fontFamily={FONT_MATH}>η(t₂)=0</text>

      <text x="286" y="160" fill={BLUE} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">วิถีจริง q(t) (δS = 0)</text>
      <text x="160" y="64" fill={RED} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">q̃(t) = q(t) + εη(t)</text>

      {/* Right panel: Euler-Lagrange proof box */}
      <rect x="422" y="24" width="166" height="248" rx="8" fill="var(--surface-card)" fillOpacity="0.9" stroke={INK} strokeOpacity="0.2" />
      <text x="505" y="46" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">แคลคูลัสของการแปรผัน</text>
      <line x1="434" y1="56" x2="576" y2="56" stroke={INK} strokeOpacity="0.18" />

      <text x="505" y="80" textAnchor="middle" fill={BLUE} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">S = ∫ L(q, q̇, t) dt</text>
      <text x="505" y="106" textAnchor="middle" fill={INK} fontSize="11.5" fontFamily={FONT_TH}>เงื่อนไขจุดนิ่ง (Stationary):</text>
      <text x="505" y="126" textAnchor="middle" fill={RED} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">dS/dε |_(ε=0) = 0</text>
      <text x="505" y="152" textAnchor="middle" fill={GREEN} fontSize="11" fontFamily={FONT_TH}>อินทิเกรตทีละส่วน (พจน์ขอบ = 0)</text>
      <text x="505" y="170" textAnchor="middle" fill={GREEN} fontSize="11" fontFamily={FONT_MATH}>เพราะ η(t₁) = η(t₂) = 0</text>

      <rect x="432" y="188" width="146" height="44" rx="5" fill={AMBER} fillOpacity="0.18" stroke={AMBER} strokeWidth="1.5" />
      <text x="505" y="214" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">d/dt(∂L/∂q̇) = ∂L/∂q</text>
      <text x="505" y="256" textAnchor="middle" fill={PURPLE} fontSize="11" fontFamily={FONT_TH} fontWeight="bold">สมมาตร → กฎอนุรักษ์ (Noether)</text>
    </svg>
  );
}

/**
 * 32. Coupled Oscillators Normal Modes (Symmetric vs Antisymmetric)
 */
export function TphoCoupledNormalModes() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 295" className="w-full h-auto block" role="img" aria-label="โหมดการสั่นปกติแบบสมมาตรและปฏิสมมาตรของระบบตัวสั่นคู่ควบ">
      <ArrowDefs uid={uid} />
      {/* Mode 1: Symmetric (in-phase) */}
      <g transform="translate(18, 18)">
        <rect x="0" y="0" width="564" height="118" rx="8" fill="var(--surface-card)" fillOpacity="0.82" stroke={INK} strokeOpacity="0.18" />
        <text x="16" y="24" fill={BLUE} fontSize="13" fontFamily={FONT_TH} fontWeight="bold">
          โหมดปกติที่ 1 (Symmetric / In-Phase): x₁ = +x₂  ⇒  สปริงกลางไม่ยืดไม่หด!
        </text>
        {/* Walls */}
        <line x1="36" y1="42" x2="36" y2="98" stroke={INK} strokeWidth="3.5" />
        <line x1="528" y1="42" x2="528" y2="98" stroke={INK} strokeWidth="3.5" />
        {/* Springs */}
        <path d="M 36 70 L 60 70 L 70 58 L 82 82 L 94 58 L 106 82 L 118 58 L 130 70 L 160 70" fill="none" stroke={BLUE} strokeWidth="2.2" />
        <path d="M 208 70 L 245 70 L 257 60 L 269 80 L 281 60 L 293 80 L 305 60 L 317 70 L 354 70" fill="none" stroke={MUTED} strokeWidth="2" strokeDasharray="4,2" />
        <path d="M 402 70 L 424 70 L 434 58 L 446 82 L 458 58 L 470 82 L 482 58 L 494 70 L 528 70" fill="none" stroke={BLUE} strokeWidth="2.2" />
        {/* Masses */}
        <rect x="160" y="50" width="48" height="40" rx="5" fill={BLUE} fillOpacity="0.22" stroke={BLUE} strokeWidth="2.2" />
        <text x="184" y="75" textAnchor="middle" fill={INK} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">m</text>
        <rect x="354" y="50" width="48" height="40" rx="5" fill={BLUE} fillOpacity="0.22" stroke={BLUE} strokeWidth="2.2" />
        <text x="378" y="75" textAnchor="middle" fill={INK} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">m</text>
        {/* Motion arrows same direction */}
        <line x1="168" y1="42" x2="210" y2="42" stroke={GREEN} strokeWidth="2.4" markerEnd={`url(#${uid}-arr-green)`} />
        <line x1="362" y1="42" x2="404" y2="42" stroke={GREEN} strokeWidth="2.4" markerEnd={`url(#${uid}-arr-green)`} />
        <text x="282" y="104" textAnchor="middle" fill={BLUE} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">
          ω₁ = √(k / m)  (ความถี่ต่ำสุด)
        </text>
      </g>

      {/* Mode 2: Antisymmetric (out-of-phase) */}
      <g transform="translate(18, 152)">
        <rect x="0" y="0" width="564" height="126" rx="8" fill="var(--surface-card)" fillOpacity="0.82" stroke={INK} strokeOpacity="0.18" />
        <text x="16" y="24" fill={RED} fontSize="13" fontFamily={FONT_TH} fontWeight="bold">
          โหมดปกติที่ 2 (Antisymmetric / Out-of-Phase): x₁ = −x₂  ⇒  กึ่งกลางสปริง k_c เป็นจุดตรึง (Node)!
        </text>
        {/* Walls */}
        <line x1="36" y1="42" x2="36" y2="98" stroke={INK} strokeWidth="3.5" />
        <line x1="528" y1="42" x2="528" y2="98" stroke={INK} strokeWidth="3.5" />
        {/* Virtual wall at midpoint */}
        <line x1="282" y1="46" x2="282" y2="96" stroke={PURPLE} strokeWidth="2" strokeDasharray="4,3" />
        <circle cx="282" cy="70" r="4.5" fill={PURPLE} />

        {/* Springs */}
        <path d="M 36 70 L 60 70 L 70 58 L 82 82 L 94 58 L 106 82 L 118 58 L 130 70 L 160 70" fill="none" stroke={RED} strokeWidth="2.2" />
        <path d="M 208 70 L 228 70 L 236 56 L 246 84 L 256 56 L 266 84 L 274 70 L 290 70 L 298 56 L 308 84 L 318 56 L 328 84 L 336 70 L 354 70" fill="none" stroke={RED} strokeWidth="2.4" />
        <path d="M 402 70 L 424 70 L 434 58 L 446 82 L 458 58 L 470 82 L 482 58 L 494 70 L 528 70" fill="none" stroke={RED} strokeWidth="2.2" />
        {/* Masses */}
        <rect x="160" y="50" width="48" height="40" rx="5" fill={RED} fillOpacity="0.2" stroke={RED} strokeWidth="2.2" />
        <text x="184" y="75" textAnchor="middle" fill={INK} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">m</text>
        <rect x="354" y="50" width="48" height="40" rx="5" fill={RED} fillOpacity="0.2" stroke={RED} strokeWidth="2.2" />
        <text x="378" y="75" textAnchor="middle" fill={INK} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">m</text>
        {/* Opposite motion arrows */}
        <line x1="168" y1="42" x2="210" y2="42" stroke={RED} strokeWidth="2.4" markerEnd={`url(#${uid}-arr-red)`} />
        <line x1="396" y1="42" x2="354" y2="42" stroke={RED} strokeWidth="2.4" markerEnd={`url(#${uid}-arr-red)`} />
        <text x="282" y="112" textAnchor="middle" fill={RED} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">
          ครึ่งสปริงแข็งขึ้น 2 เท่า (2k_c)  ⇒  k_eff = k + 2k_c  ⇒  ω₂ = √((k + 2k_c)/m)
        </text>
      </g>
    </svg>
  );
}

/**
 * 33. Geometric Phasor Polygon Proof of N-Slit Interference + Newton's Rings Chord Geometry
 */
export function TphoPhasorPolygonNewtonsRings() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 310" className="w-full h-auto block" role="img" aria-label="การพิสูจน์การแทรกสอด N สลิตด้วยรูปหลายเหลี่ยมเฟสเซอร์และเรขาคณิตวงแหวนนิวตัน">
      <ArrowDefs uid={uid} />
      {/* Left: N-Slit Phasor Polygon inscribed in circle of radius R_ph */}
      <g transform="translate(14, 16)">
        <rect x="0" y="0" width="290" height="278" rx="8" fill="var(--surface-card)" fillOpacity="0.82" stroke={INK} strokeOpacity="0.18" />
        <text x="145" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">1. รูปหลายเหลี่ยมเฟสเซอร์ (N สลิต)</text>

        {/* Circumcircle centered at (145, 160), radius 96 */}
        <circle cx="145" cy="160" r="96" fill="none" stroke={GRID} strokeWidth="1.6" strokeDasharray="4,3" />
        <circle cx="145" cy="160" r="3" fill={INK} />

        {/* 4 Equal Phasor chords tilted successively by delta = 28 deg around top arc */}
        {/* Points on circle (R=96) at angles -146, -118, -90, -62, -34 deg */}
        {/* P0=(65.4, 106.3), P1=(99.9, 75.2), P2=(145, 64), P3=(190.1, 75.2), P4=(224.6, 106.3) */}
        <line x1="65.4" y1="106.3" x2="99.9" y2="75.2" stroke={BLUE} strokeWidth="2.8" markerEnd={`url(#${uid}-arr-blue)`} />
        <line x1="99.9" y1="75.2" x2="145" y2="64" stroke={BLUE} strokeWidth="2.8" markerEnd={`url(#${uid}-arr-blue)`} />
        <line x1="145" y1="64" x2="190.1" y2="75.2" stroke={BLUE} strokeWidth="2.8" markerEnd={`url(#${uid}-arr-blue)`} />
        <line x1="190.1" y1="75.2" x2="224.6" y2="106.3" stroke={BLUE} strokeWidth="2.8" markerEnd={`url(#${uid}-arr-blue)`} />

        {/* Resultant chord E_R from P0 to P4 */}
        <line x1="65.4" y1="106.3" x2="224.6" y2="106.3" stroke={RED} strokeWidth="3" markerEnd={`url(#${uid}-arr-red)`} />
        <text x="145" y="122" textAnchor="middle" fill={RED} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">E_R = 2R sin(Nδ/2)</text>

        {/* Radii to P0, P1, P4 */}
        <line x1="145" y1="160" x2="65.4" y2="106.3" stroke={MUTED} strokeWidth="1.4" strokeDasharray="3,3" />
        <line x1="145" y1="160" x2="99.9" y2="75.2" stroke={MUTED} strokeWidth="1.4" strokeDasharray="3,3" />
        <line x1="145" y1="160" x2="224.6" y2="106.3" stroke={MUTED} strokeWidth="1.4" strokeDasharray="3,3" />
        <text x="108" y="144" fill={MUTED} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>R</text>
        <text x="115" y="126" fill={GREEN} fontSize="11" fontFamily={FONT_MATH} fontWeight="bold">δ</text>
        <text x="145" y="182" textAnchor="middle" fill={PURPLE} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">มุมรวม Nδ</text>
        <text x="122" y="56" fill={BLUE} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">E₀ = 2R sin(δ/2)</text>

        <text x="145" y="244" textAnchor="middle" fill={RED} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">
          E_R / E₀ = sin(Nδ/2) / sin(δ/2)
        </text>
        <text x="145" y="264" textAnchor="middle" fill={MUTED} fontSize="10.8" fontFamily={FONT_TH}>
          หารคอร์ดรวมด้วยคอร์ดเดี่ยว → ตัดรัศมี R ทิ้งทันที!
        </text>
      </g>

      {/* Right: Newton's Rings Intersecting Chord Theorem (r^2 = t(2R - t) ≈ 2Rt) */}
      <g transform="translate(316, 16)">
        <rect x="0" y="0" width="270" height="278" rx="8" fill="var(--surface-card)" fillOpacity="0.82" stroke={INK} strokeOpacity="0.18" />
        <text x="135" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">2. เรขาคณิตวงแหวนนิวตัน</text>

        {/* Glass flat base at y = 205 */}
        <rect x="24" y="205" width="222" height="16" fill={BLUE} fillOpacity="0.18" stroke={BLUE} strokeWidth="1.8" />
        {/* Big curved lens circle touching base at (135, 205), center (135, 95), R = 110 */}
        <path d="M 40 150 A 110 110 0 0 0 230 150" fill={AMBER} fillOpacity="0.14" stroke={AMBER} strokeWidth="2.4" />
        <circle cx="135" cy="95" r="3.5" fill={INK} />
        <text x="142" y="92" fill={INK} fontSize="12" fontFamily={FONT_MATH}>O</text>

        {/* Vertical radius R down to contact point (135, 205) */}
        <line x1="135" y1="95" x2="135" y2="205" stroke={INK} strokeWidth="1.6" strokeDasharray="4,3" />

        {/* Right triangle: O(135,95) to P(205, 180) on arc -> horizontal r = 70, vertical R-t = 85 */}
        <line x1="135" y1="95" x2="205" y2="180" stroke={RED} strokeWidth="2.2" />
        <line x1="135" y1="180" x2="205" y2="180" stroke={GREEN} strokeWidth="2.4" />
        <line x1="205" y1="180" x2="205" y2="205" stroke={PURPLE} strokeWidth="2.6" />

        <text x="176" y="132" fill={RED} fontSize="12.5" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">R</text>
        <text x="170" y="174" textAnchor="middle" fill={GREEN} fontSize="12.5" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">r</text>
        <text x="215" y="196" fill={PURPLE} fontSize="12.5" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">t</text>
        <text x="112" y="148" fill={INK} fontSize="11.5" fontFamily={FONT_MATH}>R−t</text>

        <text x="135" y="242" textAnchor="middle" fill={INK} fontSize="12" fontFamily={FONT_MATH}>
          R² = r² + (R−t)² ⇒ r² = 2Rt − t² ≈ 2Rt
        </text>
        <text x="135" y="262" textAnchor="middle" fill={PURPLE} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">
          วงมืด (เฟสกลับ π): 2t = mλ ⇒ r_m = √(mλR)
        </text>
      </g>
    </svg>
  );
}

/**
 * 34. Light-Clock Pythagorean Proof of gamma + Minkowski Spacetime Diagram
 */
export function TphoMinkowskiLightClock() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 310" className="w-full h-auto block" role="img" aria-label="การพิสูจน์การยืดเวลาด้วยสามเหลี่ยมพีทาโกรัสนาฬิกาแสงและแผนภาพกาลอวกาศมินคอฟสกี">
      <ArrowDefs uid={uid} />
      {/* Left: Light Clock Pythagorean Proof */}
      <g transform="translate(14, 16)">
        <rect x="0" y="0" width="272" height="278" rx="8" fill="var(--surface-card)" fillOpacity="0.82" stroke={INK} strokeOpacity="0.18" />
        <text x="136" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">1. นาฬิกาแสง (พิสูจน์ γ ด้วยพีทาโกรัส)</text>

        {/* Mirrors */}
        <line x1="36" y1="68" x2="236" y2="68" stroke={BLUE} strokeWidth="3.2" />
        <line x1="36" y1="186" x2="236" y2="186" stroke={BLUE} strokeWidth="3.2" />

        {/* Right triangle: vertical L = c*dtau/2, horizontal v*dt/2, hypotenuse c*dt/2 */}
        <polygon points="56,186 136,186 136,68" fill={AMBER} fillOpacity="0.2" stroke="none" />
        <line x1="136" y1="186" x2="136" y2="68" stroke={GREEN} strokeWidth="2.2" strokeDasharray="4,3" />
        <line x1="56" y1="186" x2="136" y2="68" stroke={RED} strokeWidth="2.8" markerEnd={`url(#${uid}-arr-red)`} />
        <line x1="136" y1="68" x2="216" y2="186" stroke={RED} strokeWidth="2.8" markerEnd={`url(#${uid}-arr-red)`} />
        <line x1="56" y1="186" x2="136" y2="186" stroke={BLUE} strokeWidth="2.4" markerEnd={`url(#${uid}-arr-blue)`} />

        {/* Right angle box */}
        <rect x="124" y="174" width="12" height="12" fill="none" stroke={INK} strokeWidth="1.4" />

        <text x="142" y="132" fill={GREEN} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">L = ½cΔτ</text>
        <text x="64" y="118" fill={RED} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">½cΔt</text>
        <text x="96" y="204" textAnchor="middle" fill={BLUE} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">½vΔt</text>

        <text x="136" y="232" textAnchor="middle" fill={INK} fontSize="12" fontFamily={FONT_MATH}>
          (cΔt)² = (vΔt)² + (cΔτ)²
        </text>
        <text x="136" y="256" textAnchor="middle" fill={RED} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">
          Δt = γΔτ ,  γ = 1 / √(1 − v²/c²)
        </text>
      </g>

      {/* Right: Minkowski Spacetime Diagram (ct, x) vs (ct', x') */}
      <g transform="translate(302, 16)">
        <rect x="0" y="0" width="284" height="278" rx="8" fill="var(--surface-card)" fillOpacity="0.82" stroke={INK} strokeOpacity="0.18" />
        <text x="142" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">2. แผนภาพกาลอวกาศมินคอฟสกี</text>

        {/* Origin at (142, 198) */}
        <line x1="142" y1="242" x2="142" y2="42" stroke={INK} strokeWidth="1.8" markerEnd={`url(#${uid}-arr-ink)`} />
        <line x1="28" y1="198" x2="262" y2="198" stroke={INK} strokeWidth="1.8" markerEnd={`url(#${uid}-arr-ink)`} />
        <text x="122" y="50" fill={INK} fontSize="12.5" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">ct</text>
        <text x="260" y="214" fill={INK} fontSize="12.5" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">x</text>

        {/* Light Cone (45 deg) */}
        <line x1="142" y1="198" x2="254" y2="86" stroke={AMBER} strokeWidth="2.2" strokeDasharray="5,3" />
        <line x1="142" y1="198" x2="36" y2="92" stroke={AMBER} strokeWidth="2.2" strokeDasharray="5,3" />
        <text x="248" y="80" textAnchor="end" fill={AMBER} fontSize="11" fontFamily={FONT_MATH} fontWeight="bold">กรวยแสง x = ct</text>

        {/* Tilted primed axes ct' (slope 1/beta) and x' (slope beta) */}
        <line x1="142" y1="198" x2="206" y2="56" stroke={BLUE} strokeWidth="2.4" markerEnd={`url(#${uid}-arr-blue)`} />
        <line x1="142" y1="198" x2="258" y2="146" stroke={BLUE} strokeWidth="2.4" markerEnd={`url(#${uid}-arr-blue)`} />
        <text x="210" y="54" fill={BLUE} fontSize="12.5" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">ct&apos;</text>
        <text x="256" y="140" fill={BLUE} fontSize="12.5" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">x&apos;</text>

        {/* Invariant Hyperbola c^2 t^2 - x^2 = (c tau)^2 */}
        <path d="M 62 76 Q 142 152, 222 76" fill="none" stroke={PURPLE} strokeWidth="2.4" />
        <circle cx="142" cy="114" r="3.5" fill={PURPLE} />
        <circle cx="183" cy="108" r="3.5" fill={PURPLE} />
        <text x="116" y="102" textAnchor="end" fill={PURPLE} fontSize="11" fontFamily={FONT_MATH} fontWeight="bold">s² = c²τ²</text>

        <text x="142" y="264" textAnchor="middle" fill={PURPLE} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">
          อินแวเรียนต์: (cΔt)² − (Δx)² = (cΔt&apos;)² − (Δx&apos;)²
        </text>
      </g>
    </svg>
  );
}

/**
 * 35. Quantum Standing Wave (de Broglie Bohr Circle + 1D Infinite Potential Well)
 */
export function TphoQuantumBohrWell() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 300" className="w-full h-auto block" role="img" aria-label="คลื่นนิ่งเดอบรอยล์ในอะตอมบอร์และฟังก์ชันคลื่นในบ่อศักย์อนันต์ 1 มิติ">
      <ArrowDefs uid={uid} />
      {/* Left: Bohr de Broglie Standing Wave (n = 4) */}
      <g transform="translate(14, 16)">
        <rect x="0" y="0" width="268" height="268" rx="8" fill="var(--surface-card)" fillOpacity="0.82" stroke={INK} strokeOpacity="0.18" />
        <text x="134" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">1. คลื่นนิ่งเดอบรอยล์รอบนิวเคลียส (n = 4)</text>

        {/* Base circular orbit */}
        <circle cx="134" cy="134" r="68" fill="none" stroke={MUTED} strokeWidth="1.4" strokeDasharray="4,3" />
        <circle cx="134" cy="134" r="7" fill={RED} />
        <text x="134" y="154" textAnchor="middle" fill={RED} fontSize="11" fontFamily={FONT_MATH} fontWeight="bold">+Ze</text>

        {/* Closed n=4 sinusoidal wave around circle r(theta) = 68 + 11*sin(4*theta) */}
        <path
          d={(() => {
            const pts: string[] = [];
            for (let i = 0; i <= 120; i++) {
              const th = (i / 120) * Math.PI * 2;
              const r = 68 + 11 * Math.sin(4 * th);
              const x = 134 + r * Math.cos(th);
              const y = 134 + r * Math.sin(th);
              pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
            }
            return pts.join(' ') + ' Z';
          })()}
          fill="none"
          stroke={BLUE}
          strokeWidth="2.6"
        />

        <text x="134" y="232" textAnchor="middle" fill={BLUE} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">
          2πr = nλ = nh / p  ⇒  L = r·p = nħ
        </text>
        <text x="134" y="254" textAnchor="middle" fill={MUTED} fontSize="10.8" fontFamily={FONT_TH}>
          ถ้า 2πr ไม่ลงตัวกับ λ คลื่นจะแทรกสอดหักล้างหายไปเอง!
        </text>
      </g>

      {/* Right: 1D Infinite Potential Well Eigenstates n = 1, 2, 3 */}
      <g transform="translate(298, 16)">
        <rect x="0" y="0" width="288" height="268" rx="8" fill="var(--surface-card)" fillOpacity="0.82" stroke={INK} strokeOpacity="0.18" />
        <text x="144" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">2. บ่อศักย์อนันต์ 1 มิติ (ψ₁, ψ₂, ψ₃)</text>

        {/* Infinite walls at x=48 and x=228 (L=180) */}
        <rect x="26" y="42" width="22" height="184" fill={INK} fillOpacity="0.12" />
        <rect x="228" y="42" width="22" height="184" fill={INK} fillOpacity="0.12" />
        <line x1="48" y1="42" x2="48" y2="226" stroke={INK} strokeWidth="2.6" />
        <line x1="228" y1="42" x2="228" y2="226" stroke={INK} strokeWidth="2.6" />
        <line x1="48" y1="226" x2="228" y2="226" stroke={INK} strokeWidth="2.6" />

        {/* n = 1 level at y = 204 */}
        <line x1="48" y1="204" x2="228" y2="204" stroke={BLUE} strokeWidth="1.2" strokeDasharray="3,3" />
        <path d="M 48 204 Q 138 158, 228 204" fill={BLUE} fillOpacity="0.15" stroke={BLUE} strokeWidth="2.5" />
        <text x="255" y="208" fill={BLUE} fontSize="11" fontFamily={FONT_MATH} fontWeight="bold">E₁</text>

        {/* n = 2 level at y = 148 */}
        <line x1="48" y1="148" x2="228" y2="148" stroke={GREEN} strokeWidth="1.2" strokeDasharray="3,3" />
        <path d="M 48 148 Q 93 114, 138 148 T 228 148" fill="none" stroke={GREEN} strokeWidth="2.5" />
        <text x="255" y="152" fill={GREEN} fontSize="11" fontFamily={FONT_MATH} fontWeight="bold">4E₁</text>

        {/* n = 3 level at y = 84 */}
        <line x1="48" y1="84" x2="228" y2="84" stroke={RED} strokeWidth="1.2" strokeDasharray="3,3" />
        <path d="M 48 84 Q 78 52, 108 84 T 168 84 T 228 84" fill="none" stroke={RED} strokeWidth="2.5" />
        <text x="255" y="88" fill={RED} fontSize="11" fontFamily={FONT_MATH} fontWeight="bold">9E₁</text>

        <text x="48" y="242" textAnchor="middle" fill={INK} fontSize="11.5" fontFamily={FONT_MATH}>0</text>
        <text x="228" y="242" textAnchor="middle" fill={INK} fontSize="11.5" fontFamily={FONT_MATH}>L</text>
        <text x="144" y="258" textAnchor="middle" fill={PURPLE} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">
          E_n = n²h² / (8mL²)  •  ψ_n = √(2/L) sin(nπx/L)
        </text>
      </g>
    </svg>
  );
}

/**
 * 36. TPhO Experimental Graph Linearization (T^2 d vs d^2) with Error Bars & Max/Min Slope Parallelogram
 */
export function TphoExperimentalLinearization() {
  const uid = useId();
  const points = [
    { x: 112, y: 210, ey: 10 },
    { x: 174, y: 178, ey: 11 },
    { x: 242, y: 148, ey: 11 },
    { x: 308, y: 112, ey: 12 },
    { x: 372, y: 80, ey: 12 },
  ];
  return (
    <svg viewBox="0 0 600 305" className="w-full h-auto block" role="img" aria-label="การแปลงกราฟเส้นตรง TPhO แท่งความคลาดเคลื่อน และวิธีคำนวณความคลาดเคลื่อนของความชันจากเส้นชันสุดและราบสุด">
      <ArrowDefs uid={uid} />
      {/* Grid */}
      {[70, 115, 160, 205].map((y) => (
        <line key={y} x1="65" y1={y} x2="405" y2={y} stroke={GRID} strokeWidth="1" />
      ))}
      {[120, 185, 250, 315, 380].map((x) => (
        <line key={x} x1={x} y1="36" x2={x} y2="255" stroke={GRID} strokeWidth="1" />
      ))}

      {/* Axes */}
      <line x1="65" y1="265" x2="65" y2="26" stroke={INK} strokeWidth="2" markerEnd={`url(#${uid}-arr-ink)`} />
      <line x1="54" y1="255" x2="412" y2="255" stroke={INK} strokeWidth="2" markerEnd={`url(#${uid}-arr-ink)`} />
      <text x="16" y="38" fill={INK} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">Y = T²d</text>
      <text x="415" y="260" fill={INK} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">X = d²</text>

      {/* Uncertainty wedge shaded between steepest (m_max) and shallowest (m_min) lines */}
      <polygon points="88,236 392,54 392,84 88,208" fill={AMBER} fillOpacity="0.16" />

      {/* Best-fit line */}
      <line x1="88" y1="222" x2="392" y2="69" stroke={BLUE} strokeWidth="2.8" />
      {/* Steepest line (m_max) */}
      <line x1="88" y1="236" x2="392" y2="54" stroke={RED} strokeWidth="1.8" strokeDasharray="5,3" />
      {/* Shallowest line (m_min) */}
      <line x1="88" y1="208" x2="392" y2="84" stroke={GREEN} strokeWidth="1.8" strokeDasharray="5,3" />

      {/* Data points with vertical error bars */}
      {points.map((pt, idx) => (
        <g key={idx}>
          <line x1={pt.x} y1={pt.y - pt.ey} x2={pt.x} y2={pt.y + pt.ey} stroke={INK} strokeWidth="1.8" />
          <line x1={pt.x - 5} y1={pt.y - pt.ey} x2={pt.x + 5} y2={pt.y - pt.ey} stroke={INK} strokeWidth="1.6" />
          <line x1={pt.x - 5} y1={pt.y + pt.ey} x2={pt.x + 5} y2={pt.y + pt.ey} stroke={INK} strokeWidth="1.6" />
          <circle cx={pt.x} cy={pt.y} r="3.6" fill={BLUE} />
        </g>
      ))}

      {/* Slope triangle on best fit */}
      <line x1="158" y1="187" x2="328" y2="187" stroke={BLUE} strokeWidth="1.4" strokeDasharray="3,3" />
      <line x1="328" y1="187" x2="328" y2="101" stroke={BLUE} strokeWidth="1.4" strokeDasharray="3,3" />
      <text x="243" y="202" textAnchor="middle" fill={BLUE} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">ΔX ≥ 50% ของกราฟ</text>
      <text x="335" y="148" fill={BLUE} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">ΔY</text>

      <text x="358" y="48" fill={RED} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">m_max</text>
      <text x="364" y="102" fill={GREEN} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">m_min</text>

      {/* Right panel: TPhO 20-point Experimental Rubric */}
      <rect x="434" y="22" width="154" height="258" rx="8" fill="var(--surface-card)" fillOpacity="0.9" stroke={INK} strokeOpacity="0.2" />
      <text x="511" y="44" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">สูตรภาคปฏิบัติ TPhO</text>
      <line x1="444" y1="54" x2="578" y2="54" stroke={INK} strokeOpacity="0.18" />

      <text x="444" y="76" fill={BLUE} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">T²d = (4π²/g)d² + 4π²k²/g</text>
      <text x="444" y="96" fill={INK} fontSize="11" fontFamily={FONT_TH}>ความชัน m = 4π² / g</text>
      <text x="444" y="114" fill={INK} fontSize="11" fontFamily={FONT_TH}>จุดตัด c = 4π²k² / g</text>

      <rect x="444" y="128" width="134" height="52" rx="5" fill={AMBER} fillOpacity="0.16" stroke={AMBER} strokeWidth="1.3" />
      <text x="511" y="148" textAnchor="middle" fill={RED} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">Δm = (m_max − m_min)/2</text>
      <text x="511" y="168" textAnchor="middle" fill={INK} fontSize="11.5" fontFamily={FONT_MATH}>Δg / g = Δm / m</text>

      <text x="444" y="204" fill={GREEN} fontSize="11" fontFamily={FONT_TH} fontWeight="bold">กฎเหล็กเก็บคะแนนเต็ม:</text>
      <text x="444" y="222" fill={MUTED} fontSize="10.5" fontFamily={FONT_TH}>• ใส่หน่วยและ error bar ทุกจุด</text>
      <text x="444" y="240" fill={MUTED} fontSize="10.5" fontFamily={FONT_TH}>• สามเหลี่ยมความชันใหญ่ ≥50%</text>
      <text x="444" y="258" fill={MUTED} fontSize="10.5" fontFamily={FONT_TH}>• ปัด Δx เหลือ 1–2 นัยสำคัญ</text>
    </svg>
  );
}

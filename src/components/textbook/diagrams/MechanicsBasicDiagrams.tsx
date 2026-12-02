// src/components/textbook/diagrams/MechanicsBasicDiagrams.tsx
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
 * 1. Geometric Area & Slope Proof of SUVAT from v-t Graph
 */
export function KinematicsSuvatVtGraph() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 320" className="w-full h-auto block" role="img" aria-label="การพิสูจน์สมการ SUVAT จากพื้นที่ใต้กราฟ v-t">
      <ArrowDefs uid={uid} />
      {/* Subtle coordinate grid */}
      {[70, 110, 150, 190, 230].map((y) => (
        <line key={y} x1="65" y1={y} x2="360" y2={y} stroke={GRID} strokeWidth="1" />
      ))}
      {[120, 180, 240, 300].map((x) => (
        <line key={x} x1={x} y1="45" x2={x} y2="255" stroke={GRID} strokeWidth="1" />
      ))}

      {/* Shaded Rectangle Area = u*t */}
      <rect x="65" y="175" width="245" height="80" fill={BLUE} fillOpacity="0.16" stroke="none" />
      {/* Shaded Triangle Area = 1/2 (v - u) t = 1/2 a t^2 */}
      <polygon points="65,175 310,175 310,70" fill={AMBER} fillOpacity="0.22" stroke="none" />

      {/* Axes */}
      <line x1="65" y1="265" x2="65" y2="32" stroke={INK} strokeWidth="2" markerEnd={`url(#${uid}-arr-ink)`} />
      <line x1="55" y1="255" x2="365" y2="255" stroke={INK} strokeWidth="2" markerEnd={`url(#${uid}-arr-ink)`} />
      <text x="50" y="34" fill={INK} fontSize="15" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">v</text>
      <text x="370" y="260" fill={INK} fontSize="15" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">t</text>
      <text x="50" y="272" fill={MUTED} fontSize="13" fontFamily={FONT_MATH}>0</text>

      {/* Dashed reference lines */}
      <line x1="65" y1="175" x2="310" y2="175" stroke={BLUE} strokeWidth="1.5" strokeDasharray="5,4" />
      <line x1="65" y1="70" x2="310" y2="70" stroke={RED} strokeWidth="1.3" strokeDasharray="4,4" />
      <line x1="310" y1="70" x2="310" y2="255" stroke={INK} strokeWidth="1.5" strokeDasharray="5,4" />

      {/* Main velocity line v = u + at */}
      <line x1="65" y1="175" x2="310" y2="70" stroke={RED} strokeWidth="3" />
      <circle cx="65" cy="175" r="4" fill={BLUE} />
      <circle cx="310" cy="70" r="4.5" fill={RED} />

      {/* Angle phi for slope */}
      <path d="M 110 175 A 45 45 0 0 0 106 157" fill="none" stroke={RED} strokeWidth="1.5" />
      <text x="115" y="169" fill={RED} fontSize="13" fontStyle="italic" fontFamily={FONT_MATH}>φ</text>

      {/* Axis Labels */}
      <text x="44" y="180" fill={BLUE} fontSize="15" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">u</text>
      <text x="44" y="75" fill={RED} fontSize="15" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">v</text>
      <text x="306" y="274" fill={INK} fontSize="15" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">t</text>

      {/* Right side brace for v - u = at */}
      <line x1="322" y1="70" x2="322" y2="175" stroke={AMBER} strokeWidth="1.8" markerStart={`url(#${uid}-arr-amber)`} markerEnd={`url(#${uid}-arr-amber)`} />
      <text x="328" y="127" fill={AMBER} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">v − u = at</text>

      {/* Area labels inside graph */}
      <text x="187" y="220" textAnchor="middle" fill={BLUE} fontSize="14" fontFamily={FONT_MATH} fontWeight="bold">
        Area₁ = u · t
      </text>
      <text x="235" y="148" textAnchor="middle" fill={AMBER} fontSize="13.5" fontFamily={FONT_MATH} fontWeight="bold">
        Area₂ = ½(v − u)t
      </text>
      <text x="235" y="165" textAnchor="middle" fill={AMBER} fontSize="12.5" fontFamily={FONT_MATH}>
        = ½ a t²
      </text>

      {/* Slope callout */}
      <text x="155" y="96" fill={RED} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold" transform="rotate(-23, 155, 96)">
        ความชัน tan φ = (v−u)/t = a
      </text>

      {/* Geometric Proof Summary Panel (Right side) */}
      <rect x="405" y="34" width="182" height="248" rx="8" fill="var(--surface-card)" fillOpacity="0.88" stroke={INK} strokeOpacity="0.22" strokeWidth="1.2" />
      <text x="496" y="57" textAnchor="middle" fill={INK} fontSize="13" fontFamily={FONT_TH} fontWeight="bold">
        พิสูจน์เชิงเรขาคณิต (4 สูตร)
      </text>
      <line x1="418" y1="66" x2="574" y2="66" stroke={INK} strokeOpacity="0.18" />

      <text x="418" y="88" fill={RED} fontSize="12" fontFamily={FONT_TH} fontWeight="bold">1. จากความชัน (Slope):</text>
      <text x="424" y="106" fill={INK} fontSize="13" fontFamily={FONT_MATH}>a = (v − u)/t ⇒ v = u + at</text>

      <text x="418" y="132" fill={BLUE} fontSize="12" fontFamily={FONT_TH} fontWeight="bold">2. พื้นที่สี่เหลี่ยมคางหมู:</text>
      <text x="424" y="150" fill={INK} fontSize="13" fontFamily={FONT_MATH}>Δx = ½(u + v)t</text>

      <text x="418" y="176" fill={AMBER} fontSize="12" fontFamily={FONT_TH} fontWeight="bold">3. สี่เหลี่ยม + สามเหลี่ยม:</text>
      <text x="424" y="194" fill={INK} fontSize="13" fontFamily={FONT_MATH}>Δx = ut + ½at²</text>

      <text x="418" y="220" fill={GREEN} fontSize="12" fontFamily={FONT_TH} fontWeight="bold">4. แทน t = (v − u)/a:</text>
      <text x="424" y="238" fill={INK} fontSize="13" fontFamily={FONT_MATH}>Δx = ½(u+v)(v−u)/a</text>
      <text x="424" y="256" fill={GREEN} fontSize="13.5" fontFamily={FONT_MATH} fontWeight="bold">⇒ v² = u² + 2aΔx</text>

      <text x="300" y="305" textAnchor="middle" fill={MUTED} fontSize="11.5" fontFamily={FONT_TH}>
        การกระจัด Δx = พื้นที่ใต้กราฟ v-t (สำหรับความเร่งคงที่คือพื้นที่คางหมูที่แยกเป็นสี่เหลี่ยมผืนผ้า + สามเหลี่ยมมุมฉาก)
      </text>
    </svg>
  );
}

/**
 * 2. Complete x-t, v-t, a-t Graph Conversion Triad
 */
export function KinematicsGraphsTrio() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 310" className="w-full h-auto block" role="img" aria-label="ความสัมพันธ์ระหว่างกราฟ x-t, v-t และ a-t">
      <ArrowDefs uid={uid} />
      {/* Panel 1: x-t */}
      <g transform="translate(15, 36)">
        <rect x="0" y="0" width="165" height="175" rx="6" fill="var(--surface-card)" fillOpacity="0.72" stroke={INK} strokeOpacity="0.18" />
        <text x="82" y="20" textAnchor="middle" fill={BLUE} fontSize="13" fontFamily={FONT_TH} fontWeight="bold">กราฟตำแหน่ง x(t)</text>
        <line x1="25" y1="150" x2="25" y2="35" stroke={INK} strokeWidth="1.6" markerEnd={`url(#${uid}-arr-ink)`} />
        <line x1="20" y1="145" x2="152" y2="145" stroke={INK} strokeWidth="1.6" markerEnd={`url(#${uid}-arr-ink)`} />
        <text x="14" y="42" fill={INK} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>x</text>
        <text x="150" y="158" fill={INK} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>t</text>
        {/* Parabola concave down (throw upward) */}
        <path d="M 28 140 Q 85 20 142 140" fill="none" stroke={BLUE} strokeWidth="2.6" />
        {/* Peak tangent v = 0 */}
        <line x1="58" y1="80" x2="112" y2="80" stroke={RED} strokeWidth="1.5" strokeDasharray="4,3" />
        <circle cx="85" cy="80" r="3.5" fill={RED} />
        <text x="85" y="70" textAnchor="middle" fill={RED} fontSize="10.5" fontFamily={FONT_MATH}>slope = v = 0</text>
        <line x1="85" y1="80" x2="85" y2="145" stroke={MUTED} strokeWidth="1" strokeDasharray="3,3" />
        <text x="85" y="159" textAnchor="middle" fill={MUTED} fontSize="11" fontStyle="italic" fontFamily={FONT_MATH}>t₁</text>
      </g>

      {/* Panel 2: v-t */}
      <g transform="translate(218, 36)">
        <rect x="0" y="0" width="165" height="175" rx="6" fill="var(--surface-card)" fillOpacity="0.72" stroke={INK} strokeOpacity="0.18" />
        <text x="82" y="20" textAnchor="middle" fill={RED} fontSize="13" fontFamily={FONT_TH} fontWeight="bold">กราฟความเร็ว v(t)</text>
        {/* Positive & negative shaded areas */}
        <polygon points="28,95 85,95 28,45" fill={GREEN} fillOpacity="0.24" />
        <polygon points="85,95 142,95 142,145" fill={RED} fillOpacity="0.2" />
        <line x1="25" y1="158" x2="25" y2="35" stroke={INK} strokeWidth="1.6" markerEnd={`url(#${uid}-arr-ink)`} />
        <line x1="20" y1="95" x2="152" y2="95" stroke={INK} strokeWidth="1.6" markerEnd={`url(#${uid}-arr-ink)`} />
        <text x="14" y="42" fill={INK} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>v</text>
        <text x="150" y="108" fill={INK} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>t</text>
        <line x1="28" y1="45" x2="142" y2="145" stroke={RED} strokeWidth="2.6" />
        <circle cx="85" cy="95" r="3.5" fill={INK} />
        <text x="48" y="84" fill={GREEN} fontSize="11" fontFamily={FONT_MATH} fontWeight="bold">+Δx</text>
        <text x="115" y="114" fill={RED} fontSize="11" fontFamily={FONT_MATH} fontWeight="bold">−Δx</text>
        <text x="85" y="110" textAnchor="middle" fill={MUTED} fontSize="11" fontStyle="italic" fontFamily={FONT_MATH}>t₁</text>
      </g>

      {/* Panel 3: a-t */}
      <g transform="translate(420, 36)">
        <rect x="0" y="0" width="165" height="175" rx="6" fill="var(--surface-card)" fillOpacity="0.72" stroke={INK} strokeOpacity="0.18" />
        <text x="82" y="20" textAnchor="middle" fill={PURPLE} fontSize="13" fontFamily={FONT_TH} fontWeight="bold">กราฟความเร่ง a(t)</text>
        <rect x="28" y="85" width="114" height="44" fill={PURPLE} fillOpacity="0.18" />
        <line x1="25" y1="155" x2="25" y2="35" stroke={INK} strokeWidth="1.6" markerEnd={`url(#${uid}-arr-ink)`} />
        <line x1="20" y1="85" x2="152" y2="85" stroke={INK} strokeWidth="1.6" markerEnd={`url(#${uid}-arr-ink)`} />
        <text x="14" y="42" fill={INK} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>a</text>
        <text x="150" y="98" fill={INK} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>t</text>
        <line x1="28" y1="129" x2="142" y2="129" stroke={PURPLE} strokeWidth="2.8" />
        <text x="85" y="112" textAnchor="middle" fill={PURPLE} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">Area = Δv = −gt</text>
        <text x="36" y="144" fill={PURPLE} fontSize="11.5" fontFamily={FONT_MATH}>a = −g (const)</text>
      </g>

      {/* Top arrows: Differentiation (Slope) */}
      <line x1="155" y1="22" x2="245" y2="22" stroke={BLUE} strokeWidth="2" markerEnd={`url(#${uid}-arr-blue)`} />
      <text x="200" y="15" textAnchor="middle" fill={BLUE} fontSize="11.5" fontFamily={FONT_TH} fontWeight="bold">ความชัน dx/dt</text>

      <line x1="358" y1="22" x2="448" y2="22" stroke={RED} strokeWidth="2" markerEnd={`url(#${uid}-arr-red)`} />
      <text x="403" y="15" textAnchor="middle" fill={RED} fontSize="11.5" fontFamily={FONT_TH} fontWeight="bold">ความชัน dv/dt</text>

      {/* Bottom arrows: Integration (Area) */}
      <line x1="448" y1="235" x2="358" y2="235" stroke={PURPLE} strokeWidth="2" markerEnd={`url(#${uid}-arr-purple)`} />
      <text x="403" y="253" textAnchor="middle" fill={PURPLE} fontSize="11.5" fontFamily={FONT_TH} fontWeight="bold">พื้นที่ใต้กราฟ ∫a dt = Δv</text>

      <line x1="245" y1="235" x2="155" y2="235" stroke={GREEN} strokeWidth="2" markerEnd={`url(#${uid}-arr-green)`} />
      <text x="200" y="253" textAnchor="middle" fill={GREEN} fontSize="11.5" fontFamily={FONT_TH} fontWeight="bold">พื้นที่ใต้กราฟ ∫v dt = Δx</text>

      {/* Bottom note */}
      <rect x="30" y="268" width="540" height="32" rx="6" fill="var(--surface-card)" fillOpacity="0.82" stroke={INK} strokeOpacity="0.16" />
      <text x="300" y="288" textAnchor="middle" fill={INK} fontSize="12" fontFamily={FONT_TH}>
        ข้อควรจำ: ระยะทาง (Distance) = ∫|v|dt (บวกพื้นที่เป็นบวกเสมอ) • การกระจัด (Displacement) = ∫v dt (พื้นที่ใต้แกนติดลบ)
      </text>
    </svg>
  );
}

/**
 * 3. Incline Wedge FBD + Friction Cone Geometry
 */
export function InclineFbdFrictionCone() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 320" className="w-full h-auto block" role="img" aria-label="แผนภาพแรงอิสระบนพื้นเอียงและกรวยแรงเสียดทาน">
      <ArrowDefs uid={uid} />
      {/* Left panel: Incline plane + FBD */}
      <polygon points="45,265 345,265 345,115" fill={INK} fillOpacity="0.08" stroke={INK} strokeWidth="2" />
      {/* Angle theta */}
      <path d="M 95 265 A 50 50 0 0 0 90 242" fill="none" stroke={INK} strokeWidth="1.5" />
      <text x="103" y="258" fill={INK} fontSize="14" fontStyle="italic" fontFamily={FONT_MATH}>θ</text>

      {/* Block on incline (center ~ 215, 165, slope angle = -26.565 deg) */}
      <g transform="translate(215, 180) rotate(-26.565)">
        <rect x="-32" y="-38" width="64" height="38" rx="3" fill={BLUE} fillOpacity="0.18" stroke={BLUE} strokeWidth="2" />
        <text x="0" y="-15" textAnchor="middle" fill={INK} fontSize="14" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">m</text>
        {/* Tilted axes */}
        <line x1="-80" y1="-19" x2="95" y2="-19" stroke={MUTED} strokeWidth="1.1" strokeDasharray="4,3" />
        <line x1="0" y1="-100" x2="0" y2="75" stroke={MUTED} strokeWidth="1.1" strokeDasharray="4,3" />
        <text x="98" y="-15" fill={MUTED} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>x</text>
        <text x="6" y="-95" fill={MUTED} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>y</text>

        {/* Normal force N */}
        <line x1="0" y1="-19" x2="0" y2="-90" stroke={GREEN} strokeWidth="2.6" markerEnd={`url(#${uid}-arr-green)`} />
        <text x="-18" y="-82" fill={GREEN} fontSize="14" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">N</text>

        {/* Friction fs up incline */}
        <line x1="0" y1="-2" x2="68" y2="-2" stroke={PURPLE} strokeWidth="2.6" markerEnd={`url(#${uid}-arr-purple)`} />
        <text x="58" y="-10" fill={PURPLE} fontSize="13.5" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">fₛ ≤ μₛN</text>

        {/* mg cos theta component */}
        <line x1="0" y1="-19" x2="0" y2="56" stroke={AMBER} strokeWidth="2" strokeDasharray="5,3" markerEnd={`url(#${uid}-arr-amber)`} />
        <text x="6" y="54" fill={AMBER} fontSize="12" fontFamily={FONT_MATH}>mg cos θ</text>

        {/* mg sin theta component */}
        <line x1="0" y1="-19" x2="-46" y2="-19" stroke={RED} strokeWidth="2" strokeDasharray="5,3" markerEnd={`url(#${uid}-arr-red)`} />
        <text x="-78" y="-27" fill={RED} fontSize="12" fontFamily={FONT_MATH}>mg sin θ</text>
      </g>

      {/* Vertical gravity vector mg from block center */}
      <line x1="206" y1="163" x2="206" y2="253" stroke={RED} strokeWidth="2.8" markerEnd={`url(#${uid}-arr-red)`} />
      <text x="178" y="246" fill={RED} fontSize="14" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">mg</text>
      {/* Angle theta between mg and mg cos theta */}
      <path d="M 206 205 A 42 42 0 0 0 225 200" fill="none" stroke={RED} strokeWidth="1.4" />
      <text x="212" y="218" fill={RED} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>θ</text>

      {/* Right panel: Friction Cone & Contact Force R Geometry */}
      <rect x="385" y="26" width="198" height="266" rx="8" fill="var(--surface-card)" fillOpacity="0.88" stroke={INK} strokeOpacity="0.2" />
      <text x="484" y="48" textAnchor="middle" fill={INK} fontSize="13" fontFamily={FONT_TH} fontWeight="bold">เรขาคณิตกรวยเสียดทาน</text>

      {/* Friction Cone */}
      <polygon points="484,210 424,95 544,95" fill={PURPLE} fillOpacity="0.13" stroke={PURPLE} strokeWidth="1.5" strokeDasharray="4,3" />
      <ellipse cx="484" cy="95" rx="60" ry="12" fill={PURPLE} fillOpacity="0.16" stroke={PURPLE} strokeWidth="1.3" />
      <line x1="414" y1="210" x2="554" y2="210" stroke={INK} strokeWidth="2" />

      {/* N vector vertical */}
      <line x1="484" y1="210" x2="484" y2="105" stroke={GREEN} strokeWidth="2.4" markerEnd={`url(#${uid}-arr-green)`} />
      <text x="470" y="135" fill={GREEN} fontSize="13" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">N</text>

      {/* fs max vector horizontal */}
      <line x1="484" y1="105" x2="538" y2="105" stroke={PURPLE} strokeWidth="2" strokeDasharray="4,3" markerEnd={`url(#${uid}-arr-purple)`} />
      <text x="510" y="99" textAnchor="middle" fill={PURPLE} fontSize="11.5" fontFamily={FONT_MATH}>μₛN</text>

      {/* Resultant contact force R */}
      <line x1="484" y1="210" x2="538" y2="105" stroke={RED} strokeWidth="2.6" markerEnd={`url(#${uid}-arr-red)`} />
      <text x="530" y="165" fill={RED} fontSize="13.5" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">R⃗</text>

      {/* Angle phi_c */}
      <path d="M 484 166 A 44 44 0 0 1 504 171" fill="none" stroke={RED} strokeWidth="1.5" />
      <text x="493" y="159" fill={RED} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>θ꜀</text>

      <text x="484" y="236" textAnchor="middle" fill={INK} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">
        tan θ꜀ = fₛ,max / N = μₛ
      </text>
      <text x="484" y="256" textAnchor="middle" fill={MUTED} fontSize="11.5" fontFamily={FONT_TH}>
        ถ้า θ ≤ θ꜀ วัตถุอยู่นิ่ง (fₛ = mg sin θ)
      </text>
      <text x="484" y="274" textAnchor="middle" fill={MUTED} fontSize="11.5" fontFamily={FONT_TH}>
        R⃗ อยู่ในกรวยเสมอจนกว่าจะเริ่มไถล
      </text>
    </svg>
  );
}

/**
 * 4. Projectile Parabola & Incline Velocity-Triangle Geometry
 */
export function ProjectileParabolaIncline() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 320" className="w-full h-auto block" role="img" aria-label="เรขาคณิตโพรเจกไทล์บนพื้นเอียงและสมการวิถีพาราโบลา">
      <ArrowDefs uid={uid} />
      {/* Axes */}
      <line x1="55" y1="275" x2="55" y2="28" stroke={INK} strokeWidth="1.8" markerEnd={`url(#${uid}-arr-ink)`} />
      <line x1="45" y1="265" x2="430" y2="265" stroke={INK} strokeWidth="1.8" markerEnd={`url(#${uid}-arr-ink)`} />
      <text x="40" y="34" fill={INK} fontSize="14" fontStyle="italic" fontFamily={FONT_MATH}>y</text>
      <text x="435" y="270" fill={INK} fontSize="14" fontStyle="italic" fontFamily={FONT_MATH}>x</text>

      {/* Incline plane at angle beta */}
      <line x1="55" y1="265" x2="395" y2="155" stroke={INK} strokeWidth="2.5" />
      <polygon points="55,265 395,265 395,155" fill={INK} fillOpacity="0.07" />
      <path d="M 122 265 A 67 67 0 0 0 118 245" fill="none" stroke={INK} strokeWidth="1.5" />
      <text x="128" y="258" fill={INK} fontSize="13.5" fontStyle="italic" fontFamily={FONT_MATH}>β</text>

      {/* Parabolic trajectory from (55,265) hitting incline at (332, 175) */}
      <path d="M 55 265 Q 195 10 332 175" fill="none" stroke={BLUE} strokeWidth="2.8" />
      {/* Peak marker */}
      <circle cx="195" cy="112" r="4" fill={RED} />
      <line x1="195" y1="112" x2="255" y2="112" stroke={RED} strokeWidth="2" markerEnd={`url(#${uid}-arr-red)`} />
      <text x="200" y="102" fill={RED} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">v_y = 0, v_x = u cos α</text>
      {/* Gravity g downward at peak */}
      <line x1="195" y1="112" x2="195" y2="154" stroke={AMBER} strokeWidth="2" markerEnd={`url(#${uid}-arr-amber)`} />
      <text x="202" y="148" fill={AMBER} fontSize="12.5" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">g⃗</text>

      {/* Launch vector u at angle alpha */}
      <line x1="55" y1="265" x2="122" y2="148" stroke={GREEN} strokeWidth="2.6" markerEnd={`url(#${uid}-arr-green)`} />
      <text x="95" y="160" fill={GREEN} fontSize="14" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">u⃗</text>
      <path d="M 102 265 A 47 47 0 0 0 79 224" fill="none" stroke={GREEN} strokeWidth="1.5" />
      <text x="96" y="232" fill={GREEN} fontSize="13" fontStyle="italic" fontFamily={FONT_MATH}>α</text>

      {/* Impact point on incline */}
      <circle cx="332" cy="175" r="4.5" fill={PURPLE} />
      <line x1="332" y1="175" x2="332" y2="265" stroke={PURPLE} strokeWidth="1.4" strokeDasharray="4,3" />
      <text x="340" y="228" fill={PURPLE} fontSize="12" fontFamily={FONT_MATH}>y = x tan β</text>
      <text x="210" y="232" fill={PURPLE} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold" transform="rotate(-18, 210, 232)">
        R_incline = x / cos β
      </text>

      {/* Right side: Vector triangle s = u*t + 1/2 g t^2 */}
      <rect x="445" y="26" width="144" height="252" rx="8" fill="var(--surface-card)" fillOpacity="0.88" stroke={INK} strokeOpacity="0.2" />
      <text x="517" y="48" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">สามเหลี่ยมเวกเตอร์</text>
      <text x="517" y="64" textAnchor="middle" fill={MUTED} fontSize="11" fontFamily={FONT_MATH}>r⃗ = u⃗t + ½g⃗t²</text>

      {/* Vector displacement triangle */}
      <line x1="462" y1="210" x2="562" y2="85" stroke={GREEN} strokeWidth="2.3" markerEnd={`url(#${uid}-arr-green)`} />
      <line x1="562" y1="85" x2="562" y2="178" stroke={AMBER} strokeWidth="2.3" markerEnd={`url(#${uid}-arr-amber)`} />
      <line x1="462" y1="210" x2="562" y2="178" stroke={PURPLE} strokeWidth="2.5" markerEnd={`url(#${uid}-arr-purple)`} />

      <text x="488" y="138" fill={GREEN} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">u⃗t</text>
      <text x="542" y="134" fill={AMBER} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold" textAnchor="end">½g⃗t²</text>
      <text x="515" y="206" fill={PURPLE} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">R⃗</text>

      <text x="517" y="234" textAnchor="middle" fill={INK} fontSize="11.5" fontFamily={FONT_TH} fontWeight="bold">ยิงไกลสุดบนพื้นเอียง:</text>
      <text x="517" y="252" textAnchor="middle" fill={BLUE} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">α_max = 45° + β/2</text>
      <text x="517" y="268" textAnchor="middle" fill={MUTED} fontSize="10.5" fontFamily={FONT_TH}>(แบ่งครึ่งมุมแนวดิ่งกับพื้นเอียง)</text>
    </svg>
  );
}

/**
 * 5. Impulse F-t Area & 2D Elastic Collision Right-Triangle Proof
 */
export function MomentumImpulseCollision2d() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 310" className="w-full h-auto block" role="img" aria-label="พื้นที่ใต้กราฟแรง-เวลาและการพิสูจน์มุมฉาก 90 องศาของการชนยืดหยุ่นมวลเท่า">
      <ArrowDefs uid={uid} />
      {/* Left panel: Impulse F(t) area */}
      <g transform="translate(16, 20)">
        <rect x="0" y="0" width="268" height="266" rx="8" fill="var(--surface-card)" fillOpacity="0.78" stroke={INK} strokeOpacity="0.18" />
        <text x="134" y="24" textAnchor="middle" fill={INK} fontSize="13" fontFamily={FONT_TH} fontWeight="bold">การดล J = ∫F(t)dt = Δp</text>
        {/* Curve */}
        <path d="M 52 210 C 82 210, 96 68, 134 68 C 172 68, 186 210, 218 210 Z" fill={BLUE} fillOpacity="0.22" stroke={BLUE} strokeWidth="2.4" />
        {/* Equivalent F_avg rectangle */}
        <rect x="52" y="135" width="166" height="75" fill={AMBER} fillOpacity="0.14" stroke={AMBER} strokeWidth="1.6" strokeDasharray="5,3" />
        <line x1="36" y1="220" x2="36" y2="44" stroke={INK} strokeWidth="1.8" markerEnd={`url(#${uid}-arr-ink)`} />
        <line x1="28" y1="210" x2="250" y2="210" stroke={INK} strokeWidth="1.8" markerEnd={`url(#${uid}-arr-ink)`} />
        <text x="20" y="52" fill={INK} fontSize="13" fontStyle="italic" fontFamily={FONT_MATH}>F</text>
        <text x="248" y="226" fill={INK} fontSize="13" fontStyle="italic" fontFamily={FONT_MATH}>t</text>
        <text x="52" y="226" textAnchor="middle" fill={MUTED} fontSize="11" fontFamily={FONT_MATH}>t₁</text>
        <text x="218" y="226" textAnchor="middle" fill={MUTED} fontSize="11" fontFamily={FONT_MATH}>t₂</text>
        <text x="134" y="176" textAnchor="middle" fill={AMBER} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">F_avg · Δt = Area</text>
        <text x="134" y="110" textAnchor="middle" fill={BLUE} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">F_peak</text>
        <text x="134" y="252" textAnchor="middle" fill={MUTED} fontSize="11" fontFamily={FONT_TH}>แรงเฉลี่ย F_avg สร้างพื้นที่เท่ากับแรงจริง F(t)</text>
      </g>

      {/* Right panel: 2D Elastic Collision Equal Mass Geometric Proof (90 deg) */}
      <g transform="translate(304, 20)">
        <rect x="0" y="0" width="280" height="266" rx="8" fill="var(--surface-card)" fillOpacity="0.78" stroke={INK} strokeOpacity="0.18" />
        <text x="140" y="24" textAnchor="middle" fill={INK} fontSize="13" fontFamily={FONT_TH} fontWeight="bold">
          พิสูจน์เรขาคณิต: ชนยืดหยุ่น 2 มิติ (m₁ = m₂)
        </text>
        {/* Semicircle of Thales on diameter p0 */}
        <path d="M 38 175 A 102 102 0 0 1 242 175" fill="none" stroke={MUTED} strokeWidth="1.3" strokeDasharray="4,4" />
        {/* Vector p0 (hypotenuse) */}
        <line x1="38" y1="175" x2="242" y2="175" stroke={INK} strokeWidth="2.6" markerEnd={`url(#${uid}-arr-ink)`} />
        <text x="140" y="195" textAnchor="middle" fill={INK} fontSize="13.5" fontFamily={FONT_MATH} fontWeight="bold">p⃗₀ = m u⃗</text>

        {/* Vertex on semicircle: (102, 95) -> checks (64)^2 + (80)^2 = 4096+6400=10496 vs 102^2 = 10404 -> exact point: (100, 94) */}
        {/* Exact: center (140,175), R=102, angle 127 deg: x = 140 - 61.4 = 78.6, y = 175 - 81.5 = 93.5 */}
        <line x1="38" y1="175" x2="108" y2="78" stroke={BLUE} strokeWidth="2.6" markerEnd={`url(#${uid}-arr-blue)`} />
        <line x1="108" y1="78" x2="242" y2="175" stroke={RED} strokeWidth="2.6" markerEnd={`url(#${uid}-arr-red)`} />
        {/* Right-angle marker at (108, 78) */}
        <path d="M 99 90 L 111 99 L 120 87" fill="none" stroke={GREEN} strokeWidth="2" />
        <text x="118" y="114" fill={GREEN} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">90°</text>

        <text x="58" y="122" fill={BLUE} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">p⃗₁</text>
        <text x="184" y="118" fill={RED} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">p⃗₂</text>

        {/* Algebraic + Pythagorean link */}
        <text x="140" y="218" textAnchor="middle" fill={BLUE} fontSize="12" fontFamily={FONT_MATH}>โมเมนตัม: p⃗₀ = p⃗₁ + p⃗₂</text>
        <text x="140" y="236" textAnchor="middle" fill={RED} fontSize="12" fontFamily={FONT_MATH}>พลังงาน (m เท่ากัน): p₀² = p₁² + p₂²</text>
        <text x="140" y="255" textAnchor="middle" fill={GREEN} fontSize="12" fontFamily={FONT_TH} fontWeight="bold">
          บทกลับพีทาโกรัส ⇒ p⃗₁ ⊥ p⃗₂ (θ₁ + θ₂ = 90°)
        </text>
      </g>
    </svg>
  );
}

/**
 * 6. Circular Motion Similar-Triangle Proof of a_c = v^2/r + Torque Lever Arm
 */
export function CircularCentripetalTriangle() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 315" className="w-full h-auto block" role="img" aria-label="การพิสูจน์เชิงเรขาคณิตของความเร่งสู่ศูนย์กลางด้วยสามเหลี่ยมคล้าย">
      <ArrowDefs uid={uid} />
      {/* Left: Circular Orbit & Position Sector */}
      <g transform="translate(15, 18)">
        <rect x="0" y="0" width="218" height="275" rx="8" fill="var(--surface-card)" fillOpacity="0.78" stroke={INK} strokeOpacity="0.18" />
        <text x="109" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">1. สามเหลี่ยมตำแหน่ง (Position)</text>
        <circle cx="109" cy="155" r="76" fill="none" stroke={MUTED} strokeWidth="1.4" strokeDasharray="5,4" />
        <circle cx="109" cy="155" r="3.5" fill={INK} />
        <text x="102" y="172" fill={INK} fontSize="12" fontFamily={FONT_MATH}>O</text>

        {/* Two radii at -120 deg and -60 deg */}
        <line x1="109" y1="155" x2="71" y2="89" stroke={BLUE} strokeWidth="2.3" markerEnd={`url(#${uid}-arr-blue)`} />
        <line x1="109" y1="155" x2="147" y2="89" stroke={BLUE} strokeWidth="2.3" markerEnd={`url(#${uid}-arr-blue)`} />
        {/* Chord Delta r */}
        <line x1="71" y1="89" x2="147" y2="89" stroke={GREEN} strokeWidth="2.4" markerEnd={`url(#${uid}-arr-green)`} />

        {/* Velocity tangent arrows at P1 and P2 */}
        <line x1="71" y1="89" x2="112" y2="65" stroke={RED} strokeWidth="2.2" markerEnd={`url(#${uid}-arr-red)`} />
        <line x1="147" y1="89" x2="188" y2="113" stroke={RED} strokeWidth="2.2" markerEnd={`url(#${uid}-arr-red)`} />
        <text x="86" y="64" fill={RED} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">v⃗₁</text>
        <text x="180" y="102" fill={RED} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">v⃗₂</text>

        <text x="76" y="132" fill={BLUE} fontSize="12.5" fontStyle="italic" fontFamily={FONT_MATH}>r</text>
        <text x="136" y="132" fill={BLUE} fontSize="12.5" fontStyle="italic" fontFamily={FONT_MATH}>r</text>
        <text x="109" y="104" textAnchor="middle" fill={GREEN} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">Δr ≈ vΔt</text>
        <path d="M 96 132 A 26 26 0 0 1 122 132" fill="none" stroke={INK} strokeWidth="1.4" />
        <text x="109" y="126" textAnchor="middle" fill={INK} fontSize="11.5" fontFamily={FONT_MATH}>Δθ</text>
        <text x="109" y="258" textAnchor="middle" fill={MUTED} fontSize="11" fontFamily={FONT_TH}>สามเหลี่ยมหน้าจั่ว (ด้าน r, r มุม Δθ)</text>
      </g>

      {/* Center: Velocity Isosceles Triangle */}
      <g transform="translate(245, 18)">
        <rect x="0" y="0" width="160" height="275" rx="8" fill="var(--surface-card)" fillOpacity="0.78" stroke={INK} strokeOpacity="0.18" />
        <text x="80" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">2. สามเหลี่ยมความเร็ว</text>
        {/* v1 and v2 tail-to-tail at (30, 145) */}
        <line x1="30" y1="145" x2="112" y2="85" stroke={RED} strokeWidth="2.5" markerEnd={`url(#${uid}-arr-red)`} />
        <line x1="30" y1="145" x2="112" y2="205" stroke={RED} strokeWidth="2.5" markerEnd={`url(#${uid}-arr-red)`} />
        <line x1="112" y1="85" x2="112" y2="205" stroke={PURPLE} strokeWidth="2.6" markerEnd={`url(#${uid}-arr-purple)`} />

        <path d="M 58 125 A 35 35 0 0 1 58 165" fill="none" stroke={INK} strokeWidth="1.4" />
        <text x="66" y="149" fill={INK} fontSize="12" fontFamily={FONT_MATH}>Δθ</text>
        <text x="60" y="106" fill={RED} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">v⃗₁</text>
        <text x="60" y="196" fill={RED} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">v⃗₂</text>
        <text x="120" y="149" fill={PURPLE} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">Δv⃗</text>

        <text x="80" y="238" textAnchor="middle" fill={PURPLE} fontSize="11.5" fontFamily={FONT_TH} fontWeight="bold">Δv⃗ ชี้เข้าหาจุดศูนย์กลาง!</text>
        <text x="80" y="258" textAnchor="middle" fill={MUTED} fontSize="11" fontFamily={FONT_TH}>คล้ายกัน (ด้าน v, v มุม Δθ)</text>
      </g>

      {/* Right: Proof box + Torque lever arm */}
      <g transform="translate(417, 18)">
        <rect x="0" y="0" width="168" height="275" rx="8" fill="var(--surface-card)" fillOpacity="0.88" stroke={INK} strokeOpacity="0.2" />
        <text x="84" y="24" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">3. สัดส่วนสามเหลี่ยมคล้าย</text>
        <line x1="14" y1="34" x2="154" y2="34" stroke={INK} strokeOpacity="0.16" />

        <text x="84" y="60" textAnchor="middle" fill={INK} fontSize="13.5" fontFamily={FONT_MATH} fontWeight="bold">|Δv⃗| / v = |Δr⃗| / r</text>
        <text x="84" y="85" textAnchor="middle" fill={BLUE} fontSize="12.5" fontFamily={FONT_MATH}>|Δv⃗| / Δt = (v/r)(|Δr⃗|/Δt)</text>
        <rect x="18" y="98" width="132" height="32" rx="5" fill={AMBER} fillOpacity="0.2" stroke={AMBER} strokeWidth="1.3" />
        <text x="84" y="119" textAnchor="middle" fill={INK} fontSize="14" fontFamily={FONT_MATH} fontWeight="bold">a_c = v²/r = ω²r</text>

        {/* Mini Torque Lever-Arm Diagram below */}
        <line x1="14" y1="146" x2="154" y2="146" stroke={INK} strokeOpacity="0.16" />
        <text x="84" y="165" textAnchor="middle" fill={INK} fontSize="12" fontFamily={FONT_TH} fontWeight="bold">แขนโมเมนต์แรงบิด τ</text>
        <circle cx="32" cy="228" r="4" fill={INK} />
        <text x="20" y="232" fill={INK} fontSize="11" fontFamily={FONT_MATH}>O</text>
        <line x1="32" y1="228" x2="132" y2="200" stroke={BLUE} strokeWidth="2.2" />
        <line x1="132" y1="200" x2="148" y2="165" stroke={RED} strokeWidth="2.4" markerEnd={`url(#${uid}-arr-red)`} />
        <line x1="132" y1="200" x2="96" y2="270" stroke={RED} strokeWidth="1.2" strokeDasharray="3,3" />
        <line x1="32" y1="228" x2="106" y2="250" stroke={GREEN} strokeWidth="1.8" strokeDasharray="4,2" />
        <text x="82" y="206" fill={BLUE} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>r</text>
        <text x="150" y="182" fill={RED} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">F⃗</text>
        <text x="64" y="253" fill={GREEN} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">r⊥ = r sin θ</text>
        <text x="84" y="269" textAnchor="middle" fill={INK} fontSize="12" fontFamily={FONT_MATH}>τ = r⊥ F = rF sin θ</text>
      </g>
    </svg>
  );
}

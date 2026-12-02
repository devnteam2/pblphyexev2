// src/components/textbook/diagrams/ElectromagnetismDiagrams.tsx
'use client';

import React, { useId } from 'react';

const INK = 'var(--tb-svg-ink)';
const MUTED = 'var(--tb-svg-muted)';
const BLUE = 'var(--tb-svg-blue)';
const RED = 'var(--tb-svg-red)';
const GREEN = 'var(--tb-svg-green)';
const AMBER = 'var(--tb-svg-amber)';
const PURPLE = 'var(--tb-svg-purple)';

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
 * 22. DIRECT TRIBUTE TO USER'S POSN TEXTBOOK SCREENSHOT (สอวน. แม่เหล็กไฟฟ้า รูป 2.1 & 2.2)
 * Panel A (Warm Peach): Closed circuit with current element δl⃗
 * Panel B (Sky Blue): Two current elements I₁δl⃗₁, I₂δl⃗₂, vector r⃗₂₁, forces δ^(2)F⃗₂₁ & δ^(2)F⃗₁₂
 */
export function EmCurrentElementBiotSavart() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 305" className="w-full h-auto block" role="img" aria-label="วงจรไฟฟ้ากับอนุภาคกระแส (Current Element) และแรงแม่เหล็กระหว่างอนุภาคกระแสสองตัวตามตำรา สอวน.">
      <ArrowDefs uid={uid} />

      {/* Left Panel: รูป 2.1 Warm Peach frame */}
      <g transform="translate(12, 14)">
        <rect x="0" y="0" width="272" height="276" rx="8" fill="var(--tb-peach-bg)" stroke="var(--tb-peach-border)" strokeWidth="1.6" />
        {/* Closed wire loop ellipse with gap at bottom for battery + resistor */}
        <path
          d="M 105 206 C 36 196, 26 116, 62 76 C 102 36, 198 36, 232 82 C 260 122, 240 196, 175 206"
          fill="none"
          stroke={BLUE}
          strokeWidth="2.4"
        />
        {/* Battery symbol at bottom */}
        <line x1="105" y1="206" x2="116" y2="206" stroke={BLUE} strokeWidth="2.4" />
        <line x1="116" y1="184" x2="116" y2="228" stroke={AMBER} strokeWidth="3.2" />
        <line x1="126" y1="194" x2="126" y2="218" stroke={AMBER} strokeWidth="4.6" />
        {/* Resistor zig-zag */}
        <path
          d="M 126 206 L 138 206 L 142 197 L 148 215 L 154 197 L 160 215 L 165 206 L 175 206"
          fill="none"
          stroke={INK}
          strokeWidth="2.2"
        />

        {/* Current arrow I along left arc */}
        <path d="M 54 166 Q 48 152, 48 138" fill="none" stroke={INK} strokeWidth="2" markerEnd={`url(#${uid}-arr-ink)`} />
        <text x="64" y="156" fill={INK} fontSize="14" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">I</text>

        {/* Highlighted tangent current element δl⃗ at top of loop */}
        <line x1="118" y1="47" x2="164" y2="47" stroke={GREEN} strokeWidth="4.5" markerEnd={`url(#${uid}-arr-green)`} />
        <text x="142" y="34" textAnchor="middle" fill={GREEN} fontSize="14" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">δl⃗</text>
        <text x="142" y="72" textAnchor="middle" fill={INK} fontSize="11.5" fontFamily={FONT_TH}>เวกเตอร์สัมผัสเส้นลวดทิศตาม I</text>

        <text x="136" y="256" textAnchor="middle" fill={INK} fontSize="12" fontFamily={FONT_TH} fontWeight="bold">
          (ก) วงจรไฟฟ้ากับ current element I δl⃗
        </text>
      </g>

      {/* Right Panel: รูป 2.2 Sky Blue frame */}
      <g transform="translate(298, 14)">
        <rect x="0" y="0" width="290" height="276" rx="8" fill="var(--tb-sky-bg)" stroke="var(--tb-sky-border)" strokeWidth="1.6" />

        {/* Wire 2 (top curved wire) */}
        <path d="M 22 108 C 72 64, 148 88, 268 72" fill="none" stroke={BLUE} strokeWidth="2.4" />
        {/* Wire 2 current arrow */}
        <line x1="56" y1="84" x2="80" y2="78" stroke={BLUE} strokeWidth="2" markerEnd={`url(#${uid}-arr-blue)`} />
        <text x="48" y="74" fill={BLUE} fontSize="13.5" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">I₂</text>

        {/* Wire 1 (bottom curved wire) */}
        <path d="M 22 214 C 95 172, 165 190, 268 214" fill="none" stroke={GREEN} strokeWidth="2.5" />
        {/* Wire 1 current arrow */}
        <line x1="54" y1="196" x2="78" y2="188" stroke={GREEN} strokeWidth="2" markerEnd={`url(#${uid}-arr-green)`} />
        <text x="48" y="182" fill={GREEN} fontSize="13.5" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">I₁</text>

        {/* Current element I1 dl1 on Wire 1 */}
        <line x1="100" y1="184" x2="132" y2="184" stroke={PURPLE} strokeWidth="4.6" markerEnd={`url(#${uid}-arr-purple)`} />
        <text x="112" y="206" textAnchor="middle" fill={PURPLE} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">I₁δl⃗₁</text>

        {/* Current element I2 dl2 on Wire 2 */}
        <line x1="168" y1="80" x2="200" y2="78" stroke={GREEN} strokeWidth="4.6" markerEnd={`url(#${uid}-arr-green)`} />
        <text x="184" y="60" textAnchor="middle" fill={GREEN} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">I₂δl⃗₂</text>

        {/* Displacement vector r_21 from element 1 to element 2 */}
        <line x1="114" y1="182" x2="180" y2="84" stroke={RED} strokeWidth="2.2" markerEnd={`url(#${uid}-arr-red)`} />
        <text x="158" y="142" fill={RED} fontSize="13.5" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">r⃗₂₁</text>

        {/* Force delta^(2) F_12 acting on element 1 */}
        <line x1="114" y1="182" x2="114" y2="138" stroke={INK} strokeWidth="2" markerEnd={`url(#${uid}-arr-ink)`} />
        <text x="108" y="132" textAnchor="end" fill={INK} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">δ⁽²⁾F⃗₁₂</text>

        {/* Force delta^(2) F_21 acting on element 2 (Notice NOT anti-parallel to F_12!) */}
        <line x1="184" y1="80" x2="206" y2="128" stroke={INK} strokeWidth="2" markerEnd={`url(#${uid}-arr-ink)`} />
        <text x="212" y="132" fill={INK} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">δ⁽²⁾F⃗₂₁</text>

        <text x="145" y="256" textAnchor="middle" fill={INK} fontSize="12" fontFamily={FONT_TH} fontWeight="bold">
          (ข) แรงกระทำระหว่าง current elements
        </text>
      </g>
    </svg>
  );
}

/**
 * 23. Gaussian Pillbox & Parallel-Plate Capacitor Electrostatic Pressure
 */
export function EmGaussPillboxCapacitor() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 305" className="w-full h-auto block" role="img" aria-label="พื้นผิวเกาส์ทรงกระบอกและสนามเฉลี่ยที่ทำให้เกิดความดันไฟฟ้าสถิตบนผิวตัวนำ">
      <ArrowDefs uid={uid} />
      {/* Left: Parallel Plate Capacitor & Field Energy Density */}
      <g transform="translate(14, 16)">
        <rect x="0" y="0" width="276" height="274" rx="8" fill="var(--surface-card)" fillOpacity="0.82" stroke={INK} strokeOpacity="0.18" />
        <text x="138" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">1. ตัวเก็บประจุแผ่นขนาน &amp; พลังงานสนาม</text>

        {/* Top plate (+sigma) */}
        <rect x="46" y="54" width="184" height="14" rx="2" fill={RED} fillOpacity="0.25" stroke={RED} strokeWidth="2" />
        <text x="138" y="47" textAnchor="middle" fill={RED} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">+Q  (+σ = Q/A)</text>

        {/* Bottom plate (-sigma) */}
        <rect x="46" y="182" width="184" height="14" rx="2" fill={BLUE} fillOpacity="0.25" stroke={BLUE} strokeWidth="2" />
        <text x="138" y="213" textAnchor="middle" fill={BLUE} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">−Q  (−σ)</text>

        {/* Shaded electric field volume Ad */}
        <rect x="48" y="68" width="180" height="114" fill={AMBER} fillOpacity="0.12" />
        {[72, 105, 138, 171, 204].map((x) => (
          <line key={x} x1={x} y1="72" x2={x} y2="176" stroke={AMBER} strokeWidth="2" markerEnd={`url(#${uid}-arr-amber)`} />
        ))}
        <text x="236" y="130" fill={INK} fontSize="13" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">d</text>
        <line x1="238" y1="68" x2="238" y2="112" stroke={MUTED} strokeWidth="1.3" />
        <line x1="238" y1="138" x2="238" y2="182" stroke={MUTED} strokeWidth="1.3" />

        <text x="138" y="236" textAnchor="middle" fill={INK} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">
          E = σ/ε₀ = V/d ,  U = ½CV² = (½ε₀E²)(Ad)
        </text>
        <text x="138" y="256" textAnchor="middle" fill={AMBER} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">
          ความหนาแน่นพลังงาน u_E = ½ε₀E²
        </text>
      </g>

      {/* Right: Gaussian Pillbox & Electrostatic Pressure */}
      <g transform="translate(306, 16)">
        <rect x="0" y="0" width="280" height="274" rx="8" fill="var(--surface-card)" fillOpacity="0.82" stroke={INK} strokeOpacity="0.18" />
        <text x="140" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">2. ผิวเกาส์ &amp; ความดันไฟฟ้าสถิต σ²/2ε₀</text>

        {/* Conductor body below surface */}
        <rect x="26" y="138" width="228" height="62" fill={INK} fillOpacity="0.1" stroke={INK} strokeWidth="1.8" />
        <text x="140" y="182" textAnchor="middle" fill={MUTED} fontSize="12" fontFamily={FONT_TH}>เนื้อตัวนำ (E_in = 0)</text>

        {/* Surface charges + + + */}
        {[48, 84, 120, 156, 192, 228].map((x) => (
          <text key={x} x={x} y="133" textAnchor="middle" fill={RED} fontSize="14" fontWeight="bold">+</text>
        ))}

        {/* Gaussian pillbox straddling surface */}
        <rect x="96" y="88" width="88" height="72" rx="4" fill={GREEN} fillOpacity="0.14" stroke={GREEN} strokeWidth="2" strokeDasharray="5,3" />
        <text x="192" y="102" fill={GREEN} fontSize="11.5" fontFamily={FONT_TH} fontWeight="bold">ผิวเกาส์ dA</text>

        {/* E_out arrow */}
        <line x1="140" y1="120" x2="140" y2="48" stroke={RED} strokeWidth="2.8" markerEnd={`url(#${uid}-arr-red)`} />
        <text x="150" y="64" fill={RED} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">E_out = σ/ε₀</text>

        <text x="140" y="222" textAnchor="middle" fill={INK} fontSize="11.5" fontFamily={FONT_MATH}>
          สนามที่กระทำต่อชิ้นประจุเอง: E_avg = ½(E_in + E_out) = σ/(2ε₀)
        </text>
        <text x="140" y="244" textAnchor="middle" fill={RED} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">
          P_elec = σ · E_avg = σ² / (2ε₀) = ½ε₀E²
        </text>
        <text x="140" y="262" textAnchor="middle" fill={MUTED} fontSize="10.8" fontFamily={FONT_TH}>
          (ชี้ผลักออกนอกผิวตัวนำเสมอ ไม่ว่าประจุจะเป็น + หรือ −)
        </text>
      </g>
    </svg>
  );
}

/**
 * 24. DC RC Circuit Transient Graphs (q(t), I(t), Time Constant tau = RC)
 */
export function EmRcTransientGraph() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 295" className="w-full h-auto block" role="img" aria-label="กราฟการอัดประจุและกระแสในวงจร RC เทียบเวลาคงตัว tau = RC">
      <ArrowDefs uid={uid} />
      {/* Left: RC Circuit schematic */}
      <g transform="translate(14, 16)">
        <rect x="0" y="0" width="222" height="262" rx="8" fill="var(--surface-card)" fillOpacity="0.82" stroke={INK} strokeOpacity="0.18" />
        <text x="111" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">วงจรอนุกรม RC</text>

        {/* Loop rectangle */}
        <path d="M 46 80 L 46 60 L 92 60 M 142 60 L 184 60 L 184 118 M 184 134 L 184 196 L 46 196 L 46 144" fill="none" stroke={INK} strokeWidth="2.2" />
        {/* Battery */}
        <line x1="30" y1="112" x2="62" y2="112" stroke={RED} strokeWidth="2.8" />
        <line x1="38" y1="126" x2="54" y2="126" stroke={RED} strokeWidth="4.4" />
        <line x1="46" y1="80" x2="46" y2="112" stroke={INK} strokeWidth="2.2" />
        <line x1="46" y1="126" x2="46" y2="144" stroke={INK} strokeWidth="2.2" />
        <text x="16" y="124" fill={RED} fontSize="13.5" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">ε</text>

        {/* Resistor */}
        <path d="M 92 60 L 98 51 L 106 69 L 114 51 L 122 69 L 130 51 L 136 60 L 142 60" fill="none" stroke={AMBER} strokeWidth="2.4" />
        <text x="117" y="45" textAnchor="middle" fill={AMBER} fontSize="13" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">R</text>

        {/* Capacitor */}
        <line x1="166" y1="118" x2="202" y2="118" stroke={BLUE} strokeWidth="3" />
        <line x1="166" y1="134" x2="202" y2="134" stroke={BLUE} strokeWidth="3" />
        <text x="150" y="130" fill={BLUE} fontSize="13" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">C</text>

        <text x="111" y="224" textAnchor="middle" fill={INK} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">ε − IR − q/C = 0</text>
        <text x="111" y="246" textAnchor="middle" fill={PURPLE} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">τ = RC (Time Constant)</text>
      </g>

      {/* Right: q(t) and I(t) curves */}
      <g transform="translate(250, 16)">
        <rect x="0" y="0" width="336" height="262" rx="8" fill="var(--surface-card)" fillOpacity="0.82" stroke={INK} strokeOpacity="0.18" />
        <text x="168" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">กราฟประจุ q(t) และกระแส I(t) ขณะชาร์จ</text>

        <line x1="42" y1="220" x2="42" y2="42" stroke={INK} strokeWidth="1.8" markerEnd={`url(#${uid}-arr-ink)`} />
        <line x1="34" y1="210" x2="318" y2="210" stroke={INK} strokeWidth="1.8" markerEnd={`url(#${uid}-arr-ink)`} />
        <text x="315" y="226" fill={INK} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>t</text>

        {/* Asymptote Q_max = Cε */}
        <line x1="42" y1="68" x2="310" y2="68" stroke={BLUE} strokeWidth="1.4" strokeDasharray="5,3" />
        <text x="12" y="72" fill={BLUE} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">Cε</text>

        {/* q(t) rising exponential */}
        <path d="M 42 210 Q 80 144, 128 120 T 298 71" fill="none" stroke={BLUE} strokeWidth="2.8" />
        {/* I(t) decaying exponential */}
        <path d="M 42 68 Q 80 134, 128 158 T 298 206" fill="none" stroke={RED} strokeWidth="2.6" strokeDasharray="6,3" />

        {/* t = tau vertical guide */}
        <line x1="128" y1="68" x2="128" y2="210" stroke={PURPLE} strokeWidth="1.4" strokeDasharray="4,3" />
        <circle cx="128" cy="120" r="4" fill={BLUE} />
        <circle cx="128" cy="158" r="4" fill={RED} />
        <text x="128" y="226" textAnchor="middle" fill={PURPLE} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">τ = RC</text>

        <text x="172" y="96" fill={BLUE} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">q(t) = Cε(1 − e⁻ᵗ/ᴿᶜ)</text>
        <text x="178" y="182" fill={RED} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">I(t) = (ε/R) e⁻ᵗ/ᴿᶜ</text>

        <text x="168" y="249" textAnchor="middle" fill={MUTED} fontSize="11" fontFamily={FONT_TH}>
          t = 0: C เสมือนลัดวงจร (V_C=0) • t → ∞: C เสมือนวงจรเปิด (I=0)
        </text>
      </g>
    </svg>
  );
}

/**
 * 25. Method of Images: Grounded Conducting Sphere & Apollonius Similar-Triangle Proof
 */
export function EmMethodOfImagesSphere() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 315" className="w-full h-auto block" role="img" aria-label="การพิสูจน์วิธีประจุภาพบนทรงกลมตัวนำต่อลงดินด้วยสามเหลี่ยมคล้ายอพอลโลเนียส">
      <ArrowDefs uid={uid} />
      {/* Conducting sphere centered at (165, 165) radius R = 88 */}
      <circle cx="165" cy="165" r="88" fill={BLUE} fillOpacity="0.14" stroke={BLUE} strokeWidth="2.6" />
      {/* Ground symbol at bottom of sphere */}
      <line x1="165" y1="253" x2="165" y2="274" stroke={INK} strokeWidth="2" />
      <line x1="150" y1="274" x2="180" y2="274" stroke={INK} strokeWidth="2" />
      <line x1="156" y1="280" x2="174" y2="280" stroke={INK} strokeWidth="1.8" />
      <line x1="161" y1="286" x2="169" y2="286" stroke={INK} strokeWidth="1.6" />
      <text x="188" y="282" fill={BLUE} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">V(R) = 0</text>

      {/* Axis through O, q', q */}
      <line x1="65" y1="165" x2="395" y2="165" stroke={MUTED} strokeWidth="1.4" strokeDasharray="4,3" />

      {/* Center O */}
      <circle cx="165" cy="165" r="3.5" fill={INK} />
      <text x="155" y="182" fill={INK} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">O</text>

      {/* Image charge q' inside at b = R^2/a -> R=88, a=185 => b = 7744/185 = 41.86 -> x = 165 + 42 = 207 */}
      <circle cx="207" cy="165" r="5" fill={BLUE} />
      <text x="207" y="184" textAnchor="middle" fill={BLUE} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">q&apos;</text>

      {/* Real charge q outside at a = 185 -> x = 350 */}
      <circle cx="350" cy="165" r="6" fill={RED} />
      <text x="350" y="186" textAnchor="middle" fill={RED} fontSize="14" fontFamily={FONT_MATH} fontWeight="bold">+q</text>

      {/* Point P on sphere at 55 deg: x = 165 + 88*cos(55) = 215.5, y = 165 - 88*sin(55) = 92.9 */}
      <circle cx="215.5" cy="93" r="4.5" fill={GREEN} />
      <text x="218" y="82" fill={GREEN} fontSize="13.5" fontFamily={FONT_MATH} fontWeight="bold">P</text>

      {/* Similar triangles O-q'-P and O-P-q */}
      <polygon points="165,165 207,165 215.5,93" fill={GREEN} fillOpacity="0.18" stroke="none" />
      <line x1="165" y1="165" x2="215.5" y2="93" stroke={INK} strokeWidth="2.2" />
      <line x1="207" y1="165" x2="215.5" y2="93" stroke={BLUE} strokeWidth="2.3" />
      <line x1="350" y1="165" x2="215.5" y2="93" stroke={RED} strokeWidth="2.3" />

      {/* Angle theta at O */}
      <path d="M 192 165 A 27 27 0 0 0 181 143" fill="none" stroke={INK} strokeWidth="1.5" />
      <text x="190" y="154" fill={INK} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>θ</text>

      {/* Distance labels */}
      <text x="176" y="122" fill={INK} fontSize="12.5" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">R</text>
      <text x="220" y="136" fill={BLUE} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">r₂</text>
      <text x="292" y="124" fill={RED} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">r₁</text>
      <text x="186" y="160" textAnchor="middle" fill={BLUE} fontSize="11.5" fontFamily={FONT_MATH}>b</text>
      <line x1="165" y1="210" x2="350" y2="210" stroke={RED} strokeWidth="1.5" markerStart={`url(#${uid}-arr-red)`} markerEnd={`url(#${uid}-arr-red)`} />
      <text x="275" y="226" textAnchor="middle" fill={RED} fontSize="12.5" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">a</text>

      {/* Right panel: Pure Geometric Similar-Triangle Proof */}
      <rect x="404" y="22" width="184" height="270" rx="8" fill="var(--surface-card)" fillOpacity="0.88" stroke={INK} strokeOpacity="0.2" />
      <text x="496" y="45" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">
        พิสูจน์เรขาคณิตอพอลโลเนียส
      </text>
      <line x1="416" y1="54" x2="576" y2="54" stroke={INK} strokeOpacity="0.18" />

      <text x="416" y="76" fill={GREEN} fontSize="11.5" fontFamily={FONT_TH} fontWeight="bold">เงื่อนไขสามเหลี่ยมคล้าย:</text>
      <text x="416" y="95" fill={INK} fontSize="12" fontFamily={FONT_MATH}>△Oq&apos;P ∼ △OPq (ร่วมมุม θ)</text>
      <text x="416" y="114" fill={BLUE} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">⇔  b / R = R / a  ⇒  b = R²/a</text>

      <text x="416" y="142" fill={RED} fontSize="11.5" fontFamily={FONT_TH} fontWeight="bold">อัตราส่วนด้านที่สมนัยกัน:</text>
      <text x="416" y="162" fill={INK} fontSize="12.5" fontFamily={FONT_MATH}>r₂ / r₁ = R / a (คงที่ทุกมุม θ!)</text>

      <text x="416" y="190" fill={INK} fontSize="11.5" fontFamily={FONT_TH} fontWeight="bold">บังคับ V(P) = 0 ตลอดผิว:</text>
      <text x="416" y="210" fill={INK} fontSize="12" fontFamily={FONT_MATH}>q/r₁ + q&apos;/r₂ = 0</text>
      <rect x="416" y="222" width="160" height="54" rx="5" fill={AMBER} fillOpacity="0.16" stroke={AMBER} strokeWidth="1.4" />
      <text x="496" y="242" textAnchor="middle" fill={INK} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">q&apos; = −(r₂/r₁)q = −(R/a)q</text>
      <text x="496" y="264" textAnchor="middle" fill={BLUE} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">b = R² / a</text>
    </svg>
  );
}

/**
 * 26. Crossed E x B Cycloid Rolling-Wheel Geometry
 */
export function EmCrossedEbCycloid() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 295" className="w-full h-auto block" role="img" aria-label="การเคลื่อนที่แบบไซคลอยด์ในสนามแม่เหล็กไฟฟ้าไขว้ด้วยเรขาคณิตล้อกลิ้ง">
      <ArrowDefs uid={uid} />
      {/* Field indicators E up, B out of page */}
      <rect x="20" y="18" width="106" height="72" rx="6" fill="var(--surface-card)" fillOpacity="0.86" stroke={INK} strokeOpacity="0.18" />
      <line x1="42" y1="74" x2="42" y2="34" stroke={RED} strokeWidth="2.4" markerEnd={`url(#${uid}-arr-red)`} />
      <text x="50" y="48" fill={RED} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">E⃗ (ŷ)</text>
      <circle cx="96" cy="54" r="10" fill="none" stroke={BLUE} strokeWidth="2" />
      <circle cx="96" cy="54" r="2.8" fill={BLUE} />
      <text x="96" y="80" textAnchor="middle" fill={BLUE} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">B⃗ (ẑ)</text>

      {/* Axes */}
      <line x1="48" y1="246" x2="48" y2="104" stroke={INK} strokeWidth="1.8" markerEnd={`url(#${uid}-arr-ink)`} />
      <line x1="36" y1="236" x2="572" y2="236" stroke={INK} strokeWidth="1.8" markerEnd={`url(#${uid}-arr-ink)`} />
      <text x="34" y="112" fill={INK} fontSize="13" fontStyle="italic" fontFamily={FONT_MATH}>y</text>
      <text x="568" y="252" fill={INK} fontSize="13" fontStyle="italic" fontFamily={FONT_MATH}>x</text>

      {/* Ceiling height line y_max = 2R_c */}
      <line x1="48" y1="116" x2="552" y2="116" stroke={GREEN} strokeWidth="1.4" strokeDasharray="5,3" />
      <text x="556" y="120" fill={GREEN} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">2R_c</text>

      {/* Rolling guiding circle (center moving along y = 176 at speed v_d = E/B, radius R_c = 60) */}
      <line x1="48" y1="176" x2="552" y2="176" stroke={PURPLE} strokeWidth="1.4" strokeDasharray="4,4" />
      <circle cx="242" cy="176" r="60" fill={PURPLE} fillOpacity="0.1" stroke={PURPLE} strokeWidth="1.8" strokeDasharray="5,3" />
      <circle cx="242" cy="176" r="3.5" fill={PURPLE} />
      <line x1="242" y1="176" x2="318" y2="176" stroke={PURPLE} strokeWidth="2.4" markerEnd={`url(#${uid}-arr-purple)`} />
      <text x="292" y="168" fill={PURPLE} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">v_d = E/B</text>

      {/* Exact Cycloid arches: x = R(t - sin t), y = R(1 - cos t), R=60, period = 2*pi*60 = 377 */}
      {/* Scaled visually: cusp at x=48, peak at x=198 (y=116), cusp at x=348, peak at x=498 */}
      <path
        d="M 48 236 C 58 175, 118 116, 198 116 C 278 116, 338 175, 348 236 C 358 175, 418 116, 498 116 C 525 116, 545 130, 560 152"
        fill="none"
        stroke={BLUE}
        strokeWidth="3.2"
      />

      {/* Particle on arch */}
      <circle cx="198" cy="116" r="5" fill={RED} />
      <line x1="198" y1="116" x2="268" y2="116" stroke={RED} strokeWidth="2.4" markerEnd={`url(#${uid}-arr-red)`} />
      <text x="236" y="106" textAnchor="middle" fill={RED} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">v_max = 2E/B</text>

      {/* Info strip */}
      <rect x="148" y="18" width="434" height="68" rx="7" fill="var(--surface-card)" fillOpacity="0.88" stroke={INK} strokeOpacity="0.18" />
      <text x="365" y="40" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">
        ในกรอบอ้างอิงที่วิ่งด้วยความเร็ว v⃗_d = (E⃗×B⃗)/B² → E⃗&apos; = 0 (หมุนเป็นวงกลมรัศมี R_c!)
      </text>
      <text x="365" y="62" textAnchor="middle" fill={BLUE} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">
        R_c = mE/(qB²)  •  y_max = 2mE/(qB²)  •  ระยะก้าว Δx = 2πR_c
      </text>
      <text x="300" y="280" textAnchor="middle" fill={MUTED} fontSize="11" fontFamily={FONT_TH}>
        ที่จุดยอด (y_max) ความเร็วในกรอบแล็บเป็น 2v_d ตรงกับจุดบนสุดของล้อที่กลิ้งไม่ไถลพอดี!
      </text>
    </svg>
  );
}

/**
 * 27. Poynting Vector Radial Energy Flow into Cylindrical Resistor (Griffiths Ex. 8.1)
 */
export function EmFaradayRailPoynting() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 300" className="w-full h-auto block" role="img" aria-label="เวกเตอร์พอยน์ติง S = (E x B)/mu0 ไหลพุ่งเข้าทางผิวข้างลวดตัวต้านทาน">
      <ArrowDefs uid={uid} />
      {/* Cylindrical resistor wire oriented horizontally */}
      <ellipse cx="115" cy="145" rx="22" ry="56" fill={AMBER} fillOpacity="0.22" stroke={AMBER} strokeWidth="2.2" />
      <path d="M 115 89 L 415 89 A 22 56 0 0 1 415 201 L 115 201" fill={AMBER} fillOpacity="0.14" stroke={AMBER} strokeWidth="2.2" />
      <ellipse cx="415" cy="145" rx="22" ry="56" fill={AMBER} fillOpacity="0.24" stroke={AMBER} strokeWidth="2.2" />

      {/* Current I and E along +z (rightward) */}
      <line x1="150" y1="145" x2="365" y2="145" stroke={RED} strokeWidth="3" markerEnd={`url(#${uid}-arr-red)`} />
      <text x="260" y="136" textAnchor="middle" fill={RED} fontSize="13.5" fontFamily={FONT_MATH} fontWeight="bold">
        I ,  E⃗ = (V/L) ẑ
      </text>

      {/* Azimuthal magnetic field B loop around cylinder */}
      <path d="M 278 60 C 318 60, 326 230, 278 230" fill="none" stroke={BLUE} strokeWidth="2.6" markerEnd={`url(#${uid}-arr-blue)`} />
      <path d="M 278 230 C 242 230, 240 198, 250 175" fill="none" stroke={BLUE} strokeWidth="2" strokeDasharray="4,3" />
      <text x="322" y="76" fill={BLUE} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">B⃗ = (μ₀I/2πa) φ̂</text>

      {/* Radial inward Poynting vector S arrows from top and bottom into surface */}
      {[175, 245, 345].map((x) => (
        <g key={x}>
          <line x1={x} y1="36" x2={x} y2="83" stroke={GREEN} strokeWidth="2.8" markerEnd={`url(#${uid}-arr-green)`} />
          <line x1={x} y1="254" x2={x} y2="207" stroke={GREEN} strokeWidth="2.8" markerEnd={`url(#${uid}-arr-green)`} />
        </g>
      ))}
      <text x="175" y="28" textAnchor="middle" fill={GREEN} fontSize="13" fontFamily={FONT_MATH} fontWeight="bold">S⃗ (พุ่งเข้าผิวข้าง)</text>
      <text x="345" y="274" textAnchor="middle" fill={GREEN} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">S⃗ = (1/μ₀)(E⃗ × B⃗) = −(VI / 2πaL) r̂</text>

      {/* Radius & Length callouts */}
      <line x1="115" y1="145" x2="115" y2="89" stroke={INK} strokeWidth="1.6" />
      <text x="103" y="120" fill={INK} fontSize="13" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">a</text>

      {/* Right Summary Box */}
      <rect x="454" y="42" width="134" height="206" rx="8" fill="var(--surface-card)" fillOpacity="0.9" stroke={INK} strokeOpacity="0.2" />
      <text x="521" y="66" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">ทฤษฎีบทพอยน์ติง</text>
      <line x1="466" y1="76" x2="576" y2="76" stroke={INK} strokeOpacity="0.18" />
      <text x="521" y="102" textAnchor="middle" fill={GREEN} fontSize="12" fontFamily={FONT_MATH}>ẑ × φ̂ = −r̂</text>
      <text x="521" y="126" textAnchor="middle" fill={INK} fontSize="11.5" fontFamily={FONT_TH}>พื้นที่ผิวข้าง:</text>
      <text x="521" y="144" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_MATH}>A = 2πaL</text>
      <text x="521" y="172" textAnchor="middle" fill={RED} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">P_in = |S⃗| · A</text>
      <rect x="466" y="186" width="110" height="36" rx="5" fill={GREEN} fillOpacity="0.16" stroke={GREEN} strokeWidth="1.4" />
      <text x="521" y="209" textAnchor="middle" fill={GREEN} fontSize="14" fontFamily={FONT_MATH} fontWeight="bold">= VI = I²R</text>
    </svg>
  );
}

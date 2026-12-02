// src/components/textbook/diagrams/ThermoFluidsDiagrams.tsx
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
 * 16. Bernoulli Streamline Tube Work-Energy Geometry
 */
export function BernoulliStreamtubeWork() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 305" className="w-full h-auto block" role="img" aria-label="การพิสูจน์สมการแบร์นูลลีจากทฤษฎีบทงาน-พลังงานในท่อกระแส">
      <ArrowDefs uid={uid} />
      {/* Reference datum line y = 0 */}
      <line x1="25" y1="265" x2="575" y2="265" stroke={MUTED} strokeWidth="1.5" strokeDasharray="5,4" />
      <text x="545" y="258" fill={MUTED} fontSize="11.5" fontFamily={FONT_MATH}>h = 0</text>

      {/* Streamtube outer walls */}
      <path d="M 55 152 C 210 152, 260 66, 490 66" fill="none" stroke={INK} strokeWidth="2.4" />
      <path d="M 55 228 C 210 228, 260 112, 490 112" fill="none" stroke={INK} strokeWidth="2.4" />
      <path d="M 55 152 C 210 152, 260 66, 490 66 L 490 112 C 260 112, 210 228, 55 228 Z" fill={BLUE} fillOpacity="0.1" />

      {/* Plug 1 (left, wider A1, shorter dx1) */}
      <rect x="78" y="152" width="42" height="76" fill={BLUE} fillOpacity="0.28" stroke={BLUE} strokeWidth="2" />
      <line x1="36" y1="190" x2="74" y2="190" stroke={RED} strokeWidth="2.8" markerEnd={`url(#${uid}-arr-red)`} />
      <text x="30" y="180" fill={RED} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">P₁A₁</text>
      <text x="99" y="194" textAnchor="middle" fill={BLUE} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">ΔV</text>
      <text x="99" y="144" textAnchor="middle" fill={BLUE} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">dx₁ = v₁dt</text>
      <text x="99" y="244" textAnchor="middle" fill={INK} fontSize="12" fontFamily={FONT_MATH}>A₁, v₁</text>

      {/* Height h1 arrow */}
      <line x1="145" y1="265" x2="145" y2="190" stroke={GREEN} strokeWidth="1.8" markerStart={`url(#${uid}-arr-green)`} markerEnd={`url(#${uid}-arr-green)`} />
      <text x="152" y="232" fill={GREEN} fontSize="13" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">h₁</text>

      {/* Plug 2 (right, narrower A2, longer dx2) */}
      <rect x="405" y="66" width="72" height="46" fill={AMBER} fillOpacity="0.32" stroke={AMBER} strokeWidth="2" />
      <line x1="530" y1="89" x2="482" y2="89" stroke={RED} strokeWidth="2.8" markerEnd={`url(#${uid}-arr-red)`} />
      <text x="534" y="84" fill={RED} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">P₂A₂</text>
      <text x="441" y="93" textAnchor="middle" fill={AMBER} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">ΔV</text>
      <text x="441" y="57" textAnchor="middle" fill={AMBER} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">dx₂ = v₂dt</text>
      <text x="441" y="128" textAnchor="middle" fill={INK} fontSize="12" fontFamily={FONT_MATH}>A₂, v₂</text>

      {/* Height h2 arrow */}
      <line x1="382" y1="265" x2="382" y2="89" stroke={GREEN} strokeWidth="1.8" markerStart={`url(#${uid}-arr-green)`} markerEnd={`url(#${uid}-arr-green)`} />
      <text x="389" y="182" fill={GREEN} fontSize="13" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">h₂</text>

      {/* Streamline flow arrow */}
      <path d="M 175 186 C 245 180, 290 95, 360 89" fill="none" stroke={BLUE} strokeWidth="1.8" strokeDasharray="5,3" markerEnd={`url(#${uid}-arr-blue)`} />

      {/* Equation proof box */}
      <rect x="200" y="170" width="375" height="78" rx="7" fill="var(--surface-card)" fillOpacity="0.9" stroke={INK} strokeOpacity="0.2" />
      <text x="387" y="191" textAnchor="middle" fill={INK} fontSize="12" fontFamily={FONT_TH} fontWeight="bold">
        สมการต่อเนื่อง: ΔV = A₁dx₁ = A₂dx₂ ⇒ A₁v₁ = A₂v₂
      </text>
      <text x="387" y="211" textAnchor="middle" fill={RED} fontSize="12" fontFamily={FONT_MATH}>
        W_net = (P₁ − P₂)ΔV = ΔK + ΔU = ½ρΔV(v₂² − v₁²) + ρΔVg(h₂ − h₁)
      </text>
      <text x="387" y="233" textAnchor="middle" fill={BLUE} fontSize="13.5" fontFamily={FONT_MATH} fontWeight="bold">
        ⇒  P₁ + ½ρv₁² + ρgh₁ = P₂ + ½ρv₂² + ρgh₂
      </text>
    </svg>
  );
}

/**
 * 17. Microscopic & Macroscopic Cause of Adiabatic Heating (dQ = 0)
 */
export function AdiabaticPistonMechanism() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 315" className="w-full h-auto block" role="img" aria-label="กลไกเชิงจุลภาคและมหภาคที่ทำให้การอัดแบบอะเดียแบติกมีอุณหภูมิสูงขึ้น">
      <ArrowDefs uid={uid} />
      {/* Left panel: Insulated Cylinder & Elastic Molecule Bounce */}
      <g transform="translate(14, 16)">
        <rect x="0" y="0" width="320" height="282" rx="8" fill="var(--surface-card)" fillOpacity="0.82" stroke={INK} strokeOpacity="0.18" />
        <text x="160" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">
          1. กลไกระดับโมเลกุล: ทำไมอัดเร็วๆ แก๊สจึงร้อนขึ้น?
        </text>

        {/* Thick Adiabatic Insulation Walls (Hatched) */}
        <rect x="26" y="46" width="268" height="148" rx="6" fill="none" stroke={AMBER} strokeWidth="9" strokeDasharray="8,4" />
        <rect x="31" y="51" width="258" height="138" rx="3" fill={BLUE} fillOpacity="0.08" stroke={INK} strokeWidth="2" />
        <text x="160" y="42" textAnchor="middle" fill={AMBER} fontSize="11.5" fontFamily={FONT_TH} fontWeight="bold">
          ผนังฉนวนความร้อนสมบูรณ์ (δQ = 0: ความร้อนไหลออกไม่ได้!)
        </text>

        {/* Moving Piston inside cylinder moving LEFT */}
        <rect x="206" y="53" width="22" height="134" fill={RED} fillOpacity="0.28" stroke={RED} strokeWidth="2.2" />
        <rect x="228" y="109" width="60" height="22" fill={RED} fillOpacity="0.2" stroke={RED} strokeWidth="1.8" />
        <line x1="278" y1="90" x2="234" y2="90" stroke={RED} strokeWidth="2.6" markerEnd={`url(#${uid}-arr-red)`} />
        <text x="256" y="82" textAnchor="middle" fill={RED} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">v_p</text>
        <text x="217" y="205" textAnchor="middle" fill={RED} fontSize="11" fontFamily={FONT_MATH}>dV &lt; 0</text>

        {/* Gas Molecule colliding with moving piston */}
        <circle cx="135" cy="96" r="8" fill={BLUE} />
        <line x1="145" y1="96" x2="196" y2="96" stroke={BLUE} strokeWidth="2.2" markerEnd={`url(#${uid}-arr-blue)`} />
        <text x="168" y="88" textAnchor="middle" fill={BLUE} fontSize="11.5" fontFamily={FONT_MATH}>v_x (ก่อนชน)</text>

        {/* Rebound molecule faster! */}
        <circle cx="155" cy="146" r="8" fill={RED} />
        <line x1="145" y1="146" x2="62" y2="146" stroke={RED} strokeWidth="2.8" markerEnd={`url(#${uid}-arr-red)`} />
        <text x="112" y="166" textAnchor="middle" fill={RED} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">
          v&apos;_x = v_x + 2v_p (เร็วขึ้น!)
        </text>

        {/* Energy flow summary */}
        <text x="160" y="228" textAnchor="middle" fill={INK} fontSize="11.5" fontFamily={FONT_TH}>
          ลูกสูบที่พุ่งเข้าหาโมเลกุลทำตัวเหมือนไม้เทนนิสหวดลูกบอล
        </text>
        <text x="160" y="248" textAnchor="middle" fill={RED} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">
          ΔK_mol &gt; 0 ⇒ พลังงานภายใน U ↑ ⇒ อุณหภูมิ T ↑
        </text>
        <text x="160" y="268" textAnchor="middle" fill={BLUE} fontSize="11" fontFamily={FONT_TH}>
          (กลับกัน: เมื่อขยายตัว ลูกสูบหนีโมเลกุล → เด้งช้าลง → แก๊สเย็นลง!)
        </text>
      </g>

      {/* Right panel: Thermodynamic Causal Chain to PV^gamma = const */}
      <g transform="translate(348, 16)">
        <rect x="0" y="0" width="238" height="282" rx="8" fill="var(--surface-card)" fillOpacity="0.86" stroke={INK} strokeOpacity="0.18" />
        <text x="119" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">
          2. ห่วงโซ่เหตุผลสู่สูตร PVᵞ = const
        </text>

        {/* Step boxes */}
        <rect x="14" y="38" width="210" height="36" rx="5" fill={AMBER} fillOpacity="0.16" stroke={AMBER} strokeWidth="1.3" />
        <text x="119" y="54" textAnchor="middle" fill={INK} fontSize="11.5" fontFamily={FONT_TH} fontWeight="bold">กฎข้อ 1 (δQ = 0, ผันกลับได้)</text>
        <text x="119" y="69" textAnchor="middle" fill={AMBER} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">dU = −P dV ⇒ nC_V dT + P dV = 0</text>

        <line x1="119" y1="74" x2="119" y2="92" stroke={INK} strokeWidth="1.6" markerEnd={`url(#${uid}-arr-ink)`} />

        <rect x="14" y="94" width="210" height="38" rx="5" fill={BLUE} fillOpacity="0.14" stroke={BLUE} strokeWidth="1.3" />
        <text x="119" y="110" textAnchor="middle" fill={INK} fontSize="11.5" fontFamily={FONT_TH} fontWeight="bold">แทนกฎแก๊สอุดมคติ P = nRT/V</text>
        <text x="119" y="126" textAnchor="middle" fill={BLUE} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">C_V (dT/T) + R (dV/V) = 0</text>

        <line x1="119" y1="132" x2="119" y2="150" stroke={INK} strokeWidth="1.6" markerEnd={`url(#${uid}-arr-ink)`} />

        <rect x="14" y="152" width="210" height="38" rx="5" fill={GREEN} fillOpacity="0.14" stroke={GREEN} strokeWidth="1.3" />
        <text x="119" y="168" textAnchor="middle" fill={INK} fontSize="11.5" fontFamily={FONT_TH} fontWeight="bold">ใช้ R/C_V = (C_P−C_V)/C_V = γ−1</text>
        <text x="119" y="184" textAnchor="middle" fill={GREEN} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">ln T + (γ−1) ln V = const</text>

        <line x1="119" y1="190" x2="119" y2="208" stroke={INK} strokeWidth="1.6" markerEnd={`url(#${uid}-arr-ink)`} />

        <rect x="14" y="210" width="210" height="58" rx="6" fill={RED} fillOpacity="0.15" stroke={RED} strokeWidth="1.8" />
        <text x="119" y="231" textAnchor="middle" fill={RED} fontSize="13.5" fontFamily={FONT_MATH} fontWeight="bold">
          T V^(γ−1) = const
        </text>
        <text x="119" y="253" textAnchor="middle" fill={RED} fontSize="14.5" fontFamily={FONT_MATH} fontWeight="bold">
          P V^γ = const  (γ = C_P/C_V)
        </text>
      </g>
    </svg>
  );
}

/**
 * 18. Geometric P-V Graph Proof: Adiabat is gamma-times Steeper than Isotherm + Polytropic Zones
 */
export function AdiabaticVsIsothermalPv() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 325" className="w-full h-auto block" role="img" aria-label="การเปรียบเทียบความชันกราฟ P-V ระหว่างเส้นอะเดียแบติกกับไอโซเทอร์มอลและโซนโพลีโทรปิก">
      <ArrowDefs uid={uid} />
      {/* Grid */}
      {[75, 125, 175, 225].map((y) => (
        <line key={y} x1="65" y1={y} x2="385" y2={y} stroke={GRID} strokeWidth="1" />
      ))}
      {[120, 185, 250, 315].map((x) => (
        <line key={x} x1={x} y1="40" x2={x} y2="265" stroke={GRID} strokeWidth="1" />
      ))}

      {/* Shaded work difference region between isotherm and adiabat from V0 (195) to V2 (330) */}
      <path d="M 195 148 Q 252 178, 330 194 L 330 226 Q 250 202, 195 148 Z" fill={AMBER} fillOpacity="0.22" />

      {/* Axes */}
      <line x1="65" y1="275" x2="65" y2="28" stroke={INK} strokeWidth="2" markerEnd={`url(#${uid}-arr-ink)`} />
      <line x1="54" y1="265" x2="395" y2="265" stroke={INK} strokeWidth="2" markerEnd={`url(#${uid}-arr-ink)`} />
      <text x="48" y="34" fill={INK} fontSize="15" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">P</text>
      <text x="398" y="270" fill={INK} fontSize="15" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">V</text>

      {/* Isobaric (n=0) and Isochoric (n=inf) dashed reference through (195, 148) */}
      <line x1="95" y1="148" x2="355" y2="148" stroke={MUTED} strokeWidth="1.3" strokeDasharray="4,4" />
      <line x1="195" y1="50" x2="195" y2="265" stroke={MUTED} strokeWidth="1.3" strokeDasharray="4,4" />
      <text x="358" y="152" fill={MUTED} fontSize="11" fontFamily={FONT_MATH}>n=0 (Isobar)</text>
      <text x="195" y="44" textAnchor="middle" fill={MUTED} fontSize="11" fontFamily={FONT_MATH}>n=∞ (Isochor)</text>

      {/* Isotherm PV = const through (195, 148) */}
      <path d="M 108 62 Q 145 118, 195 148 T 360 200" fill="none" stroke={BLUE} strokeWidth="2.8" />
      {/* Adiabat PV^gamma = const through (195, 148) — noticeably STEEPER! */}
      <path d="M 134 45 Q 160 105, 195 148 T 355 232" fill="none" stroke={RED} strokeWidth="3" />

      {/* Tangent lines at crossing point (195, 148) */}
      <line x1="140" y1="122" x2="275" y2="186" stroke={BLUE} strokeWidth="1.6" strokeDasharray="5,3" />
      <line x1="158" y1="102" x2="256" y2="224" stroke={RED} strokeWidth="1.6" strokeDasharray="5,3" />

      {/* Crossing point (V0, P0) */}
      <circle cx="195" cy="148" r="5" fill={INK} />
      <text x="42" y="152" fill={INK} fontSize="13" fontFamily={FONT_MATH}>P₀</text>
      <text x="195" y="282" textAnchor="middle" fill={INK} fontSize="13" fontFamily={FONT_MATH}>V₀</text>
      <text x="330" y="282" textAnchor="middle" fill={MUTED} fontSize="12" fontFamily={FONT_MATH}>V₂</text>
      <line x1="330" y1="194" x2="330" y2="265" stroke={MUTED} strokeWidth="1.2" strokeDasharray="3,3" />

      {/* Curve Labels */}
      <text x="315" y="182" fill={BLUE} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">PV = const (n=1)</text>
      <text x="295" y="244" fill={RED} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">PVᵞ = const (n=γ)</text>
      <text x="268" y="205" fill={AMBER} fontSize="11" fontFamily={FONT_TH} fontWeight="bold">W_iso &gt; W_adiab</text>

      {/* Negative heat capacity region 1 < n < gamma highlight */}
      <text x="128" y="96" fill={PURPLE} fontSize="10.5" fontFamily={FONT_TH} fontWeight="bold">โซน C_n &lt; 0</text>
      <text x="128" y="109" fill={PURPLE} fontSize="10" fontFamily={FONT_MATH}>(1 &lt; n &lt; γ)</text>

      {/* Right panel: Exact Geometric Slope Ratio Proof */}
      <rect x="412" y="28" width="176" height="258" rx="8" fill="var(--surface-card)" fillOpacity="0.88" stroke={INK} strokeOpacity="0.2" />
      <text x="500" y="50" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">
        พิสูจน์ความชันบนกราฟ P-V
      </text>
      <line x1="424" y1="60" x2="576" y2="60" stroke={INK} strokeOpacity="0.18" />

      <text x="424" y="82" fill={BLUE} fontSize="11.5" fontFamily={FONT_TH} fontWeight="bold">1. เส้นไอโซเทอร์มอล (PV=K):</text>
      <text x="426" y="100" fill={INK} fontSize="12" fontFamily={FONT_MATH}>P dV + V dP = 0</text>
      <text x="426" y="118" fill={BLUE} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">(dP/dV)_iso = −P₀ / V₀</text>

      <text x="424" y="146" fill={RED} fontSize="11.5" fontFamily={FONT_TH} fontWeight="bold">2. เส้นอะเดียแบติก (PVᵞ=K):</text>
      <text x="426" y="164" fill={INK} fontSize="12" fontFamily={FONT_MATH}>γP Vᵞ⁻¹dV + Vᵞ dP = 0</text>
      <text x="426" y="182" fill={RED} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">(dP/dV)_adiab = −γ(P₀/V₀)</text>

      <rect x="424" y="198" width="152" height="44" rx="5" fill={RED} fillOpacity="0.14" stroke={RED} strokeWidth="1.4" />
      <text x="500" y="216" textAnchor="middle" fill={INK} fontSize="11.5" fontFamily={FONT_TH} fontWeight="bold">อัตราส่วนความชันที่จุดตัด:</text>
      <text x="500" y="234" textAnchor="middle" fill={RED} fontSize="13.5" fontFamily={FONT_MATH} fontWeight="bold">
        Slope_adiab / Slope_iso = γ &gt; 1
      </text>

      <text x="500" y="260" textAnchor="middle" fill={MUTED} fontSize="10.5" fontFamily={FONT_TH}>
        เพราะขยายตัวแล้ว T ลดลงด้วย
      </text>
      <text x="500" y="275" textAnchor="middle" fill={MUTED} fontSize="10.5" fontFamily={FONT_TH}>
        ความดัน P จึงตกฮวบเร็วกว่า γ เท่า!
      </text>

      <text x="300" y="312" textAnchor="middle" fill={MUTED} fontSize="11" fontFamily={FONT_TH}>
        ในห้องสอบ TPhO: เส้นตรงใดๆ บนกราฟ P-V จะสลับจากดูดความร้อนเป็นคายความร้อน ณ จุดที่สัมผัสกับเส้นอะเดียแบติกพอดี!
      </text>
    </svg>
  );
}

/**
 * 19. Carnot Cycle P-V vs T-S Geometric Rectangle Proof of eta = 1 - T_C/T_H
 */
export function CarnotPvTsGeometry() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 305" className="w-full h-auto block" role="img" aria-label="การพิสูจน์ประสิทธิภาพวัฏจักรคาร์โนต์จากพื้นที่สี่เหลี่ยมในแผนภาพ T-S">
      <ArrowDefs uid={uid} />
      {/* Left: P-V curved Carnot loop */}
      <g transform="translate(15, 16)">
        <rect x="0" y="0" width="274" height="272" rx="8" fill="var(--surface-card)" fillOpacity="0.8" stroke={INK} strokeOpacity="0.18" />
        <text x="137" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">1. แผนภาพ P-V (เส้นโค้ง 4 เส้น)</text>

        <line x1="36" y1="234" x2="36" y2="40" stroke={INK} strokeWidth="1.7" markerEnd={`url(#${uid}-arr-ink)`} />
        <line x1="28" y1="226" x2="256" y2="226" stroke={INK} strokeWidth="1.7" markerEnd={`url(#${uid}-arr-ink)`} />
        <text x="20" y="48" fill={INK} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>P</text>
        <text x="252" y="242" fill={INK} fontSize="12" fontStyle="italic" fontFamily={FONT_MATH}>V</text>

        {/* Shaded Carnot loop */}
        <path d="M 74 78 Q 130 108, 178 122 Q 204 166, 228 188 Q 168 180, 126 164 Q 94 128, 74 78 Z" fill={AMBER} fillOpacity="0.24" stroke="none" />
        {/* 1->2 Isotherm T_H (Red) */}
        <path d="M 74 78 Q 130 108, 178 122" fill="none" stroke={RED} strokeWidth="2.8" />
        {/* 2->3 Adiabat (Purple) */}
        <path d="M 178 122 Q 204 166, 228 188" fill="none" stroke={PURPLE} strokeWidth="2.4" />
        {/* 3->4 Isotherm T_C (Blue) */}
        <path d="M 228 188 Q 168 180, 126 164" fill="none" stroke={BLUE} strokeWidth="2.8" />
        {/* 4->1 Adiabat (Purple) */}
        <path d="M 126 164 Q 94 128, 74 78" fill="none" stroke={PURPLE} strokeWidth="2.4" />

        <circle cx="74" cy="78" r="3.5" fill={INK} />
        <circle cx="178" cy="122" r="3.5" fill={INK} />
        <circle cx="228" cy="188" r="3.5" fill={INK} />
        <circle cx="126" cy="164" r="3.5" fill={INK} />

        <text x="64" y="74" fill={INK} fontSize="11.5" fontFamily={FONT_MATH}>1</text>
        <text x="184" y="118" fill={INK} fontSize="11.5" fontFamily={FONT_MATH}>2</text>
        <text x="234" y="194" fill={INK} fontSize="11.5" fontFamily={FONT_MATH}>3</text>
        <text x="114" y="176" fill={INK} fontSize="11.5" fontFamily={FONT_MATH}>4</text>

        <text x="135" y="88" fill={RED} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">T_H (รับ Q_H)</text>
        <text x="165" y="204" fill={BLUE} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">T_C (คาย Q_C)</text>
        <text x="150" y="148" textAnchor="middle" fill={AMBER} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">W_net</text>
        <text x="137" y="258" textAnchor="middle" fill={MUTED} fontSize="11" fontFamily={FONT_TH}>W_net = ∮ P dV (พื้นที่ในห่วงปิด)</text>
      </g>

      {/* Right: T-S Crisp Rectangle Geometric Proof */}
      <g transform="translate(306, 16)">
        <rect x="0" y="0" width="280" height="272" rx="8" fill="var(--surface-card)" fillOpacity="0.84" stroke={INK} strokeOpacity="0.18" />
        <text x="140" y="22" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">2. แผนภาพ T-S (สี่เหลี่ยมผืนผ้าเป๊ะ!)</text>

        {/* Rejected heat Q_C area = T_C * Delta S */}
        <rect x="78" y="152" width="144" height="68" fill={BLUE} fillOpacity="0.16" />
        {/* Net work area W = (T_H - T_C) * Delta S */}
        <rect x="78" y="72" width="144" height="80" fill={AMBER} fillOpacity="0.28" stroke={INK} strokeWidth="2.2" />

        {/* Colored edges matching P-V */}
        <line x1="78" y1="72" x2="222" y2="72" stroke={RED} strokeWidth="3.2" />
        <line x1="78" y1="152" x2="222" y2="152" stroke={BLUE} strokeWidth="3.2" />
        <line x1="222" y1="72" x2="222" y2="152" stroke={PURPLE} strokeWidth="2.6" />
        <line x1="78" y1="72" x2="78" y2="152" stroke={PURPLE} strokeWidth="2.6" />

        {/* Axes */}
        <line x1="42" y1="228" x2="42" y2="40" stroke={INK} strokeWidth="1.7" markerEnd={`url(#${uid}-arr-ink)`} />
        <line x1="34" y1="220" x2="262" y2="220" stroke={INK} strokeWidth="1.7" markerEnd={`url(#${uid}-arr-ink)`} />
        <text x="26" y="48" fill={INK} fontSize="12.5" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">T</text>
        <text x="260" y="236" fill={INK} fontSize="12.5" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">S</text>

        <text x="20" y="76" fill={RED} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">T_H</text>
        <text x="20" y="156" fill={BLUE} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">T_C</text>
        <text x="78" y="236" textAnchor="middle" fill={MUTED} fontSize="11" fontFamily={FONT_MATH}>S₁</text>
        <text x="222" y="236" textAnchor="middle" fill={MUTED} fontSize="11" fontFamily={FONT_MATH}>S₂</text>

        <text x="150" y="116" textAnchor="middle" fill={AMBER} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">W = (T_H−T_C)ΔS</text>
        <text x="150" y="190" textAnchor="middle" fill={BLUE} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">Q_C = T_C ΔS</text>

        <text x="140" y="259" textAnchor="middle" fill={GREEN} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">
          η = W / Q_H = (T_H − T_C)ΔS / (T_H ΔS) = 1 − T_C/T_H
        </text>
      </g>
    </svg>
  );
}

/**
 * 20. Clausius-Clapeyron Phase Boundary P-T Geometry
 */
export function ClausiusClapeyronPhase() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 300" className="w-full h-auto block" role="img" aria-label="แผนภาพวัฏภาค P-T และการพิสูจน์สมการคลอเซียส-คลาเปย์รองจากพลังงานอิสระกิบส์">
      <ArrowDefs uid={uid} />
      {/* Axes */}
      <line x1="65" y1="265" x2="65" y2="30" stroke={INK} strokeWidth="2" markerEnd={`url(#${uid}-arr-ink)`} />
      <line x1="55" y1="255" x2="385" y2="255" stroke={INK} strokeWidth="2" markerEnd={`url(#${uid}-arr-ink)`} />
      <text x="46" y="38" fill={INK} fontSize="14" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">P</text>
      <text x="390" y="260" fill={INK} fontSize="14" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">T</text>

      {/* Solid / Liquid / Gas Phase Regions */}
      <path d="M 85 245 Q 130 225, 162 185" fill="none" stroke={PURPLE} strokeWidth="2.4" />
      <path d="M 162 185 Q 152 115, 145 48" fill="none" stroke={BLUE} strokeWidth="2.2" strokeDasharray="5,3" />
      <path d="M 162 185 Q 180 115, 195 48" fill="none" stroke={GREEN} strokeWidth="2.4" />
      {/* Vaporization curve (main focus) */}
      <path d="M 162 185 Q 255 155, 345 62" fill="none" stroke={RED} strokeWidth="3" />

      {/* Triple & Critical points */}
      <circle cx="162" cy="185" r="4.5" fill={INK} />
      <circle cx="345" cy="62" r="4.5" fill={RED} />
      <text x="168" y="198" fill={MUTED} fontSize="10.5" fontFamily={FONT_TH}>จุดสามสถานะ</text>
      <text x="336" y="52" fill={RED} fontSize="10.5" fontFamily={FONT_TH}>จุดวิกฤต</text>

      {/* Two neighboring points A(T,P) and B(T+dT, P+dP) on boundary */}
      <circle cx="240" cy="144" r="4" fill={AMBER} />
      <circle cx="288" cy="110" r="4" fill={AMBER} />
      <line x1="240" y1="144" x2="288" y2="144" stroke={AMBER} strokeWidth="1.8" />
      <line x1="288" y1="144" x2="288" y2="110" stroke={AMBER} strokeWidth="1.8" />
      <text x="264" y="159" textAnchor="middle" fill={AMBER} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">dT</text>
      <text x="304" y="130" fill={AMBER} fontSize="12" fontFamily={FONT_MATH} fontWeight="bold">dP</text>

      {/* Region names */}
      <text x="98" y="132" fill={INK} fontSize="13" fontFamily={FONT_TH} fontWeight="bold">ของแข็ง</text>
      <text x="218" y="92" fill={BLUE} fontSize="13" fontFamily={FONT_TH} fontWeight="bold">ของเหลว (1)</text>
      <text x="290" y="218" fill={RED} fontSize="13" fontFamily={FONT_TH} fontWeight="bold">แก๊ส/ไอ (2)</text>
      <text x="108" y="64" fill={BLUE} fontSize="10.5" fontFamily={FONT_TH}>น้ำ (ΔV&lt;0)</text>

      {/* Right panel: Proof summary */}
      <rect x="412" y="28" width="176" height="236" rx="8" fill="var(--surface-card)" fillOpacity="0.88" stroke={INK} strokeOpacity="0.2" />
      <text x="500" y="50" textAnchor="middle" fill={INK} fontSize="12.5" fontFamily={FONT_TH} fontWeight="bold">สมดุลกิบส์บนเส้นแบ่ง</text>
      <line x1="424" y1="60" x2="576" y2="60" stroke={INK} strokeOpacity="0.18" />
      <text x="500" y="84" textAnchor="middle" fill={BLUE} fontSize="12" fontFamily={FONT_MATH}>g₁(T,P) = g₂(T,P)</text>
      <text x="500" y="106" textAnchor="middle" fill={INK} fontSize="12" fontFamily={FONT_MATH}>dg₁ = dg₂</text>
      <text x="500" y="128" textAnchor="middle" fill={INK} fontSize="11.5" fontFamily={FONT_MATH}>−s₁dT + v₁dP = −s₂dT + v₂dP</text>
      <rect x="424" y="144" width="152" height="44" rx="5" fill={RED} fillOpacity="0.14" stroke={RED} strokeWidth="1.5" />
      <text x="500" y="164" textAnchor="middle" fill={RED} fontSize="13.5" fontFamily={FONT_MATH} fontWeight="bold">dP/dT = Δs / Δv</text>
      <text x="500" y="182" textAnchor="middle" fill={RED} fontSize="13.5" fontFamily={FONT_MATH} fontWeight="bold">= L / (T Δv)</text>
      <text x="500" y="214" textAnchor="middle" fill={MUTED} fontSize="11" fontFamily={FONT_TH}>ความชันเส้นน้ำแข็งติดลบ</text>
      <text x="500" y="232" textAnchor="middle" fill={MUTED} fontSize="11" fontFamily={FONT_TH}>เพราะ v_น้ำ &lt; v_น้ำแข็ง</text>
      <text x="500" y="250" textAnchor="middle" fill={GREEN} fontSize="11" fontFamily={FONT_MATH}>P_sat ∝ exp(−L / RT)</text>
    </svg>
  );
}

/**
 * 21. Maxwell-Boltzmann Speed Distribution & Effusion Flux Geometry
 */
export function MaxwellBoltzmannBlackbody() {
  const uid = useId();
  return (
    <svg viewBox="0 0 600 300" className="w-full h-auto block" role="img" aria-label="กราฟการแจกแจงอัตราเร็วแมกซ์เวลล์-โบลต์ซมันน์ที่สองอุณหภูมิและอัตราเร็วลักษณะเฉพาะทั้งสาม">
      <ArrowDefs uid={uid} />
      {/* Axes */}
      <line x1="65" y1="262" x2="65" y2="28" stroke={INK} strokeWidth="2" markerEnd={`url(#${uid}-arr-ink)`} />
      <line x1="55" y1="252" x2="560" y2="252" stroke={INK} strokeWidth="2" markerEnd={`url(#${uid}-arr-ink)`} />
      <text x="36" y="38" fill={INK} fontSize="13.5" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">f(v)</text>
      <text x="562" y="258" fill={INK} fontSize="14" fontStyle="italic" fontFamily={FONT_MATH} fontWeight="bold">v</text>

      {/* Low temperature T1 curve (taller, narrower) */}
      <path d="M 65 252 C 115 248, 155 64, 210 64 C 265 64, 305 224, 425 249 L 535 251" fill={BLUE} fillOpacity="0.14" stroke={BLUE} strokeWidth="2.8" />

      {/* High temperature T2 > T1 curve (flatter, shifted right, equal total area = 1) */}
      <path d="M 65 252 C 145 248, 225 128, 305 128 C 385 128, 445 224, 545 246" fill={RED} fillOpacity="0.12" stroke={RED} strokeWidth="2.6" strokeDasharray="6,3" />

      {/* Characteristic speed vertical markers on T1 curve */}
      <line x1="210" y1="64" x2="210" y2="252" stroke={BLUE} strokeWidth="1.6" strokeDasharray="4,3" />
      <line x1="234" y1="88" x2="234" y2="252" stroke={GREEN} strokeWidth="1.6" strokeDasharray="4,3" />
      <line x1="258" y1="126" x2="258" y2="252" stroke={PURPLE} strokeWidth="1.6" strokeDasharray="4,3" />

      <text x="206" y="270" textAnchor="middle" fill={BLUE} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">v_mp</text>
      <text x="235" y="270" textAnchor="middle" fill={GREEN} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">v̄</text>
      <text x="266" y="270" textAnchor="middle" fill={PURPLE} fontSize="11.5" fontFamily={FONT_MATH} fontWeight="bold">v_rms</text>

      <text x="235" y="54" fill={BLUE} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">T₁ (เย็นกว่า)</text>
      <text x="345" y="118" fill={RED} fontSize="12.5" fontFamily={FONT_MATH} fontWeight="bold">T₂ &gt; T₁ (ร้อนกว่า → หางยาวขึ้น)</text>

      {/* Formula card top right */}
      <rect x="378" y="24" width="206" height="122" rx="7" fill="var(--surface-card)" fillOpacity="0.9" stroke={INK} strokeOpacity="0.18" />
      <text x="481" y="45" textAnchor="middle" fill={INK} fontSize="12" fontFamily={FONT_TH} fontWeight="bold">อัตราเร็วสำคัญ 3 ค่า</text>
      <text x="392" y="68" fill={BLUE} fontSize="11.5" fontFamily={FONT_MATH}>v_mp = √(2k_B T / m)  (ยอดกราฟ)</text>
      <text x="392" y="88" fill={GREEN} fontSize="11.5" fontFamily={FONT_MATH}>v̄   = √(8k_B T / πm) (ค่าเฉลี่ย)</text>
      <text x="392" y="108" fill={PURPLE} fontSize="11.5" fontFamily={FONT_MATH}>v_rms = √(3k_B T / m) (พลังงาน)</text>
      <text x="481" y="132" textAnchor="middle" fill={AMBER} fontSize="11" fontFamily={FONT_TH} fontWeight="bold">พื้นที่ใต้กราฟ ∫f(v)dv = 1 เสมอ</text>

      <text x="300" y="292" textAnchor="middle" fill={MUTED} fontSize="11" fontFamily={FONT_TH}>
        ฟลักซ์รั่วไหลผ่านรูเข็ม (Effusion) ถ่วงน้ำหนักด้วย v ทำให้โมเลกุลที่หลุดออกมีพลังงานเฉลี่ย 2k_BT &gt; (3/2)k_BT
      </text>
    </svg>
  );
}

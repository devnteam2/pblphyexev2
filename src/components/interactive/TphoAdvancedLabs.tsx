// src/components/interactive/TphoAdvancedLabs.tsx
'use client';

import React, { useMemo, useState } from 'react';
import { Sliders } from 'lucide-react';

export type TphoLabKind =
  | 'tpho-lagrangian-lab'
  | 'tpho-image-charge-lab'
  | 'tpho-polytropic-pv-lab'
  | 'tpho-diffraction-lab'
  | 'tpho-relativity-lab'
  | 'tpho-linear-regression-lab';

interface TphoAdvancedLabsProps {
  labId: TphoLabKind;
}

export const TphoAdvancedLabs: React.FC<TphoAdvancedLabsProps> = ({ labId }) => {
  // 1. Rotating Hoop Lagrangian Bifurcation
  const [omegaRatio, setOmegaRatio] = useState<number>(1.45); // omega / omega_c

  // 2. Method of Images
  const [imgHeight, setImgHeight] = useState<number>(1.5); // d (m)
  const [imgCharge, setImgCharge] = useState<number>(2.0); // q (uC)

  // 3. Polytropic Process
  const [polyN, setPolyN] = useState<number>(1.3);
  const [gasGamma, setGasGamma] = useState<number>(5 / 3);

  // 4. Diffraction Grating & Missing Orders
  const [slitN, setSlitN] = useState<number>(4);
  const [daRatio, setDaRatio] = useState<number>(3); // d / a

  // 5. Minkowski Spacetime & Relativity
  const [beta, setBeta] = useState<number>(0.6);

  // 6. TPhO Experimental Dry-Lab Linearizer
  const [labPreset, setLabPreset] = useState<'pendulum' | 'rc-decay'>('pendulum');
  const [noiseLevel, setNoiseLevel] = useState<number>(2.0); // %

  const regressionData = useMemo(() => {
    const deterministicNoise = [-0.8, 1.1, -0.5, 0.9, -1.2, 0.6, -0.4, 0.7];
    const pts: { x: number; y: number; err: number }[] = [];

    if (labPreset === 'pendulum') {
      const xs = [0.04, 0.09, 0.16, 0.25, 0.36, 0.49, 0.64, 0.81];
      xs.forEach((x, idx) => {
        const yTrue = 4.0284 * x + 0.3357;
        const err = Math.max(0.02, yTrue * (noiseLevel / 100));
        const y = yTrue + deterministicNoise[idx] * err * 0.75;
        pts.push({ x, y, err });
      });
    } else {
      const xs = [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0];
      xs.forEach((x, idx) => {
        const yTrue = 2.3026 - 0.25 * x;
        const err = Math.max(0.015, (noiseLevel / 100) * 1.4);
        const y = yTrue + deterministicNoise[idx] * err * 0.75;
        pts.push({ x, y, err });
      });
    }

    const n = pts.length;
    const meanX = pts.reduce((a, p) => a + p.x, 0) / n;
    const meanY = pts.reduce((a, p) => a + p.y, 0) / n;
    const sxx = pts.reduce((a, p) => a + (p.x - meanX) ** 2, 0);
    const sxy = pts.reduce((a, p) => a + (p.x - meanX) * (p.y - meanY), 0);
    const syy = pts.reduce((a, p) => a + (p.y - meanY) ** 2, 0);

    const m = sxy / sxx;
    const c = meanY - m * meanX;
    const rss = pts.reduce((a, p) => a + (p.y - (m * p.x + c)) ** 2, 0);
    const sy2 = rss / Math.max(1, n - 2);
    const sM = Math.sqrt(sy2 / sxx);
    const sC = Math.sqrt(sy2 * (1 / n + (meanX * meanX) / sxx));
    const rSq = 1 - rss / Math.max(1e-9, syy);

    let summary = '';
    if (labPreset === 'pendulum') {
      const gEst = (4 * Math.PI * Math.PI) / m;
      const gErr = gEst * (sM / Math.abs(m));
      summary = `g = ${gEst.toFixed(2)} ± ${gErr.toFixed(2)} m/s²`;
    } else {
      const tauEst = -1 / m;
      const tauErr = tauEst * (sM / Math.abs(m));
      summary = `τ = RC = ${tauEst.toFixed(2)} ± ${tauErr.toFixed(2)} s`;
    }

    return {
      points: pts,
      slope: m,
      intercept: c,
      sigmaM: sM,
      sigmaC: sC,
      r2: rSq,
      xLabel: labPreset === 'pendulum' ? 'X = d² (m²)' : 'X = t (s)',
      yLabel: labPreset === 'pendulum' ? 'Y = T²d' : 'Y = ln(V)',
      derivedSummary: summary,
    };
  }, [labPreset, noiseLevel]);

  // =========================================================================
  // LAB 1: LAGRANGIAN BEAD ON ROTATING HOOP (MORIN CH. 6)
  // =========================================================================
  if (labId === 'tpho-lagrangian-lab') {
    const w = omegaRatio; // dimensionless omega / sqrt(g/R)
    const bifurcated = w > 1.001;
    const theta0Rad = bifurcated ? Math.acos(1 / (w * w)) : 0;
    const theta0Deg = (theta0Rad * 180) / Math.PI;
    const smallOscFreq = bifurcated
      ? Math.sqrt(Math.max(0, w * w - 1 / (w * w)))
      : Math.sqrt(Math.max(0, 1 - w * w));

    // V_eff(theta) / (mgR) = -cos(theta) - 0.5 * w^2 * sin^2(theta)
    const evalV = (th: number) => -Math.cos(th) - 0.5 * w * w * Math.sin(th) ** 2;

    const toPx = (th: number) => 195 + (th / (Math.PI * 0.72)) * 135; // theta in [-0.72pi, 0.72pi]
    const vMin = bifurcated ? evalV(theta0Rad) : evalV(0);
    const vMax = Math.max(0.4, evalV(Math.PI * 0.72));
    const toPy = (v: number) => 152 - ((v - (vMin - 0.25)) / (vMax - vMin + 0.55)) * 124;

    const potPath = Array.from({ length: 81 }, (_, i) => {
      const th = -0.72 * Math.PI + (i / 80) * (1.44 * Math.PI);
      return `${i === 0 ? 'M' : 'L'} ${toPx(th).toFixed(1)} ${toPy(evalV(th)).toFixed(1)}`;
    }).join(' ');

    // Hoop diagram on left (cx=62, cy=88, r=42)
    const hcx = 62;
    const hcy = 88;
    const hr = 42;
    const bx = hcx + hr * Math.sin(theta0Rad);
    const by = hcy + hr * Math.cos(theta0Rad);

    return (
      <div className="space-y-3 font-serif">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--ink-primary)]">
            <Sliders className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>ลูกปัดบนห่วงหมุน (Morin Ch. 6): ศักย์ประสิทธิผล V_eff(θ) และจุดแยกกิ่ง</span>
          </div>
          <div className="flex items-center gap-1 text-[11px] font-mono">
            {[
              { label: '0.6ωc', val: 0.6 },
              { label: '1.0ωc', val: 1.0 },
              { label: '√2 ωc', val: 1.41 },
              { label: '2.0ωc', val: 2.0 },
            ].map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setOmegaRatio(p.val)}
                className={`px-2 py-0.5 rounded border transition-colors ${
                  Math.abs(omegaRatio - p.val) < 0.04
                    ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 border-stone-900 dark:border-stone-100 font-bold'
                    : 'bg-[var(--surface-card)] text-[var(--ink-secondary)] border-[var(--hairline-border)]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <svg viewBox="0 0 360 175" className="w-full h-auto rounded border border-[var(--hairline-border)] bg-[var(--surface-card)]">
          {/* Left: Rotating Hoop */}
          <line x1={hcx} y1="24" x2={hcx} y2="152" stroke="var(--ink-tertiary)" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx={hcx} cy={hcy} r={hr} fill="none" stroke="var(--ink-primary)" strokeWidth="2.2" />
          {/* Rotation arrow at top */}
          <ellipse cx={hcx} cy="32" rx="18" ry="5" fill="none" stroke="#d97706" strokeWidth="1.4" />
          <text x={hcx} y="20" fontSize="9" fill="#d97706" textAnchor="middle" fontFamily="monospace">ω = {w.toFixed(2)}ωc</text>
          {/* Equilibrium bead(s) */}
          {bifurcated && (
            <circle cx={hcx - hr * Math.sin(theta0Rad)} cy={by} r="5.5" fill="#10b981" opacity="0.45" />
          )}
          <line x1={hcx} y1={hcy} x2={bx} y2={by} stroke="#0284c7" strokeWidth="1.4" strokeDasharray="2 2" />
          <circle cx={bx} cy={by} r="6" fill="#0284c7" stroke="white" strokeWidth="1.5" />
          <text x={hcx} y="164" fontSize="9" fill="var(--ink-secondary)" textAnchor="middle" fontFamily="monospace">
            θ₀ = ±{theta0Deg.toFixed(1)}°
          </text>

          {/* Divider */}
          <line x1="122" y1="14" x2="122" y2="162" stroke="var(--hairline-border)" strokeWidth="1" />

          {/* Right: Effective Potential V_eff(theta) */}
          <line x1="134" y1="154" x2="346" y2="154" stroke="var(--ink-tertiary)" strokeWidth="1" />
          <line x1={toPx(0)} y1="18" x2={toPx(0)} y2="154" stroke="var(--ink-tertiary)" strokeWidth="1" strokeDasharray="3 3" />
          <path d={potPath} fill="none" stroke="#d97706" strokeWidth="2.3" />

          {/* Stability dots on V_eff */}
          <circle
            cx={toPx(0)}
            cy={toPy(evalV(0))}
            r="4.5"
            fill={bifurcated ? '#ef4444' : '#10b981'}
            stroke="white"
            strokeWidth="1.2"
          />
          {bifurcated && (
            <>
              <circle cx={toPx(theta0Rad)} cy={toPy(evalV(theta0Rad))} r="5" fill="#0284c7" stroke="white" strokeWidth="1.2" />
              <circle cx={toPx(-theta0Rad)} cy={toPy(evalV(-theta0Rad))} r="5" fill="#0284c7" stroke="white" strokeWidth="1.2" />
            </>
          )}
          <text x="240" y="18" fontSize="9" fill="var(--ink-secondary)" textAnchor="middle" fontFamily="monospace">
            V_eff(θ) / mgR {bifurcated ? '(2 หลุมเสถียร!)' : '(1 หลุมที่ θ=0)'}
          </text>
          <text x={toPx(0)} y="166" fontSize="8.5" fill="var(--ink-tertiary)" textAnchor="middle" fontFamily="monospace">0</text>
          <text x={toPx(Math.PI / 2)} y="166" fontSize="8.5" fill="var(--ink-tertiary)" textAnchor="middle" fontFamily="monospace">+90°</text>
          <text x={toPx(-Math.PI / 2)} y="166" fontSize="8.5" fill="var(--ink-tertiary)" textAnchor="middle" fontFamily="monospace">-90°</text>
        </svg>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-[var(--ink-secondary)]">
            <span>ปรับความเร็วหมุน ω/ωc = <strong className="text-[var(--ink-primary)]">{w.toFixed(2)}</strong></span>
            <span className="text-[11px]">{bifurcated ? 'เกินจุดวิกฤต ωc → แตกกิ่งสมดุล!' : 'ต่ำกว่า ωc → สมดุลที่จุดต่ำสุด'}</span>
          </div>
          <input
            type="range"
            min={0.2}
            max={2.4}
            step={0.02}
            value={omegaRatio}
            onChange={(e) => setOmegaRatio(parseFloat(e.target.value))}
            className="bridge-slider w-full cursor-pointer"
          />
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="p-2 rounded border border-[var(--hairline-border)] bg-[var(--surface-card)]">
              <span className="block text-[10px] text-[var(--ink-tertiary)] font-mono">มุมสมดุลเสถียร θ₀</span>
              <span className="font-mono font-bold text-sky-700 dark:text-sky-400">±{theta0Deg.toFixed(1)}°</span>
            </div>
            <div className="p-2 rounded border border-[var(--hairline-border)] bg-[var(--surface-card)]">
              <span className="block text-[10px] text-[var(--ink-tertiary)] font-mono">ความถี่สั่นเล็ก Ω/ωc</span>
              <span className="font-mono font-bold text-amber-700 dark:text-amber-400">{smallOscFreq.toFixed(2)}</span>
            </div>
            <div className="p-2 rounded border border-[var(--hairline-border)] bg-[var(--surface-card)]">
              <span className="block text-[10px] text-[var(--ink-tertiary)] font-mono">สถานะที่ θ = 0</span>
              <span className={`font-mono font-bold ${bifurcated ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-700 dark:text-emerald-400'}`}>
                {bifurcated ? 'ไม่เสถียร!' : 'เสถียร'}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // LAB 2: METHOD OF IMAGES & INDUCED SURFACE CHARGE (GRIFFITHS CH. 3.2)
  // =========================================================================
  if (labId === 'tpho-image-charge-lab') {
    const k = 8.98755; // for uC -> mN when divided by m^2: k_e * (1e-6)^2 = 8.98755e-3 N
    const forceMN = (k * imgCharge * imgCharge) / (4 * imgHeight * imgHeight); // mN
    const energyMJ = -(k * imgCharge * imgCharge) / (4 * imgHeight); // mJ (half of dipole!)
    const sigmaMax = -(imgCharge) / (2 * Math.PI * imgHeight * imgHeight); // uC/m^2

    // Left panel: real charge +q at (85, 86 - d*24), grounded plane at y=86, image -q at (85, 86 + d*24)
    const planeY = 88;
    const scalePx = 22;
    const realY = planeY - imgHeight * scalePx;
    const imgY = planeY + imgHeight * scalePx;

    // Right panel: |sigma(rho)| curve over rho in [-4, 4] m
    const evalSig = (rho: number) => (imgCharge * imgHeight) / (2 * Math.PI * Math.pow(rho * rho + imgHeight * imgHeight, 1.5));
    const peakSig = evalSig(0);
    const sToPx = (rho: number) => 245 + (rho / 4.2) * 95;
    const sToPy = (s: number) => 152 - (s / Math.max(peakSig, 0.35)) * 116;

    const sigPath = Array.from({ length: 65 }, (_, i) => {
      const rho = -4.0 + (i / 64) * 8.0;
      return `${i === 0 ? 'M' : 'L'} ${sToPx(rho).toFixed(1)} ${sToPy(evalSig(rho)).toFixed(1)}`;
    }).join(' ');

    return (
      <div className="space-y-3 font-serif">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--ink-primary)]">
            <Sliders className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>วิธีประจุภาพ (Griffiths 3.2): สนามไฟฟ้า &amp; ความหนาแน่นประจุเหนี่ยวนำ σ(ρ)</span>
          </div>
          <span className="font-mono text-[11px] text-[var(--ink-tertiary)]">V(z=0) = 0 (ต่อลงดิน)</span>
        </div>

        <svg viewBox="0 0 360 175" className="w-full h-auto rounded border border-[var(--hairline-border)] bg-[var(--surface-card)]">
          {/* Left: Real + Image Charge */}
          <rect x="10" y={planeY} width="128" height="78" fill="rgba(100,116,139,0.12)" />
          <line x1="10" y1={planeY} x2="138" y2={planeY} stroke="var(--ink-primary)" strokeWidth="2.5" />
          <text x="14" y={planeY - 5} fontSize="8.5" fill="var(--ink-secondary)" fontFamily="monospace">z=0 (V=0)</text>

          {/* Field lines meeting plane perpendicularly */}
          {[-38, -20, 0, 20, 38].map((dx) => (
            <path
              key={dx}
              d={`M 74 ${realY} Q ${74 + dx * 0.9} ${(realY + planeY) / 2 + 6} ${74 + dx} ${planeY}`}
              fill="none"
              stroke="#0284c7"
              strokeWidth="1.2"
              opacity="0.75"
            />
          ))}
          {/* Real Charge +q */}
          <circle cx="74" cy={realY} r="7" fill="#ef4444" stroke="white" strokeWidth="1.5" />
          <text x="74" y={realY + 3} fontSize="9" fill="white" textAnchor="middle" fontWeight="bold">+</text>
          <text x="86" y={realY + 3} fontSize="8.5" fill="#ef4444" fontFamily="monospace">+q (z=+d)</text>

          {/* Virtual Image Charge -q */}
          <circle cx="74" cy={imgY} r="7" fill="#0284c7" opacity="0.55" stroke="#0284c7" strokeDasharray="2 2" strokeWidth="1.5" />
          <text x="74" y={imgY + 3} fontSize="10" fill="white" textAnchor="middle" fontWeight="bold">−</text>
          <text x="86" y={imgY + 3} fontSize="8.5" fill="#0284c7" fontFamily="monospace">−q (ภาพ)</text>

          {/* Divider */}
          <line x1="146" y1="12" x2="146" y2="165" stroke="var(--hairline-border)" strokeWidth="1" />

          {/* Right: Induced surface charge density |sigma(rho)| */}
          <line x1="154" y1="152" x2="345" y2="152" stroke="var(--ink-tertiary)" strokeWidth="1" />
          <line x1="245" y1="26" x2="245" y2="152" stroke="var(--ink-tertiary)" strokeWidth="1" strokeDasharray="3 3" />
          <path d={`${sigPath} L ${sToPx(4).toFixed(1)} 152 L ${sToPx(-4).toFixed(1)} 152 Z`} fill="rgba(2,132,199,0.16)" />
          <path d={sigPath} fill="none" stroke="#0284c7" strokeWidth="2.2" />
          <text x="245" y="18" fontSize="9" fill="var(--ink-secondary)" textAnchor="middle" fontFamily="monospace">
            |σ(ρ)| = qd / [2π(ρ²+d²)^(3/2)]
          </text>
          <text x="245" y="166" fontSize="8.5" fill="var(--ink-tertiary)" textAnchor="middle" fontFamily="monospace">ρ = 0 (ใต้ประจุ)</text>
        </svg>

        <div className="space-y-2 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1">
              <span className="font-mono text-[11px] text-[var(--ink-secondary)] block">
                ระยะสูงจากตัวนำ d = <strong className="text-[var(--ink-primary)]">{imgHeight.toFixed(2)} m</strong>
              </span>
              <input
                type="range"
                min={0.7}
                max={2.8}
                step={0.05}
                value={imgHeight}
                onChange={(e) => setImgHeight(parseFloat(e.target.value))}
                className="bridge-slider w-full cursor-pointer"
              />
            </label>
            <label className="space-y-1">
              <span className="font-mono text-[11px] text-[var(--ink-secondary)] block">
                ขนาดประจุ q = <strong className="text-[var(--ink-primary)]">{imgCharge.toFixed(1)} μC</strong>
              </span>
              <input
                type="range"
                min={0.5}
                max={5.0}
                step={0.1}
                value={imgCharge}
                onChange={(e) => setImgCharge(parseFloat(e.target.value))}
                className="bridge-slider w-full cursor-pointer"
              />
            </label>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2 rounded border border-[var(--hairline-border)] bg-[var(--surface-card)]">
              <span className="block text-[10px] text-[var(--ink-tertiary)] font-mono">แรงดูด F = q²/16πε₀d²</span>
              <span className="font-mono font-bold text-rose-600 dark:text-rose-400">{forceMN.toFixed(2)} mN</span>
            </div>
            <div className="p-2 rounded border border-[var(--hairline-border)] bg-[var(--surface-card)]">
              <span className="block text-[10px] text-[var(--ink-tertiary)] font-mono">พลังงานระบบ W (ครึ่งเดียว!)</span>
              <span className="font-mono font-bold text-sky-700 dark:text-sky-400">{energyMJ.toFixed(2)} mJ</span>
            </div>
            <div className="p-2 rounded border border-[var(--hairline-border)] bg-[var(--surface-card)]">
              <span className="block text-[10px] text-[var(--ink-tertiary)] font-mono">σ(0) ที่จุดใต้ประจุ</span>
              <span className="font-mono font-bold text-amber-700 dark:text-amber-400">{sigmaMax.toFixed(2)} μC/m²</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // LAB 3: POLYTROPIC PROCESS PV^n = CONST & NEGATIVE HEAT CAPACITY (BLUNDELL)
  // =========================================================================
  if (labId === 'tpho-polytropic-pv-lab') {
    const cvOverR = 1 / (gasGamma - 1);
    const isIsoThermal = Math.abs(polyN - 1) < 0.03;
    const cOverR = isIsoThermal ? Infinity : cvOverR + 1 / (1 - polyN);
    const isNegC = !isIsoThermal && cOverR < 0;

    // Expand from V1 = 1 to V2 = 2, P1 = 3.0
    const P1 = 3.0;
    const V1 = 1.0;
    const V2 = 2.0;
    const evalP = (v: number, n: number) => P1 * Math.pow(V1 / v, n);
    const P2 = evalP(V2, polyN);
    const work = isIsoThermal ? P1 * V1 * Math.log(V2 / V1) : (P1 * V1 - P2 * V2) / (polyN - 1);
    const deltaU = cvOverR * (P2 * V2 - P1 * V1);
    const heatQ = deltaU + work;

    const toPx = (v: number) => 42 + ((v - 0.8) / 1.6) * 290;
    const toPy = (p: number) => 156 - (Math.min(p, 3.4) / 3.4) * 134;

    const makeCurve = (n: number) =>
      Array.from({ length: 45 }, (_, i) => {
        const v = V1 + (i / 44) * (V2 - V1);
        return `${i === 0 ? 'M' : 'L'} ${toPx(v).toFixed(1)} ${toPy(evalP(v, n)).toFixed(1)}`;
      }).join(' ');

    const polyPath = makeCurve(polyN);
    const isoPath = makeCurve(1.0);
    const adiabPath = makeCurve(gasGamma);

    return (
      <div className="space-y-3 font-serif">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--ink-primary)]">
            <Sliders className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>กระบวนการโพลีโทรปิก PVⁿ = const &amp; โซนความจุความร้อนติดลบ (Blundell / สอวน.)</span>
          </div>
          <div className="flex flex-wrap items-center gap-1 text-[11px] font-mono">
            {[
              { label: 'n=0 (Pคงที่)', val: 0 },
              { label: 'n=1 (Tคงที่)', val: 1.0 },
              { label: 'n=1.3 (C<0!)', val: 1.3 },
              { label: 'n=γ (Q=0)', val: Number(gasGamma.toFixed(2)) },
              { label: 'n=2.4', val: 2.4 },
            ].map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => setPolyN(p.val)}
                className={`px-2 py-0.5 rounded border transition-colors ${
                  Math.abs(polyN - p.val) < 0.04
                    ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 border-stone-900 dark:border-stone-100 font-bold'
                    : 'bg-[var(--surface-card)] text-[var(--ink-secondary)] border-[var(--hairline-border)]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <svg viewBox="0 0 360 175" className="w-full h-auto rounded border border-[var(--hairline-border)] bg-[var(--surface-card)]">
          <line x1="42" y1="156" x2="342" y2="156" stroke="var(--ink-tertiary)" strokeWidth="1" />
          <line x1="42" y1="156" x2="42" y2="16" stroke="var(--ink-tertiary)" strokeWidth="1" />
          <text x="342" y="170" fontSize="9" fill="var(--ink-secondary)" textAnchor="end" fontFamily="monospace">V / V₀</text>
          <text x="36" y="22" fontSize="9" fill="var(--ink-secondary)" textAnchor="end" fontFamily="monospace">P / P₀</text>

          {/* Shaded work area */}
          <path d={`${polyPath} L ${toPx(V2).toFixed(1)} 156 L ${toPx(V1).toFixed(1)} 156 Z`} fill={isNegC ? 'rgba(244,63,94,0.14)' : 'rgba(2,132,199,0.14)'} />

          {/* Reference Isotherm (n=1) & Adiabat (n=gamma) */}
          <path d={isoPath} fill="none" stroke="#10b981" strokeWidth="1.4" strokeDasharray="4 3" />
          <path d={adiabPath} fill="none" stroke="#f97316" strokeWidth="1.4" strokeDasharray="4 3" />

          {/* Active Polytropic curve */}
          <path d={polyPath} fill="none" stroke={isNegC ? '#e11d48' : '#0284c7'} strokeWidth="2.6" />
          <circle cx={toPx(V1)} cy={toPy(P1)} r="4" fill="var(--ink-primary)" />
          <circle cx={toPx(V2)} cy={toPy(P2)} r="4.5" fill={isNegC ? '#e11d48' : '#0284c7'} stroke="white" strokeWidth="1.3" />

          {/* Legend */}
          <rect x="200" y="14" width="146" height="48" rx="4" fill="var(--surface-muted)" stroke="var(--hairline-border)" strokeWidth="0.8" />
          <line x1="208" y1="26" x2="224" y2="26" stroke="#10b981" strokeWidth="1.6" strokeDasharray="4 2" />
          <text x="230" y="29" fontSize="8.5" fill="var(--ink-primary)" fontFamily="monospace">Isotherm (n=1)</text>
          <line x1="208" y1="40" x2="224" y2="40" stroke="#f97316" strokeWidth="1.6" strokeDasharray="4 2" />
          <text x="230" y="43" fontSize="8.5" fill="var(--ink-primary)" fontFamily="monospace">Adiabat (n=γ={gasGamma.toFixed(2)})</text>
          <line x1="208" y1="54" x2="224" y2="54" stroke={isNegC ? '#e11d48' : '#0284c7'} strokeWidth="2.4" />
          <text x="230" y="57" fontSize="8.5" fill="var(--ink-primary)" fontFamily="monospace">Polytropic (n={polyN.toFixed(2)})</text>
        </svg>

        <div className="space-y-2 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[var(--ink-secondary)]">
            <span>เลขชี้กำลัง n = <strong className="text-[var(--ink-primary)]">{polyN.toFixed(2)}</strong></span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setGasGamma(5 / 3)}
                className={`px-2 py-0.5 rounded border text-[10px] ${Math.abs(gasGamma - 5 / 3) < 0.05 ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold' : 'border-[var(--hairline-border)]'}`}
              >
                อะตอมเดี่ยว γ=5/3
              </button>
              <button
                type="button"
                onClick={() => setGasGamma(7 / 5)}
                className={`px-2 py-0.5 rounded border text-[10px] ${Math.abs(gasGamma - 7 / 5) < 0.05 ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold' : 'border-[var(--hairline-border)]'}`}
              >
                2 อะตอม γ=7/5
              </button>
            </div>
          </div>
          <input
            type="range"
            min={0}
            max={2.6}
            step={0.02}
            value={polyN}
            onChange={(e) => setPolyN(parseFloat(e.target.value))}
            className="bridge-slider w-full cursor-pointer"
          />
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2 rounded border border-[var(--hairline-border)] bg-[var(--surface-card)]">
              <span className="block text-[10px] text-[var(--ink-tertiary)] font-mono">ความจุความร้อน C_n / R</span>
              <span className={`font-mono font-bold ${isNegC ? 'text-rose-600 dark:text-rose-400' : 'text-sky-700 dark:text-sky-400'}`}>
                {isIsoThermal ? '±∞' : cOverR.toFixed(2)} {isNegC ? '(ติดลบ!)' : ''}
              </span>
            </div>
            <div className="p-2 rounded border border-[var(--hairline-border)] bg-[var(--surface-card)]">
              <span className="block text-[10px] text-[var(--ink-tertiary)] font-mono">ความร้อน Q (V₀→2V₀)</span>
              <span className={`font-mono font-bold ${heatQ >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}`}>
                {heatQ >= 0 ? '+' : ''}{heatQ.toFixed(2)} P₀V₀
              </span>
            </div>
            <div className="p-2 rounded border border-[var(--hairline-border)] bg-[var(--surface-card)]">
              <span className="block text-[10px] text-[var(--ink-tertiary)] font-mono">ΔU (อุณหภูมิ)</span>
              <span className="font-mono font-bold text-[var(--ink-primary)]">
                {deltaU >= 0 ? '+' : ''}{deltaU.toFixed(2)} P₀V₀
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // LAB 4: DIFFRACTION GRATING & MISSING ORDERS
  // =========================================================================
  if (labId === 'tpho-diffraction-lab') {
    // Plot over u = d*sin(theta)/lambda in [-4.5, 4.5]
    // alpha = pi * u, beta = pi * u / (d/a)
    const evalEnv = (u: number) => {
      const b = (Math.PI * u) / daRatio;
      return Math.abs(b) < 1e-4 ? 1 : Math.pow(Math.sin(b) / b, 2);
    };
    const evalInt = (u: number) => {
      const a = Math.PI * u;
      const sinA = Math.sin(a);
      const interf = Math.abs(sinA) < 1e-4 ? 1 : Math.pow(Math.sin(slitN * a) / (slitN * sinA), 2);
      return evalEnv(u) * interf;
    };

    const uMin = -4.5;
    const uMax = 4.5;
    const toPx = (u: number) => 24 + ((u - uMin) / (uMax - uMin)) * 312;
    const toPy = (val: number) => 152 - val * 124;

    const intPath = Array.from({ length: 241 }, (_, i) => {
      const u = uMin + (i / 240) * (uMax - uMin);
      return `${i === 0 ? 'M' : 'L'} ${toPx(u).toFixed(1)} ${toPy(evalInt(u)).toFixed(1)}`;
    }).join(' ');

    const envPath = Array.from({ length: 121 }, (_, i) => {
      const u = uMin + (i / 120) * (uMax - uMin);
      return `${i === 0 ? 'M' : 'L'} ${toPx(u).toFixed(1)} ${toPy(evalEnv(u)).toFixed(1)}`;
    }).join(' ');

    const missingOrders = [-4, -3, -2, -1, 1, 2, 3, 4].filter((m) => m % daRatio === 0);

    return (
      <div className="space-y-3 font-serif">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--ink-primary)]">
            <Sliders className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
            <span>เกรตติงเลี้ยวเบน N สลิต &amp; แถบสว่างหาย (Missing Orders)</span>
          </div>
          <span className="font-mono text-[11px] text-purple-700 dark:text-purple-300 font-semibold">
            แถบหาย: m = {missingOrders.length > 0 ? missingOrders.join(', ') : 'ไม่มีในช่วงนี้'}
          </span>
        </div>

        <svg viewBox="0 0 360 175" className="w-full h-auto rounded border border-[var(--hairline-border)] bg-[var(--surface-card)]">
          <line x1="24" y1="152" x2="336" y2="152" stroke="var(--ink-tertiary)" strokeWidth="1" />
          {/* Order markers m = -4..4 */}
          {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((m) => {
            const isMiss = m !== 0 && m % daRatio === 0;
            return (
              <g key={m}>
                <line
                  x1={toPx(m)}
                  y1="26"
                  x2={toPx(m)}
                  y2="152"
                  stroke={isMiss ? '#ef4444' : 'var(--hairline-subtle)'}
                  strokeWidth={isMiss ? '1.1' : '0.8'}
                  strokeDasharray={isMiss ? '2 2' : undefined}
                />
                <text
                  x={toPx(m)}
                  y="165"
                  fontSize="8.5"
                  fill={isMiss ? '#ef4444' : 'var(--ink-tertiary)'}
                  textAnchor="middle"
                  fontFamily="monospace"
                  fontWeight={isMiss ? 'bold' : 'normal'}
                >
                  {isMiss ? `×${m}` : m}
                </text>
              </g>
            );
          })}

          {/* Diffraction Envelope */}
          <path d={envPath} fill="none" stroke="#d97706" strokeWidth="1.5" strokeDasharray="4 3" />
          {/* Full N-slit Intensity */}
          <path d={intPath} fill="none" stroke="#7c3aed" strokeWidth="2.1" />

          <text x="180" y="17" fontSize="9" fill="var(--ink-secondary)" textAnchor="middle" fontFamily="monospace">
            I(θ)/I_max vs m = d·sin(θ)/λ (เส้นประส้ม = ซองเลี้ยวเบนสลิตเดี่ยว)
          </text>
        </svg>

        <div className="space-y-2 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1">
              <span className="font-mono text-[11px] text-[var(--ink-secondary)] block">
                จำนวนสลิต N = <strong className="text-[var(--ink-primary)]">{slitN}</strong> (ยอดคมขึ้นเป็น 1/N)
              </span>
              <input
                type="range"
                min={1}
                max={8}
                step={1}
                value={slitN}
                onChange={(e) => setSlitN(parseInt(e.target.value, 10))}
                className="bridge-slider w-full cursor-pointer"
              />
            </label>
            <label className="space-y-1">
              <span className="font-mono text-[11px] text-[var(--ink-secondary)] block">
                อัตราส่วน d / a = <strong className="text-[var(--ink-primary)]">{daRatio}</strong> (กำหนด Missing Order)
              </span>
              <input
                type="range"
                min={2}
                max={6}
                step={1}
                value={daRatio}
                onChange={(e) => setDaRatio(parseInt(e.target.value, 10))}
                className="bridge-slider w-full cursor-pointer"
              />
            </label>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2 rounded border border-[var(--hairline-border)] bg-[var(--surface-card)]">
              <span className="block text-[10px] text-[var(--ink-tertiary)] font-mono">ยอดรองระหว่างยอดหลัก</span>
              <span className="font-mono font-bold text-purple-700 dark:text-purple-400">{Math.max(0, slitN - 2)} ยอด</span>
            </div>
            <div className="p-2 rounded border border-[var(--hairline-border)] bg-[var(--surface-card)]">
              <span className="block text-[10px] text-[var(--ink-tertiary)] font-mono">กำลังแยกชัด m=2 (R=mN)</span>
              <span className="font-mono font-bold text-sky-700 dark:text-sky-400">{2 * slitN}</span>
            </div>
            <div className="p-2 rounded border border-[var(--hairline-border)] bg-[var(--surface-card)]">
              <span className="block text-[10px] text-[var(--ink-tertiary)] font-mono">ลำดับหายแรก</span>
              <span className="font-mono font-bold text-rose-600 dark:text-rose-400">m = ±{daRatio}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // LAB 5: MINKOWSKI SPACETIME DIAGRAM & RELATIVISTIC DOPPLER (MORIN CH. 11–13)
  // =========================================================================
  if (labId === 'tpho-relativity-lab') {
    const gamma = 1 / Math.sqrt(1 - beta * beta);
    const rapidity = Math.atanh(beta);
    const doppler = Math.sqrt((1 + beta) / (1 - beta));
    const mirrorShift = (1 + beta) / (1 - beta);

    // Center of Minkowski diagram: (180, 96), scale 62px per unit
    const cx = 180;
    const cy = 96;
    const sc = 56;
    const axisLen = 78;
    // ct' axis goes along (beta, 1), x' axis goes along (1, beta)
    const ctpx = cx + beta * axisLen;
    const ctpy = cy - axisLen;
    const xpx = cx + axisLen;
    const xpy = cy - beta * axisLen;

    // Invariant hyperbola c^2 t^2 - x^2 = 1 -> t = sqrt(1 + x^2)
    const hypPath = Array.from({ length: 45 }, (_, i) => {
      const x = -1.35 + (i / 44) * 2.7;
      const t = Math.sqrt(1 + x * x);
      return `${i === 0 ? 'M' : 'L'} ${(cx + x * sc).toFixed(1)} ${(cy - t * sc).toFixed(1)}`;
    }).join(' ');

    // Point (x'=0, ct'=1) => (x = gamma*beta, ct = gamma)
    const evX = cx + gamma * beta * sc;
    const evY = cy - gamma * sc;

    return (
      <div className="space-y-3 font-serif">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--ink-primary)]">
            <Sliders className="w-3.5 h-3.5 text-pink-600 dark:text-pink-400" />
            <span>แผนภาพมิงกอฟสกี (Morin Ch. 11) &amp; ดอปเพลอร์สัมพัทธภาพ</span>
          </div>
          <div className="flex items-center gap-1 text-[11px] font-mono">
            {[0, 0.5, 0.6, 0.8].map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBeta(b)}
                className={`px-2 py-0.5 rounded border transition-colors ${
                  Math.abs(beta - b) < 0.03
                    ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 border-stone-900 dark:border-stone-100 font-bold'
                    : 'bg-[var(--surface-card)] text-[var(--ink-secondary)] border-[var(--hairline-border)]'
                }`}
              >
                {b}c
              </button>
            ))}
          </div>
        </div>

        <svg viewBox="0 0 360 175" className="w-full h-auto rounded border border-[var(--hairline-border)] bg-[var(--surface-card)]">
          {/* Light Cone 45 deg */}
          <line x1={cx - 82} y1={cy + 82} x2={cx + 82} y2={cy - 82} stroke="#eab308" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1={cx - 82} y1={cy - 82} x2={cx + 82} y2={cy + 82} stroke="#eab308" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x={cx + 76} y={cy - 76} fontSize="8.5" fill="#ca8a04" fontFamily="monospace">แสง (c)</text>

          {/* Rest Frame Axes (x, ct) */}
          <line x1="65" y1={cy} x2="295" y2={cy} stroke="var(--ink-tertiary)" strokeWidth="1.2" />
          <line x1={cx} y1="168" x2={cx} y2="12" stroke="var(--ink-tertiary)" strokeWidth="1.2" />
          <text x="296" y={cy + 12} fontSize="9" fill="var(--ink-secondary)" fontFamily="monospace">x</text>
          <text x={cx - 14} y="19" fontSize="9" fill="var(--ink-secondary)" fontFamily="monospace">ct</text>

          {/* Invariant Hyperbola c^2 t^2 - x^2 = 1 */}
          <path d={hypPath} fill="none" stroke="#10b981" strokeWidth="1.4" opacity="0.8" />

          {/* Moving Frame Tilted Axes (ct', x') */}
          <line x1={cx - beta * 50} y1={cy + 50} x2={ctpx} y2={ctpy} stroke="#ec4899" strokeWidth="2.1" />
          <line x1={cx - 50} y1={cy + beta * 50} x2={xpx} y2={xpy} stroke="#0284c7" strokeWidth="2.1" />
          <text x={ctpx + 4} y={ctpy + 4} fontSize="9" fill="#ec4899" fontWeight="bold" fontFamily="monospace">ct&apos;</text>
          <text x={xpx + 4} y={xpy + 4} fontSize="9" fill="#0284c7" fontWeight="bold" fontFamily="monospace">x&apos; (เส้นพร้อมกัน)</text>

          {/* Unit proper time event on hyperbola */}
          {evY > 10 && evX < 340 && evX > 20 && (
            <>
              <line x1={cx} y1={evY} x2={evX} y2={evY} stroke="#ec4899" strokeWidth="1" strokeDasharray="2 2" />
              <circle cx={evX} cy={evY} r="4.5" fill="#ec4899" stroke="white" strokeWidth="1.3" />
            </>
          )}
        </svg>

        <div className="space-y-2 text-xs">
          <div className="flex items-center justify-between font-mono text-[var(--ink-secondary)]">
            <span>ความเร็วกรอบ β = v/c = <strong className="text-[var(--ink-primary)]">{beta.toFixed(2)}</strong></span>
            <span>Rapidity φ = artanh(β) = <strong className="text-[var(--ink-primary)]">{rapidity.toFixed(2)}</strong></span>
          </div>
          <input
            type="range"
            min={-0.88}
            max={0.88}
            step={0.02}
            value={beta}
            onChange={(e) => setBeta(parseFloat(e.target.value))}
            className="bridge-slider w-full cursor-pointer"
          />
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2 rounded border border-[var(--hairline-border)] bg-[var(--surface-card)]">
              <span className="block text-[10px] text-[var(--ink-tertiary)] font-mono">Lorentz γ (ยืดเวลา)</span>
              <span className="font-mono font-bold text-pink-600 dark:text-pink-400">{gamma.toFixed(3)}×</span>
            </div>
            <div className="p-2 rounded border border-[var(--hairline-border)] bg-[var(--surface-card)]">
              <span className="block text-[10px] text-[var(--ink-tertiary)] font-mono">ดอปเพลอร์ f/f₀</span>
              <span className="font-mono font-bold text-sky-700 dark:text-sky-400">{doppler.toFixed(2)}×</span>
            </div>
            <div className="p-2 rounded border border-[var(--hairline-border)] bg-[var(--surface-card)]">
              <span className="block text-[10px] text-[var(--ink-tertiary)] font-mono">สะท้อนกระจก (1+β)/(1-β)</span>
              <span className="font-mono font-bold text-amber-700 dark:text-amber-400">{mirrorShift.toFixed(2)}×</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // LAB 6: TPHO EXPERIMENTAL LAB LINEARIZER & LEAST-SQUARES ERROR CALCULATOR
  // =========================================================================
  const { points, slope, intercept, sigmaM, sigmaC, r2, xLabel, yLabel, derivedSummary } = regressionData;

  const xMin = Math.min(...points.map((p) => p.x)) * 0.8;
  const xMax = Math.max(...points.map((p) => p.x)) * 1.08;
  const yMin = Math.min(...points.map((p) => p.y - p.err)) - 0.15;
  const yMax = Math.max(...points.map((p) => p.y + p.err)) + 0.15;

  const toPx = (x: number) => 44 + ((x - xMin) / Math.max(1e-5, xMax - xMin)) * 296;
  const toPy = (y: number) => 154 - ((y - yMin) / Math.max(1e-5, yMax - yMin)) * 132;

  return (
    <div className="space-y-3 font-serif">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--ink-primary)]">
          <Sliders className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>เครื่องฝึกแล็บแห้ง TPhO: Linearization &amp; Least-Squares Error Bars</span>
        </div>
        <div className="flex items-center gap-1 text-[11px] font-mono">
          <button
            type="button"
            onClick={() => setLabPreset('pendulum')}
            className={`px-2 py-0.5 rounded border ${labPreset === 'pendulum' ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold' : 'border-[var(--hairline-border)]'}`}
          >
            T²d vs d²
          </button>
          <button
            type="button"
            onClick={() => setLabPreset('rc-decay')}
            className={`px-2 py-0.5 rounded border ${labPreset === 'rc-decay' ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold' : 'border-[var(--hairline-border)]'}`}
          >
            ln(V) vs t (RC)
          </button>
        </div>
      </div>

      <svg viewBox="0 0 360 175" className="w-full h-auto rounded border border-[var(--hairline-border)] bg-[var(--surface-card)]">
        <line x1="44" y1="154" x2="344" y2="154" stroke="var(--ink-tertiary)" strokeWidth="1" />
        <line x1="44" y1="154" x2="44" y2="16" stroke="var(--ink-tertiary)" strokeWidth="1" />
        <text x="344" y="168" fontSize="9" fill="var(--ink-secondary)" textAnchor="end" fontFamily="monospace">{xLabel}</text>
        <text x="40" y="20" fontSize="9" fill="var(--ink-secondary)" textAnchor="end" fontFamily="monospace">{yLabel}</text>

        {/* Best-Fit Regression Line */}
        <line
          x1={toPx(xMin)}
          y1={toPy(slope * xMin + intercept)}
          x2={toPx(xMax)}
          y2={toPy(slope * xMax + intercept)}
          stroke="#10b981"
          strokeWidth="2.2"
        />

        {/* Data Points with Vertical Error Bars */}
        {points.map((p, idx) => {
          const px = toPx(p.x);
          const py = toPy(p.y);
          const yTop = toPy(p.y + p.err);
          const yBot = toPy(p.y - p.err);
          return (
            <g key={idx}>
              <line x1={px} y1={yTop} x2={px} y2={yBot} stroke="#0284c7" strokeWidth="1.2" />
              <line x1={px - 3} y1={yTop} x2={px + 3} y2={yTop} stroke="#0284c7" strokeWidth="1.2" />
              <line x1={px - 3} y1={yBot} x2={px + 3} y2={yBot} stroke="#0284c7" strokeWidth="1.2" />
              <circle cx={px} cy={py} r="3.5" fill="#0284c7" stroke="white" strokeWidth="1" />
            </g>
          );
        })}

        <text x="195" y="18" fontSize="9" fill="var(--ink-secondary)" textAnchor="middle" fontFamily="monospace">
          R² = {r2.toFixed(4)} • {derivedSummary}
        </text>
      </svg>

      <div className="space-y-2 text-xs">
        <div className="flex items-center justify-between font-mono text-[var(--ink-secondary)]">
          <span>ระดับสัญญาณรบกวนการวัด (Noise) = <strong className="text-[var(--ink-primary)]">{noiseLevel.toFixed(1)}%</strong></span>
          <span className="text-[11px]">ลองเพิ่ม Noise ดู σ_m ขยายตัว!</span>
        </div>
        <input
          type="range"
          min={0.5}
          max={8.0}
          step={0.5}
          value={noiseLevel}
          onChange={(e) => setNoiseLevel(parseFloat(e.target.value))}
          className="bridge-slider w-full cursor-pointer"
        />
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-2 rounded border border-[var(--hairline-border)] bg-[var(--surface-card)]">
            <span className="block text-[10px] text-[var(--ink-tertiary)] font-mono">ความชัน m ± σ_m</span>
            <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
              {slope.toFixed(3)} ± {sigmaM.toFixed(3)}
            </span>
          </div>
          <div className="p-2 rounded border border-[var(--hairline-border)] bg-[var(--surface-card)]">
            <span className="block text-[10px] text-[var(--ink-tertiary)] font-mono">จุดตัดแกน c ± σ_c</span>
            <span className="font-mono font-bold text-sky-700 dark:text-sky-400">
              {intercept.toFixed(3)} ± {sigmaC.toFixed(3)}
            </span>
          </div>
          <div className="p-2 rounded border border-[var(--hairline-border)] bg-[var(--surface-card)]">
            <span className="block text-[10px] text-[var(--ink-tertiary)] font-mono">พารามิเตอร์ที่สกัดได้</span>
            <span className="font-mono font-bold text-amber-700 dark:text-amber-400">{derivedSummary}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

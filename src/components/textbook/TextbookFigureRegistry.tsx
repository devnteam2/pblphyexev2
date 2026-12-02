// src/components/textbook/TextbookFigureRegistry.tsx
'use client';

import React from 'react';
import { TextbookFigureTheme } from '@/types/curriculum';
import {
  KinematicsSuvatVtGraph,
  KinematicsGraphsTrio,
  InclineFbdFrictionCone,
  ProjectileParabolaIncline,
  MomentumImpulseCollision2d,
  CircularCentripetalTriangle,
} from './diagrams/MechanicsBasicDiagrams';
import {
  CalcDerivativeIntegralGeom,
  PolarUnitVectorsGeom,
  DragVtExponentialGraph,
  CapstanInfinitesimalSlice,
  RocketControlVolume,
  PotentialWellPhaseGraph,
  RollingIcrParallelAxis,
  KeplerEqualAreaTriangle,
  ShmPhasorCircleEllipse,
} from './diagrams/MechanicsCalcDiagrams';
import {
  BernoulliStreamtubeWork,
  AdiabaticPistonMechanism,
  AdiabaticVsIsothermalPv,
  CarnotPvTsGeometry,
  ClausiusClapeyronPhase,
  MaxwellBoltzmannBlackbody,
} from './diagrams/ThermoFluidsDiagrams';
import {
  EmCurrentElementBiotSavart,
  EmGaussPillboxCapacitor,
  EmRcTransientGraph,
  EmMethodOfImagesSphere,
  EmCrossedEbCycloid,
  EmFaradayRailPoynting,
} from './diagrams/ElectromagnetismDiagrams';
import {
  OpticsMirrorSimilarTriangles,
  OpticsSnellWavefrontFermat,
  WavesSuperpositionStandingDoppler,
  TphoLagrangianVariation,
  TphoCoupledNormalModes,
  TphoPhasorPolygonNewtonsRings,
  TphoMinkowskiLightClock,
  TphoQuantumBohrWell,
  TphoExperimentalLinearization,
} from './diagrams/OpticsWavesModernDiagrams';

export interface TextbookDiagramMeta {
  Component: React.FC;
  defaultTheme: TextbookFigureTheme;
  defaultCaptionTh: string;
}

export const TEXTBOOK_DIAGRAMS: Record<string, TextbookDiagramMeta> = {
  // Basic Mechanics & Kinematics
  'kinematics-suvat-vt-graph': {
    Component: KinematicsSuvatVtGraph,
    defaultTheme: 'peach',
    defaultCaptionTh: 'พิสูจน์สมการ SUVAT ทั้ง 4 จากพื้นที่ใต้กราฟและความชัน v-t',
  },
  'kinematics-graphs-trio': {
    Component: KinematicsGraphsTrio,
    defaultTheme: 'sky',
    defaultCaptionTh: 'การแปลงกราฟ x-t, v-t และ a-t ด้วยความชัน (อนุพันธ์) และพื้นที่ใต้กราฟ (ปริพันธ์)',
  },
  'incline-fbd-friction-cone': {
    Component: InclineFbdFrictionCone,
    defaultTheme: 'peach',
    defaultCaptionTh: 'แผนภาพแรงอิสระบนพื้นเอียงและเรขาคณิตของกรวยแรงเสียดทาน (Friction Cone)',
  },
  'projectile-parabola-incline': {
    Component: ProjectileParabolaIncline,
    defaultTheme: 'sky',
    defaultCaptionTh: 'เรขาคณิตโพรเจกไทล์บนพื้นเอียงและสามเหลี่ยมเวกเตอร์การกระจัด',
  },
  'momentum-impulse-collision-2d': {
    Component: MomentumImpulseCollision2d,
    defaultTheme: 'mint',
    defaultCaptionTh: 'พื้นที่ใต้กราฟแรงดล F(t) และการพิสูจน์มุมฉาก 90° ของการชนยืดหยุ่นมวลเท่ากัน',
  },
  'circular-centripetal-triangle': {
    Component: CircularCentripetalTriangle,
    defaultTheme: 'peach',
    defaultCaptionTh: 'การพิสูจน์ความเร่งสู่ศูนย์กลางด้วยสามเหลี่ยมคล้ายและแขนโมเมนต์แรงบิด',
  },

  // Calculus Mechanics (Track 2)
  'calc-derivative-integral-geom': {
    Component: CalcDerivativeIntegralGeom,
    defaultTheme: 'sky',
    defaultCaptionTh: 'ความหมายเชิงเรขาคณิตของอนุพันธ์ การประมาณเทย์เลอร์ และแถบพื้นที่ริมันน์',
  },
  'polar-unit-vectors-geom': {
    Component: PolarUnitVectorsGeom,
    defaultTheme: 'peach',
    defaultCaptionTh: 'เรขาคณิตวงกลมหนึ่งหน่วยสำหรับพิสูจน์อนุพันธ์ของเวกเตอร์ฐาน r̂ และ θ̂',
  },
  'drag-vt-exponential-graph': {
    Component: DragVtExponentialGraph,
    defaultTheme: 'mint',
    defaultCaptionTh: 'กราฟความเร็วภายใต้แรงต้านอากาศเชิงเส้น v(t) = v_t(1 − e^{-t/τ}) และเส้นสัมผัสเริ่มต้น',
  },
  'capstan-infinitesimal-slice': {
    Component: CapstanInfinitesimalSlice,
    defaultTheme: 'peach',
    defaultCaptionTh: 'การวิเคราะห์แรงบนชิ้นส่วนเชือกเล็กมาก ds = R dθ เพื่อพิสูจน์สมการแคปสแตน',
  },
  'rocket-control-volume': {
    Component: RocketControlVolume,
    defaultTheme: 'sky',
    defaultCaptionTh: 'ปริมาตรควบคุมระบบมวลแปรผันระหว่างเวลา t และ t + dt ของสมการจรวด',
  },
  'potential-well-phase-graph': {
    Component: PotentialWellPhaseGraph,
    defaultTheme: 'lavender',
    defaultCaptionTh: 'หลุมพลังงานศักย์ U(x) จุดกลับตัว และการประมาณพาราโบลาสำหรับการสั่นเล็กๆ',
  },
  'rolling-icr-parallel-axis': {
    Component: RollingIcrParallelAxis,
    defaultTheme: 'peach',
    defaultCaptionTh: 'การซ้อนทับความเร็วการกลิ้งไม่ไถล (ICR) และเรขาคณิตเวกเตอร์ของทฤษฎีบทแกนขนาน',
  },
  'kepler-equal-area-triangle': {
    Component: KeplerEqualAreaTriangle,
    defaultTheme: 'sky',
    defaultCaptionTh: 'สามเหลี่ยมพื้นที่กวาดของกฎเคปเลอร์ข้อ 2 และกราฟศักย์ยังผล U_eff(r)',
  },
  'shm-phasor-circle-ellipse': {
    Component: ShmPhasorCircleEllipse,
    defaultTheme: 'lavender',
    defaultCaptionTh: 'การฉายเงาวงกลมอ้างอิง (Phasor Circle) และวงรีพลังงานในเฟสสเปซ (x, v)',
  },

  // Fluids & Thermodynamics
  'bernoulli-streamtube-work': {
    Component: BernoulliStreamtubeWork,
    defaultTheme: 'sky',
    defaultCaptionTh: 'เรขาคณิตท่อกระแสสำหรับพิสูจน์สมการต่อเนื่องและสมการแบร์นูลลีจากงาน-พลังงาน',
  },
  'adiabatic-piston-mechanism': {
    Component: AdiabaticPistonMechanism,
    defaultTheme: 'peach',
    defaultCaptionTh: 'กลไกระดับโมเลกุลของการอัดแบบอะเดียแบติกและห่วงโซ่ที่มาของสูตร PV^γ = const',
  },
  'adiabatic-vs-isothermal-pv': {
    Component: AdiabaticVsIsothermalPv,
    defaultTheme: 'mint',
    defaultCaptionTh: 'การพิสูจน์เชิงกราฟบนแผนภาพ P-V ว่าเส้นอะเดียแบติกชันกว่าเส้นไอโซเทอร์มอล γ เท่า',
  },
  'carnot-pv-ts-geometry': {
    Component: CarnotPvTsGeometry,
    defaultTheme: 'peach',
    defaultCaptionTh: 'วัฏจักรคาร์โนต์บนแผนภาพ P-V เทียบกับพื้นที่สี่เหลี่ยมผืนผ้าบนแผนภาพ T-S',
  },
  'clausius-clapeyron-phase': {
    Component: ClausiusClapeyronPhase,
    defaultTheme: 'sky',
    defaultCaptionTh: 'แผนภาพวัฏภาค P-T และเรขาคณิตความชันเส้นสมดุลพลังงานอิสระกิบส์ (Clausius–Clapeyron)',
  },
  'maxwell-boltzmann-blackbody': {
    Component: MaxwellBoltzmannBlackbody,
    defaultTheme: 'mint',
    defaultCaptionTh: 'กราฟการแจกแจงอัตราเร็วแมกซ์เวลล์–โบลต์ซมันน์ที่สองอุณหภูมิและอัตราเร็วลักษณะเฉพาะทั้ง 3',
  },

  // Electricity & Magnetism
  'em-current-element-biot-savart': {
    Component: EmCurrentElementBiotSavart,
    defaultTheme: 'peach',
    defaultCaptionTh: 'วงจรไฟฟ้ากับอนุภาคกระแส (Current Element) และแรงแม่เหล็กระหว่างอนุภาคกระแสสองตัว',
  },
  'em-gauss-pillbox-capacitor': {
    Component: EmGaussPillboxCapacitor,
    defaultTheme: 'sky',
    defaultCaptionTh: 'สนามไฟฟ้าในตัวเก็บประจุแผ่นขนานและผิวเกาส์สำหรับพิสูจน์ความดันไฟฟ้าสถิต',
  },
  'em-rc-transient-graph': {
    Component: EmRcTransientGraph,
    defaultTheme: 'mint',
    defaultCaptionTh: 'วงจร RC และกราฟประจุ q(t) กับกระแส I(t) เทียบค่าคงตัวเวลา τ = RC',
  },
  'em-method-of-images-sphere': {
    Component: EmMethodOfImagesSphere,
    defaultTheme: 'sky',
    defaultCaptionTh: 'การพิสูจน์วิธีประจุภาพบนทรงกลมตัวนำต่อลงดินด้วยสามเหลี่ยมคล้ายอพอลโลเนียส',
  },
  'em-crossed-eb-cycloid': {
    Component: EmCrossedEbCycloid,
    defaultTheme: 'lavender',
    defaultCaptionTh: 'วิถีไซคลอยด์ในสนามแม่เหล็กไฟฟ้าไขว้ E × B ด้วยเรขาคณิตวงกลมกลิ้ง',
  },
  'em-faraday-rail-poynting': {
    Component: EmFaradayRailPoynting,
    defaultTheme: 'peach',
    defaultCaptionTh: 'ทิศทางของเวกเตอร์พอยน์ติง S = (1/μ₀)(E × B) พุ่งเข้าผิวข้างลวดตัวต้านทาน',
  },

  // Optics, Waves & TPhO Modern/Experimental
  'optics-mirror-similar-triangles': {
    Component: OpticsMirrorSimilarTriangles,
    defaultTheme: 'peach',
    defaultCaptionTh: 'การพิสูจน์สมการเลนส์บางและกระจกโค้ง 1/u + 1/v = 1/f ด้วยคู่สามเหลี่ยมคล้าย',
  },
  'optics-snell-wavefront-fermat': {
    Component: OpticsSnellWavefrontFermat,
    defaultTheme: 'sky',
    defaultCaptionTh: 'การพิสูจน์กฎของสเนลล์จากสามเหลี่ยมมุมฉากของหน้าคลื่นฮอยเกนส์และมุมบริวสเตอร์',
  },
  'waves-superposition-standing-doppler': {
    Component: WavesSuperpositionStandingDoppler,
    defaultTheme: 'lavender',
    defaultCaptionTh: 'คลื่นนิ่งบนเส้นเชือก (Nodes/Antinodes) และเรขาคณิตหน้าคลื่นดอปเพลอร์',
  },
  'tpho-lagrangian-variation': {
    Component: TphoLagrangianVariation,
    defaultTheme: 'lavender',
    defaultCaptionTh: 'การแปรผันเส้นทาง q(t) + εη(t) ที่ตรึงจุดปลายทั้งสองในหลักการแอกชันต่ำสุด',
  },
  'tpho-coupled-normal-modes': {
    Component: TphoCoupledNormalModes,
    defaultTheme: 'mint',
    defaultCaptionTh: 'เรขาคณิตโหมดปกติแบบสมมาตรและปฏิสมมาตรของตัวสั่นคู่ควบ',
  },
  'tpho-phasor-polygon-newtons-rings': {
    Component: TphoPhasorPolygonNewtonsRings,
    defaultTheme: 'lavender',
    defaultCaptionTh: 'การพิสูจน์การแทรกสอด N สลิตด้วยรูปหลายเหลี่ยมเฟสเซอร์และเรขาคณิตคอร์ดวงแหวนนิวตัน',
  },
  'tpho-minkowski-light-clock': {
    Component: TphoMinkowskiLightClock,
    defaultTheme: 'sky',
    defaultCaptionTh: 'นาฬิกาแสง (พีทาโกรัสพิสูจน์ γ) และแผนภาพกาลอวกาศมินคอฟสกี (Light Cone)',
  },
  'tpho-quantum-bohr-well': {
    Component: TphoQuantumBohrWell,
    defaultTheme: 'lavender',
    defaultCaptionTh: 'คลื่นนิ่งเดอบรอยล์รอบอะตอมบอร์และฟังก์ชันคลื่นไอเกนในบ่อศักย์อนันต์ 1 มิติ',
  },
  'tpho-experimental-linearization': {
    Component: TphoExperimentalLinearization,
    defaultTheme: 'mint',
    defaultCaptionTh: 'การแปลงกราฟเส้นตรง T²d vs d² แท่งความคลาดเคลื่อน และสี่เหลี่ยมความชันสูงสุด–ต่ำสุด',
  },
};

export const TEXTBOOK_DIAGRAM_IDS = Object.keys(TEXTBOOK_DIAGRAMS);

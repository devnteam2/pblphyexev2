// src/data/chapters/tphoThermo.ts
import { Topic } from '@/types/curriculum';

export const TPHO_THERMO_TOPIC: Topic = {
  id: 'tpho-thermodynamics-statmech',
  track: 'camp-2-tpho',
  titleTh: '3. อุณหพลศาสตร์ขั้นสูง เอนโทรปี และฟิสิกส์เชิงสถิติ (Thermodynamics & Statistical Physics)',
  subtitleTh: 'Polytropic Processes, Entropy, Thermodynamic Potentials, Clausius-Clapeyron & Boltzmann (Blundell 2nd ed., สอวน. อุณหพลศาสตร์ บท 14–16)',
  iconName: 'Flame',
  colorAccent: '#F97316',
  descriptionTh:
    'อุณหพลศาสตร์และสถิติระดับ TPhO ตาม Blundell & Blundell และตำรา สอวน. อุณหพลศาสตร์: กระบวนการโพลีโทรปิก วัฏจักรเครื่องยนต์ แก๊สแวนเดอร์วาลส์ เอนโทรปี ศักย์อุณหพลศาสตร์ ความสัมพันธ์แมกซ์เวลล์ คลอเซียส-คลาเปย์รอง ปัจจัยโบลต์ซมันน์ และการแผ่รังสีวัตถุดำ',
  lessons: [
    {
      id: 'lesson-tpho-thermo-1',
      slug: 'tpho-thermo-laws-polytropic-cycles',
      topicId: 'tpho-thermodynamics-statmech',
      order: 1,
      titleTh: '3.1 กฎข้อที่ 1 กระบวนการโพลีโทรปิก (PVⁿ = const) วัฏจักรความร้อน และแก๊สแวนเดอร์วาลส์',
      summaryTh:
        'ความจุความร้อนโมลาร์ของกระบวนการโพลีโทรปิก C = C_V + R/(1-n) การคำนวณจุดสลับเครื่องหมายความร้อนบนกราฟ P-V ประสิทธิภาพคาร์โนต์-ออตโต-ดีเซล และสมการสถานะแก๊สจริง (Blundell Ch. 11–14, สอวน. บท 14)',
      readTimeMinutes: 22,
      theoryMarkdownTh: `
อุณหพลศาสตร์ในสนามสอบ **ค่าย 2 และ TPhO** ไม่ได้หยุดแค่ $PV=nRT$ กับกราฟสี่เหลี่ยม แต่เน้นการใช้ **แคลคูลัสเชิงอนุพันธ์ของฟังก์ชันสถานะ** ตามตำรา *Blundell & Blundell — Concepts in Thermal Physics* และ *ตำรา สอวน. อุณหพลศาสตร์ (บทที่ 14–16)* ใน Google Drive

### 1. กฎข้อที่หนึ่งและฟังก์ชันสถานะเทียบกับฟังก์ชันเส้นทาง
$$dU = \\delta Q - \\delta W = \\delta Q - P\\,dV$$
- $U$ (พลังงานภายใน) เป็น **ฟังก์ชันสถานะ (Exact Differential $dU$)** ขึ้นกับจุดเริ่มต้น–ปลายทางเท่านั้น
- $Q$ และ $W$ เป็น **ฟังก์ชันเส้นทาง (Inexact Differential $\\delta Q, \\delta W$)**
- สำหรับแก๊สอุดมคติที่มีองศาเสรี $f$: $C_V = \\frac{f}{2}R$, $C_P = C_V + R$, $\\gamma = C_P/C_V = 1 + 2/f$ และความสัมพันธ์เมเยอร์ (Mayer)

### 2. กระบวนการโพลีโทรปิก (Polytropic Process: $PV^n = \\text{const}$)
ครอบคลุมทุกกระบวนการมาตรฐานในสูตรเดียว:
- $n = 0$: ความดันคงที่ (Isobaric) $\\to C = C_P$
- $n = 1$: อุณหภูมิคงที่ (Isothermal) $\\to C \\to \\infty$
- $n = \\gamma$: อะเดียแบติก (Adiabatic) $\\to C = 0$
- $n \\to \\infty$: ปริมาตรคงที่ (Isochoric) $\\to C = C_V$

**สูตรความจุความร้อนโมลาร์โพลีโทรปิก (อาวุธลับ TPhO):**
$$C_n = C_V + \\frac{R}{1 - n} = \\frac{R}{\\gamma - 1} + \\frac{R}{1 - n}$$
> **ปรากฏการณ์ความจุความร้อนติดลบ ($C_n < 0$):** เมื่อ $1 < n < \\gamma$ จะได้ $C_n < 0$! หมายความว่าแก๊ส **ดูดความร้อนเข้าแต่กลับมีอุณหภูมิลดลง** เพราะแก๊สขยายตัวทำงานออกไปมากกว่าความร้อนที่ได้รับ!

### 3. เทคนิคหาจุดสลับดูด–คายความร้อนบนเส้นตรงในแผนภาพ $P$–$V$ (ข้อสอบค่าย 2 ยอดฮิต!)
บนกระบวนการเส้นตรงความชันลบ $P = P_0 - \\alpha V$ แก๊สไม่ได้ดูดความร้อนตลอดเส้น! จุดที่เปลี่ยนจากการดูดความร้อน ($\\delta Q > 0$) เป็นคายความร้อน ($\\delta Q < 0$) คือจุดที่เส้นตรง **สัมผัสกับเส้นอะเดียแบติก** ($\\frac{dP}{dV}\\big|_{\\text{line}} = -\\gamma\\frac{P}{V}$)!

### 4. แก๊สจริงแวนเดอร์วาลส์ (van der Waals Gas — Blundell Ch. 26)
$$\\left(P + \\frac{a n^2}{V^2}\\right)(V - nb) = nRT, \\qquad U(T,V) = nC_V T - \\frac{an^2}{V}$$
เมื่อแก๊สแวนเดอร์วาลส์ขยายตัวอิสระในสุญญากาศ (Joule Expansion, $\\Delta U = 0$) อุณหภูมิจะ **ลดลง** เพราะต้องใช้พลังงานจลน์เอาชนะแรงดึงดูดระหว่างโมเลกุล ($a/V^2$)!
      `,
      derivations: [
        {
          id: 'deriv-tpho-polytropic-heat-capacity',
          topicId: 'tpho-thermodynamics-statmech',
          titleTh: 'การพิสูจน์ความจุความร้อนโมลาร์โพลีโทรปิก $C_n = C_V + \\frac{R}{1-n}$ และจุดเปลี่ยนทิศความร้อน',
          objectiveTh: 'พิสูจน์สูตรความจุความร้อนสำหรับกระบวนการ $PV^n = \\text{const}$ ใดๆ ของแก๊สอุดมคติ 1 โมล และเงื่อนไข $\\delta Q = 0$ บนกราฟ $P$-$V$',
          startingAssumptions: [
            {
              id: 'asm-poly-1',
              descriptionTh: 'แก๊สอุดมคติ 1 โมล ($PV = RT$, $dU = C_V dT$) ผ่านกระบวนการกึ่งสมดุล $PV^n = K$ ($n \\neq 1$)',
              significanceTh: 'สามารถแทน $P = RT/V$ ลงใน $PV^n = K$ เพื่อเชื่อมความสัมพันธ์ระหว่าง $dV$ และ $dT$',
            },
          ],
          steps: [
            {
              stepNumber: 1,
              titleTh: 'เชื่อมโยง $T$ กับ $V$ จาก $PV^n = K$ และกฎแก๊สอุดมคติ',
              latexMath: 'TV^{n-1} = \\frac{K}{R} = \\text{const} \\implies \\ln T + (n-1)\\ln V = \\text{const}',
              physicalIntuitionTh: 'การใส่ลอการิทึมก่อนหาอนุพันธ์ (Logarithmic Differentiation) เป็นเทคนิคมาตรฐานที่ลดข้อผิดพลาดพีชคณิตในห้องสอบ',
              mathOperationTh: 'แทน $P = RT/V$ แล้วใส่ $\\ln$ ทั้งสองข้าง',
            },
            {
              stepNumber: 2,
              titleTh: 'หาอนุพันธ์เพื่อหาพจน์งาน $P\\,dV$ ในรูปของ $dT$',
              latexMath: '\\frac{dT}{T} + (n-1)\\frac{dV}{V} = 0 \\implies P\\,dV = RT\\frac{dV}{V} = \\frac{R}{1 - n}\\,dT',
              physicalIntuitionTh: 'งานที่แก๊สทำต่อหนึ่งหน่วยอุณหภูมิที่เปลี่ยนไปคือ $\\frac{R}{1-n}$ เป็นค่าคงที่ตลอดกระบวนการโพลีโทรปิก!',
              mathOperationTh: 'ใช้ $PV = RT$ เปลี่ยน $RT\\,dV/V$ เป็น $P\\,dV$',
              isCrucialLeap: true,
            },
            {
              stepNumber: 3,
              titleTh: 'แทนลงในกฎข้อที่หนึ่ง $\\delta Q = dU + P\\,dV$ เพื่อหา $C_n = \\delta Q / dT$',
              latexMath: 'C_n \\equiv \\frac{\\delta Q}{dT} = C_V + \\frac{P\\,dV}{dT} = C_V + \\frac{R}{1 - n}',
              physicalIntuitionTh: 'ตรวจสอบลิมิตทันที: $n = 0 \\Rightarrow C_0 = C_V + R = C_P$, $n = \\gamma \\Rightarrow C_\\gamma = \\frac{R}{\\gamma-1} + \\frac{R}{1-\\gamma} = 0$ (อะเดียแบติก)!',
              mathOperationTh: 'หารสมการกฎข้อที่หนึ่งตลอดด้วย $dT$',
            },
          ],
          finalResultLatex: 'C_n = C_V + \\frac{R}{1 - n}, \\qquad W_{1\\to 2} = \\frac{P_1V_1 - P_2V_2}{n - 1} = \\frac{\\nu R(T_1 - T_2)}{n - 1}',
          takeawayTh: 'เมื่อโจทย์ TPhO ให้วัฏจักรที่มีเส้นโพลีโทรปิกหรือเส้นตรง ให้คำนวณ $Q$ จากจุดที่เส้นสัมผัสเส้นอะเดียแบติกเพื่อหาความร้อนรับเข้าสุทธิ $Q_{\\text{in}}$ อย่างแม่นยำก่อนคิดประสิทธิภาพ $\\eta = W_{\\text{net}}/Q_{\\text{in}}$!',
        },
      ],
      relatedProblemIds: ['prob-tpho-linear-pv-efficiency', 'prob-tpho-polytropic-atmosphere'],
    },
    {
      id: 'lesson-tpho-thermo-2',
      slug: 'tpho-entropy-potentials-clausius',
      topicId: 'tpho-thermodynamics-statmech',
      order: 2,
      titleTh: '3.2 เอนโทรปี ศักย์อุณหพลศาสตร์ ความสัมพันธ์แมกซ์เวลล์ และสมการคลอเซียส–คลาเปย์รอง',
      summaryTh:
        'อสมการคลอเซียส เอนโทรปีของระบบผสมและการขยายตัวอิสระ ศักย์ U, H, F, G ความสัมพันธ์แมกซ์เวลล์ทั้ง 4 และการเปลี่ยนวัฏภาค (Blundell Ch. 14, 16, 28, สอวน. อุณหพลศาสตร์ บท 15)',
      readTimeMinutes: 24,
      theoryMarkdownTh: `
ใน **Blundell บทที่ 14, 16, 28** และ **ตำรา สอวน. อุณหพลศาสตร์ บทที่ 15** กฎข้อที่สองของอุณหพลศาสตร์ถูกยกระดับเป็นเครื่องมือคำนวณเชิงวิเคราะห์ที่ทรงพลังที่สุดอย่างหนึ่งของฟิสิกส์

### 1. เอนโทรปีและกฎข้อที่สอง (Clausius Inequality)
$$dS \\ge \\frac{\\delta Q}{T} \\quad (\\text{เท่ากับเมื่อผันกลับได้}), \\qquad \\Delta S_{\\text{universe}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} \\ge 0$$
สำหรับแก๊สอุดมคติ $\\nu$ โมล การเปลี่ยนเอนโทรปีระหว่างสถานะ 1 และ 2 (ใช้ได้แม้กระบวนการผันกลับไม่ได้ เพราะ $S$ เป็นฟังก์ชันสถานะ!):
$$\\Delta S = \\nu C_V \\ln\\left(\\frac{T_2}{T_1}\\right) + \\nu R \\ln\\left(\\frac{V_2}{V_1}\\right) = \\nu C_P \\ln\\left(\\frac{T_2}{T_1}\\right) - \\nu R \\ln\\left(\\frac{P_2}{P_1}\\right)$$
- **การคำนวณงานสูงสุดจากแหล่งความร้อนขนาดจำกัด:** ก้อนวัตถุความจุความร้อน $C$ ที่อุณหภูมิ $T_1, T_2$ จะให้งานสูงสุดเมื่อ $\\Delta S_{\\text{total}} = 0 \\implies T_f = \\sqrt{T_1 T_2}$ และ $W_{\\max} = C(\\sqrt{T_1} - \\sqrt{T_2})^2$!

### 2. ศักย์อุณหพลศาสตร์ทั้ง 4 และความสัมพันธ์แมกซ์เวลล์ (Maxwell Relations — Blundell Ch. 16)
จากสมการมูลฐาน $dU = T\\,dS - P\\,dV$ ใช้การแปลงเลอจองดร์ (Legendre Transform) สร้างศักย์อีก 3 ตัว:
1. **พลังงานภายใน:** $dU = T\\,dS - P\\,dV \\implies \\left(\\frac{\\partial T}{\\partial V}\\right)_S = -\\left(\\frac{\\partial P}{\\partial S}\\right)_V$
2. **เอนทัลปี ($H = U + PV$):** $dH = T\\,dS + V\\,dP \\implies \\left(\\frac{\\partial T}{\\partial P}\\right)_S = \\left(\\frac{\\partial V}{\\partial S}\\right)_P$
3. **พลังงานอิสระเฮล์มโฮลทซ์ ($F = U - TS$):** $dF = -S\\,dT - P\\,dV \\implies \\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial P}{\\partial T}\\right)_V$
4. **พลังงานอิสระกิบส์ ($G = H - TS$):** $dG = -S\\,dT + V\\,dP \\implies \\left(\\frac{\\partial S}{\\partial P}\\right)_T = -\\left(\\frac{\\partial V}{\\partial T}\\right)_P$

### 3. การเปลี่ยนวัฏภาคและสมการคลอเซียส–คลาเปย์รอง (Clausius–Clapeyron — Blundell Ch. 28)
ตลอดเส้นแบ่งวัฏภาค พลังงานอิสระกิบส์ต่อโมลของสองวัฏภาคต้องเท่ากัน ($g_1(T,P) = g_2(T,P)$) นำไปสู่ความชันของเส้นความดันไออิ่มตัว:
$$\\frac{dP}{dT} = \\frac{L}{T(V_2 - V_1)}$$
เมื่อวัฏภาค 2 เป็นไออุดมคติ ($V_2 \\gg V_1$, $V_2 = RT/P$) และความร้อนแฝงโมลาร์ $L$ คงที่:
$$P_{\\text{sat}}(T) = P_0 \\exp\\left[-\\frac{L}{R}\\left(\\frac{1}{T} - \\frac{1}{T_0}\\right)\\right]$$
      `,
      derivations: [
        {
          id: 'deriv-tpho-clausius-clapeyron',
          topicId: 'tpho-thermodynamics-statmech',
          titleTh: 'การพิสูจน์สมการคลอเซียส–คลาเปย์รองจากสมดุลพลังงานอิสระกิบส์ (Blundell Ch. 28.2)',
          objectiveTh: 'พิสูจน์ความชัน $\\frac{dP}{dT} = \\frac{L}{T\\Delta V}$ ของเส้นสมดุลวัฏภาค พร้อมประยุกต์หาจุดเดือดบนยอดเขาและเส้นความดันไอ',
          startingAssumptions: [
            {
              id: 'asm-cc-1',
              descriptionTh: 'ที่สมดุลระหว่างวัฏภาค 1 และ 2 บนเส้นโค้ง $P(T)$ ศักย์เคมี (Gibbs free energy ต่อโมล) ต้องเท่ากัน $g_1(T,P) = g_2(T,P)$',
              significanceTh: 'เมื่อขยับไปตามเส้นสมดุลเป็นระยะ $(dT, dP)$ การเปลี่ยนแปลง $dg_1$ ต้องเท่ากับ $dg_2$',
            },
          ],
          steps: [
            {
              stepNumber: 1,
              titleTh: 'เขียนผลต่างรวมของพลังงานอิสระกิบส์ต่อโมลทั้งสองวัฏภาค',
              latexMath: 'dg_1 = -s_1\\,dT + v_1\\,dP, \\qquad dg_2 = -s_2\\,dT + v_2\\,dP',
              physicalIntuitionTh: 'การเพิ่มอุณหภูมิลด $g$ ด้วยอัตรา $-s$ ส่วนการเพิ่มความดันเพิ่ม $g$ ด้วยอัตรา $+v$',
              mathOperationTh: 'ใช้ $dG = -S\\,dT + V\\,dP$ ต่อ 1 โมล',
            },
            {
              stepNumber: 2,
              titleTh: 'จับ $dg_1 = dg_2$ เพื่อบังคับให้อยู่บนเส้นสมดุลวัฏภาค',
              latexMath: '-s_1\\,dT + v_1\\,dP = -s_2\\,dT + v_2\\,dP \\implies \\frac{dP}{dT} = \\frac{s_2 - s_1}{v_2 - v_1}',
              physicalIntuitionTh: 'ความชันของเส้นแบ่งวัฏภาคคืออัตราส่วนของการกระโดดของเอนโทรปีต่อการกระโดดของปริมาตร!',
              mathOperationTh: 'ย้ายข้างจัดรูป $dP/dT$',
              isCrucialLeap: true,
            },
            {
              stepNumber: 3,
              titleTh: 'แทนความร้อนแฝงโมลาร์ $L = T(s_2 - s_1)$',
              latexMath: '\\frac{dP}{dT} = \\frac{L}{T(v_2 - v_1)}',
              physicalIntuitionTh: 'สำหรับน้ำแข็งละลายเป็นน้ำ $v_{\\text{water}} < v_{\\text{ice}}$ ทำให้ $dP/dT < 0$ — ยิ่งบีบอัดน้ำแข็ง จุดหลอมเหลวยิ่งลดลง (Ice Skating Effect)!',
              mathOperationTh: 'การเปลี่ยนวัฏภาคเกิดที่อุณหภูมิ $T$ คงที่แบบผันกลับได้ ดังนั้น $\\Delta s = L/T$',
            },
          ],
          finalResultLatex: '\\frac{dP}{dT} = \\frac{L}{T\\Delta V} \\xrightarrow{\\text{ideal vapor}} \\ln\\frac{P}{P_0} = -\\frac{L}{R}\\left(\\frac{1}{T} - \\frac{1}{T_0}\\right)',
          takeawayTh: 'สมการคลอเซียส–คลาเปย์รองออกสอบบ่อยมากใน TPhO (เช่น น้ำเดือดในหม้ออัดความดัน เมฆควบแน่นในบรรยากาศ และการระเหยของหยดน้ำ)',
        },
      ],
      relatedProblemIds: ['prob-tpho-max-work-finite-reservoirs', 'prob-tpho-clausius-clapeyron-cloud'],
    },
    {
      id: 'lesson-tpho-thermo-3',
      slug: 'tpho-boltzmann-radiation-transport',
      topicId: 'tpho-thermodynamics-statmech',
      order: 3,
      titleTh: '3.3 ฟิสิกส์เชิงสถิติ ปัจจัยโบลต์ซมันน์ การขนส่งความร้อน และการแผ่รังสีวัตถุดำ',
      summaryTh:
        'การแจกแจงโบลต์ซมันน์และแมกซ์เวลล์-โบลต์ซมันน์ กฎการกระจายความดันบรรยากาศ ระยะทางอิสระเฉลี่ยและฟลักซ์การรั่วไหล (Effusion) กฎสเตฟาน-โบลต์ซมันน์ และกฎการแผ่รังสีวัตถุดำ (Blundell Ch. 4–10 & 23, สอวน. บท 16)',
      readTimeMinutes: 22,
      theoryMarkdownTh: `
*ตำรา สอวน. อุณหพลศาสตร์ บทที่ 16 (ทฤษฎีของโบลต์ซมันน์)* และ *Blundell บทที่ 4–10, 23* เชื่อมโยงโลกจุลภาคของอะตอมเข้ากับปรากฏการณ์มหภาคที่ออกสอบเป็นประจำในค่าย 2 และ TPhO

### 1. ปัจจัยโบลต์ซมันน์และการแจกแจงแมกซ์เวลล์–โบลต์ซมันน์
ความน่าจะเป็นที่ระบบในสมดุลความร้อนอุณหภูมิ $T$ จะอยู่ในสถานะจุลภาคพลังงาน $E$:
$$P(E) \\propto e^{-E / k_B T}$$
- **บรรยากาศอุณหภูมิคงที่ (Barometric Formula):** $n(z) = n_0 e^{-mgz/k_BT}$
- **การแจกแจงอัตราเร็วแมกซ์เวลล์–โบลต์ซมันน์ (3 มิติ):**
  $$f(v) = 4\\pi \\left(\\frac{m}{2\\pi k_B T}\\right)^{3/2} v^2 e^{-mv^2 / 2k_B T}$$
  ให้ค่าอัตราเร็วสำคัญ 3 ค่า: $v_{\\text{mp}} = \\sqrt{\\frac{2k_BT}{m}} < \\bar{v} = \\sqrt{\\frac{8k_BT}{\\pi m}} < v_{\\text{rms}} = \\sqrt{\\frac{3k_BT}{m}}$

### 2. ฟลักซ์ชนผนัง (Effusion) และระยะทางอิสระเฉลี่ย (Blundell Ch. 7–8)
- จำนวนโมเลกุลที่พุ่งชนพื้นที่ผนัง 1 หน่วยต่อวินาที (Knudsen Effusion Flux):
  $$\\Phi = \\frac{1}{4} n \\bar{v} = \\frac{P}{\\sqrt{2\\pi m k_B T}}$$
  > **ข้อสังเกต TPhO (Cahn & Nadgorny "Hole in Wall"):** โมเลกุลที่หนีออกทางรูเข็มเล็กกว่า Mean Free Path มีพลังงานจลน์เฉลี่ยเท่ากับ **$2k_BT$** (ไม่ใช่ $\\frac{3}{2}k_BT$!) เพราะโมเลกุลที่วิ่งเร็วกว่ามีโอกาสวิ่งมาถึงรูมากกว่า (ถ่วงน้ำหนักด้วย $v$)!
- **ระยะทางอิสระเฉลี่ย (Mean Free Path):** $\\ell = \\frac{1}{\\sqrt{2}\\,n\\sigma} = \\frac{1}{\\sqrt{2}\\,n\\pi d^2}$

### 3. การแผ่รังสีวัตถุดำและอุณหพลศาสตร์ของแก๊สโฟตอน (Blundell Ch. 23)
- **กฎสเตฟาน–โบลต์ซมันน์:** กำลังรังสีต่อพื้นที่ $j = \\varepsilon\\sigma T^4$ โดย $\\sigma = \\frac{2\\pi^5 k_B^4}{15 h^3 c^2} \\approx 5.67\\times 10^{-8}\\,\\text{W m}^{-2}\\text{K}^{-4}$
- **แก๊สโฟตอนในโพรง (Photon Gas):** มีความดันรังสี $P = \\frac{1}{3}u$ และความหนาแน่นพลังงาน $u(T) = aT^4$ ($a = 4\\sigma/c$)
  เมื่อนำไปใช้กับสมการ $dU = TdS - PdV$ จะได้ **สมการอะเดียแบติกของแก๊สโฟตอน** $VT^3 = \\text{const}$ (หรือ $PV^{4/3} = \\text{const}$ — อธิบายการเย็นตัวของรังสีไมโครเวฟพื้นหลัง CMB ในจักรวาล!)
      `,
      derivations: [
        {
          id: 'deriv-tpho-stefan-boltzmann-thermo',
          topicId: 'tpho-thermodynamics-statmech',
          titleTh: 'การพิสูจน์กฎ $u(T) = aT^4$ และสมการอะเดียแบติก $VT^3 = \\text{const}$ ของแก๊สโฟตอนจากความสัมพันธ์แมกซ์เวลล์ (Blundell Ch. 23.3)',
          objectiveTh: 'ใช้ความดันรังสี $P = u/3$ ร่วมกับความสัมพันธ์แมกซ์เวลล์พิสูจน์ว่าความหนาแน่นพลังงานของวัตถุดำต้องแปรผันตาม $T^4$ โดยไม่ต้องใช้กลศาสตร์ควอนตัม!',
          startingAssumptions: [
            {
              id: 'asm-sb-1',
              descriptionTh: 'ความหนาแน่นพลังงาน $u = U/V$ ของโพรงวัตถุดำขึ้นกับอุณหภูมิ $T$ เท่านั้น และความดันรังสีคือ $P = \\frac{1}{3}u(T)$',
              significanceTh: 'สามารถแทน $U = u(T)V$ และ $P = \\frac{1}{3}u(T)$ ลงในกฎอุณหพลศาสตร์ได้โดยตรง',
            },
          ],
          steps: [
            {
              stepNumber: 1,
              titleTh: 'ตั้งสมการพลังงานของอุณหพลศาสตร์ $\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{\\partial P}{\\partial T}\\right)_V - P$',
              latexMath: '\\left(\\frac{\\partial U}{\\partial V}\\right)_T = T\\left(\\frac{\\partial S}{\\partial V}\\right)_T - P = T\\left(\\frac{\\partial P}{\\partial T}\\right)_V - P',
              physicalIntuitionTh: 'เราใช้ความสัมพันธ์แมกซ์เวลล์ $(\\partial S/\\partial V)_T = (\\partial P/\\partial T)_V$ เพื่อกำจัดเอนโทรปี $S$ ออกไป!',
              mathOperationTh: 'เริ่มจาก $dU = TdS - PdV$ หารด้วย $dV$ ที่ $T$ คงที่ แล้วแทน Maxwell Relation',
              isCrucialLeap: true,
            },
            {
              stepNumber: 2,
              titleTh: 'แทน $U = u(T)V$ และ $P = \\frac{1}{3}u(T)$ แล้วแก้สมการอนุพันธ์',
              latexMath: 'u = T\\left(\\frac{1}{3}\\frac{du}{dT}\\right) - \\frac{1}{3}u \\implies \\frac{4}{3}u = \\frac{1}{3}T\\frac{du}{dT} \\implies \\frac{du}{u} = 4\\frac{dT}{T}',
              physicalIntuitionTh: 'เลขชี้กำลัง 4 ในกฎสเตฟาน–โบลต์ซมันน์เกิดจากมิติของอวกาศ 3 มิติ ($P = u/3 \\Rightarrow 3+1 = 4$) ล้วนๆ!',
              mathOperationTh: 'แยกตัวแปรแล้วอินทิเกรต $\\ln u = 4\\ln T + \\text{const}$',
            },
            {
              stepNumber: 3,
              titleTh: 'หาเอนโทรปีและกระบวนการอะเดียแบติกของแก๊สโฟตอน',
              latexMath: 'u(T) = aT^4, \\qquad dS = \\frac{d(aT^4 V) + \\frac{1}{3}aT^4 dV}{T} = d\\left(\\frac{4}{3}aT^3 V\\right) \\implies S = \\frac{4}{3}aVT^3',
              physicalIntuitionTh: 'เมื่อโพรงรังสีขยายตัวแบบอะเดียแบติก ($S = \\text{const}$) จะได้ $VT^3 = \\text{const}$ หรือ $T \\propto V^{-1/3} \\propto 1/L$ (ความยาวคลื่นยืดตามขนาดเอกภพ!)',
              mathOperationTh: 'รวมพจน์ดิฟเฟอเรนเชียลสมบูรณ์ $4aT^2VdT + \\frac{4}{3}aT^3dV$',
            },
          ],
          finalResultLatex: 'u(T) = aT^4, \\qquad S = \\frac{4}{3}aVT^3, \\qquad VT^3 = \\text{const (Adiabatic)}',
          takeawayTh: 'การพิสูจน์ $u \\propto T^4$ ด้วยความสัมพันธ์แมกซ์เวลล์คือตัวอย่างคลาสสิกที่ออกทั้งใน TPhO และ IPhO — และหากเป็นโลก $d$ มิติ ($P = u/d$) จะได้ $u \\propto T^{d+1}$ ทันที!',
        },
      ],
      relatedProblemIds: ['prob-tpho-radiation-shields-equilibrium', 'prob-tpho-effusion-mean-energy'],
    },
  ],
};

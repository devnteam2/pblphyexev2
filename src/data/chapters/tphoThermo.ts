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
อุณหพลศาสตร์ในสนามสอบ **ค่าย 2 และ TPhO** ไม่ได้หยุดแค่ $PV=nRT$ กับกราฟสี่เหลี่ยม แต่เน้นการใช้ **แคลคูลัสเชิงอนุพันธ์ของฟังก์ชันสถานะ** และ **ความเข้าใจสาเหตุทางกายภาพของสูตรอะเดียแบติกและโพลีโทรปิก** ตามตำรา *Blundell & Blundell — Concepts in Thermal Physics* (Ch. 11–14) และ *ตำรา สอวน. อุณหพลศาสตร์ (บทที่ 14–16)* ใน Google Drive

:::definition[นิยาม 3.1: กระบวนการอะเดียแบติก (Adiabatic Process — Blundell Ch. 12.3)]
กระบวนการ **อะเดียแบติกแบบผันกลับได้ (Reversible Adiabatic / Isentropic)** ต้องครบ **2 เงื่อนไขพร้อมกัน**:
1. **ไม่มีความร้อนถ่ายเทเข้า–ออกระบบ (Adiathermal):** $\\delta Q = 0$ (ผนังฉนวนสมบูรณ์ หรือเกิดเร็วมากจนความร้อนหนีไม่ทัน เช่น คลื่นเสียง)
2. **กึ่งสมดุลและผันกลับได้ (Quasi-static & Reversible):** ปราศจากแรงเสียดทานและการขยายตัวอิสระสู่สุญญากาศ ทำให้ $\\delta W = P\\,dV$ และเอนโทรปีคงที่ ($dS = 0$) ตลอดเส้นทาง
:::

### 1. สาเหตุและที่มาของสูตรอะเดียแบติก $PV^\\gamma = \\text{const}$ (ทั้งกลไกระดับโมเลกุล แคลคูลัส และกราฟ $P$–$V$)

:::figure[adiabatic-piston-mechanism|peach]
**รูปที่ 3.1 (สาเหตุระดับโมเลกุลของการอัด–ขยายตัวแบบอะเดียแบติก):** เมื่อลูกสูบเคลื่อนเข้าหาก๊าซด้วยความเร็ว $u$ โมเลกุลที่สะท้อนกลับจะได้อัตราเร็วเพิ่มขึ้น $+2u$ (ดอปเพลอร์เชิงกล) พลังงานจลน์เฉลี่ยจึงสูงขึ้นทันที ($T\\uparrow$) เพราะไม่มีความร้อนรั่วออก $\\delta Q = 0$ งานอัด $-P\\,dV$ ทั้งหมดจึงเปลี่ยนเป็นพลังงานภายใน $dU = nC_V dT$ ก่อเกิดห่วงโซ่ $TV^{\\gamma-1}=\\text{const} \\iff PV^\\gamma = \\text{const}$!
:::

:::figure[adiabatic-vs-isothermal-pv|mint]
**รูปที่ 3.2 (การพิสูจน์เชิงกราฟบนแผนภาพ $P$–$V$):** ณ จุดตัดเดียวกัน $(V_0, P_0)$ เส้นอะเดียแบติกมีความชัน $\\left(\\frac{dP}{dV}\\right)_{\\text{ad}} = -\\gamma\\frac{P_0}{V_0}$ ซึ่ง **ชันกว่าเส้นไอโซเทอร์มอล** $\\left(\\frac{dP}{dV}\\right)_{\\text{iso}} = -\\frac{P_0}{V_0}$ อยู่ **$\\gamma$ เท่าพอดี** เพราะเมื่ออัดปริมาตรลดลง นอกจากความหนาแน่นโมเลกุลเพิ่มแล้ว อุณหภูมิ $T$ ยังพุ่งสูงขึ้นช่วยดันความดันขึ้นอีกแรง!
:::

:::formula[(3.1)]
$$PV^\\gamma = \\text{const}, \\qquad TV^{\\gamma - 1} = \\text{const}, \\qquad W_{\\text{ad}} = \\frac{P_1 V_1 - P_2 V_2}{\\gamma - 1}$$
$$PV^n = \\text{const} \\implies C_n = C_V + \\frac{R}{1 - n} = \\frac{R}{\\gamma - 1} + \\frac{R}{1 - n}$$
note: สำหรับแก๊สอุดมคติองศาเสรี $f$: $C_V = \\frac{f}{2}R$, $C_P = C_V + R$ (Mayer), $\\gamma = C_P/C_V = 1 + 2/f$ และกรณีพิเศษโพลีโทรปิก: $n=0$ (ความดันคงที่), $n=1$ (อุณหภูมิคงที่), $n=\\gamma$ (อะเดียแบติก $C_\\gamma = 0$), $n\\to\\infty$ (ปริมาตรคงที่)
:::

### 2. เทคนิคหาจุดสลับดูด–คายความร้อนบนเส้นตรงในแผนภาพ $P$–$V$ และแก๊สจริงแวนเดอร์วาลส์
- **จุดเปลี่ยนทิศความร้อนบนเส้นตรงความชันลบ $P = P_0 - \\alpha V$:** จุดที่แก๊สเปลี่ยนจากดูดความร้อน ($\\delta Q > 0$) เป็นคายความร้อน ($\\delta Q < 0$) คือจุดที่เส้นตรง **สัมผัสกับเส้นอะเดียแบติก** พอดี: $\\left.\\frac{dP}{dV}\\right|_{\\text{line}} = -\\gamma\\frac{P}{V}$!
- **แก๊สจริงแวนเดอร์วาลส์ (Blundell Ch. 26):** $\\left(P + \\frac{a n^2}{V^2}\\right)(V - nb) = nRT$ และ $U(T,V) = nC_V T - \\frac{an^2}{V}$ (เมื่อขยายตัวอิสระในสุญญากาศ $\\Delta U = 0$ อุณหภูมิจะ **ลดลง** เพราะต้องใช้พลังงานจลน์เอาชนะแรงดึงดูดระหว่างโมเลกุล $a/V^2$!)

:::remark[ข้อสังเกต TPhO: ปรากฏการณ์ความจุความร้อนติดลบ ($C_n < 0$) และข้อผิดพลาดของสูตร $PV^\\gamma$]
1. เมื่อ $1 < n < \\gamma$ (เส้นโค้ง $P$–$V$ ลาดกว่าอะเดียแบติกแต่ชันกว่าไอโซเทอร์มอล) จะได้ $C_n < 0$! แปลว่าแก๊ส **ดูดความร้อนเข้าแต่กลับมีอุณหภูมิลดลง** เพราะแก๊สขยายตัวทำงานออกไปมากกว่าความร้อนที่รับเข้า!
2. ห้ามใช้ $PV^\\gamma = \\text{const}$ กับการ **ขยายตัวอิสระสู่สุญญากาศ (Free Expansion)** แม้ $\\delta Q = 0$ เพราะกระบวนการผันกลับไม่ได้ ($\\delta W = 0 \\neq P\\,dV$) ทำให้อุณหภูมิแก๊สอุดมคติคงที่แทน!
:::
      `,
      derivations: [
        {
          id: 'deriv-tpho-adiabatic-complete-proof',
          topicId: 'tpho-thermodynamics-statmech',
          titleTh: 'การพิสูจน์สาเหตุและสูตรอะเดียแบติกฉบับสมบูรณ์: แคลคูลัส $PV^\\gamma = \\text{const}$ + งานอะเดียแบติก + กราฟความชัน $\\gamma$ เท่า (Blundell Ch. 12.3)',
          objectiveTh: 'พิสูจน์ตั้งแต่สาเหตุทางกายภาพ ($\\delta Q = 0$) สู่อนุพันธ์ $TV^{\\gamma-1}=\\text{const}$, $PV^\\gamma=\\text{const}$, งาน $W_{\\text{ad}}$, และเรขาคณิตความชันบนกราฟ $P$-$V$ ที่ใช้หาจุดสัมผัส $\\delta Q = 0$',
          proofStyle: 'dual',
          diagramId: 'adiabatic-vs-isothermal-pv',
          diagramCaptionTh: 'การเปรียบเทียบความชันเชิงเรขาคณิตระหว่างเส้นอะเดียแบติกและเส้นไอโซเทอร์มอล ณ จุดตัดเดียวกัน',
          startingAssumptions: [
            {
              id: 'asm-ad-1',
              descriptionTh: 'แก๊สอุดมคติ $\\nu$ โมล ($PV = \\nu RT$, $dU = \\nu C_V dT$, $C_P - C_V = R$) ผ่านกระบวนการกึ่งสมดุลที่ไม่ถ่ายเทความร้อน ($\\delta Q = 0$)',
              significanceTh: 'กฎข้อที่ 1 ลดรูปเป็น $dU + P\\,dV = 0$ ทุกขั้นตอนย่อย',
            },
          ],
          steps: [
            {
              stepNumber: 1,
              titleTh: 'ตั้งสมการกฎข้อที่ 1 เมื่อ $\\delta Q = 0$ แล้วแทน $P = \\nu RT / V$ เพื่อแยกตัวแปร $T$ และ $V$',
              latexMath: '\\delta Q = 0 \\implies \\nu C_V\\,dT + P\\,dV = 0 \\implies C_V\\frac{dT}{T} + R\\frac{dV}{V} = 0',
              physicalIntuitionTh: 'นี่คือสมการสาเหตุโดยตรง: เมื่อปริมาตรลด ($dV < 0$) อุณหภูมิต้องเพิ่ม ($dT > 0$) เพราะพลังงานงานอัดทั้งหมดถูกอัดเข้าสู่พลังงานจลน์โมเลกุล (รูปที่ 3.1)!',
              mathOperationTh: 'หารตลอดด้วย $\\nu T$ และใช้ $P/(\\nu T) = R/V$',
            },
            {
              stepNumber: 2,
              titleTh: 'ใช้ความสัมพันธ์เมเยอร์ $R/C_V = (C_P - C_V)/C_V = \\gamma - 1$ แล้วอินทิเกรตหา $TV^{\\gamma - 1} = \\text{const}$ และ $PV^\\gamma = \\text{const}$',
              latexMath: '\\frac{dT}{T} + (\\gamma - 1)\\frac{dV}{V} = 0 \\implies \\ln T + (\\gamma - 1)\\ln V = \\text{const} \\implies TV^{\\gamma-1} = \\text{const} \\xrightarrow{T = PV/\\nu R} PV^\\gamma = \\text{const}',
              physicalIntuitionTh: 'ในรูปตัวแปร $(T, P)$ สามารถแทน $V = \\nu RT/P$ ได้รูปแบบที่สามคือ $T^\\gamma P^{1-\\gamma} = \\text{const}$ ใช้บ่อยมากในโจทย์ก้อนเมฆและชั้นบรรยากาศ!',
              mathOperationTh: 'อินทิเกรตทีละพจน์แล้วปลดลอการิทึมธรรมชาติ',
              isCrucialLeap: true,
            },
            {
              stepNumber: 3,
              titleTh: 'คำนวณงานอะเดียแบติก $W_{\\text{ad}} = \\int P\\,dV$ ได้ 2 วิธีที่ให้คำตอบตรงกันเป๊ะ',
              latexMath: 'W_{\\text{ad}} = -\\Delta U = -\\nu C_V(T_2 - T_1) = \\frac{\\nu R(T_1 - T_2)}{\\gamma - 1} = \\frac{P_1 V_1 - P_2 V_2}{\\gamma - 1}',
              physicalIntuitionTh: 'ทั้งการอินทิเกรต $\\int KV^{-\\gamma}\\,dV$ และการใช้ $W = -\\Delta U$ (เพราะ $Q=0$) ให้สูตรเดียวกันเป๊ะ แต่การใช้ $W = -\\Delta U$ เร็วกว่าและลดความผิดพลาด!',
              mathOperationTh: 'แทน $C_V = \\frac{R}{\\gamma - 1}$ และ $\\nu RT = PV$',
            },
            {
              stepNumber: 4,
              titleTh: 'การพิสูจน์เชิงเรขาคณิตบนกราฟ $P$–$V$: พิสูจน์ว่าเส้นอะเดียแบติกชันกว่าเส้นไอโซเทอร์มอล $\\gamma$ เท่า',
              latexMath: '\\left.\\frac{dP}{dV}\\right|_{\\text{iso}} = -\\frac{P}{V}, \\qquad \\left.\\frac{dP}{dV}\\right|_{\\text{ad}} = -\\gamma\\frac{P}{V} \\implies \\frac{(dP/dV)_{\\text{ad}}}{(dP/dV)_{\\text{iso}}} = \\gamma > 1',
              physicalIntuitionTh: 'ดูรูปที่ 3.2: บนกระบวนการเส้นตรง $P = P_0 - \\alpha V$ จุดสัมผัสเส้นอะเดียแบติกคือจุดที่ $-\\alpha = -\\gamma P/V$ ซึ่งแบ่งช่วงดูดความร้อน ($\\delta Q > 0$) และคายความร้อน ($\\delta Q < 0$) ออกจากกัน!',
              mathOperationTh: 'ดิฟ $\\ln P + \\gamma\\ln V = \\text{const}$ เทียบกับ $\\ln P + \\ln V = \\text{const}$',
            },
          ],
          finalResultLatex: 'PV^\\gamma = \\text{const}, \\quad TV^{\\gamma-1} = \\text{const}, \\quad W_{\\text{ad}} = \\frac{P_1V_1 - P_2V_2}{\\gamma - 1}, \\quad \\frac{(dP/dV)_{\\text{ad}}}{(dP/dV)_{\\text{iso}}} = \\gamma',
          takeawayTh: 'เมื่อเข้าใจทั้ง 4 ขั้นตอนนี้ (กลไกโมเลกุล → แคลคูลัส $\\delta Q=0$ → งาน $W_{\\text{ad}}$ → ความชันกราฟ $\\gamma$ เท่า) จะสามารถแก้ได้ทั้งวัฏจักรคาร์โนต์ ออตโต ดีเซล คลื่นเสียง และบรรยากาศอะเดียแบติกใน TPhO!',
        },
        {
          id: 'deriv-tpho-polytropic-heat-capacity',
          topicId: 'tpho-thermodynamics-statmech',
          titleTh: 'การพิสูจน์ความจุความร้อนโมลาร์โพลีโทรปิก $C_n = C_V + \\frac{R}{1-n}$ สำหรับกระบวนการทั่วไป $PV^n = \\text{const}$',
          objectiveTh: 'ขยายวิธีพิสูจน์อะเดียแบติกสู่กระบวนการโพลีโทรปิก $PV^n = \\text{const}$ ใดๆ ของแก๊สอุดมคติ 1 โมล เพื่อหาความจุความร้อนและงานในสูตรเดียว',
          proofStyle: 'dual',
          diagramId: 'adiabatic-piston-mechanism',
          diagramCaptionTh: 'กระบวนการโพลีโทรปิก $PV^n = \\text{const}$ คือกรณีทั่วไปที่รวมทั้งไอโซบาริก ไอโซเทอร์มอล และอะเดียแบติกไว้ในสมการเดียว',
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
        'อสมการคลอเซียส เรขาคณิตวัฏจักรคาร์โนต์บน T-S ศักย์ U, H, F, G ความสัมพันธ์แมกซ์เวลล์ทั้ง 4 และการเปลี่ยนวัฏภาค (Blundell Ch. 14, 16, 28, สอวน. อุณหพลศาสตร์ บท 15)',
      readTimeMinutes: 24,
      theoryMarkdownTh: `
ใน **Blundell บทที่ 14, 16, 28** และ **ตำรา สอวน. อุณหพลศาสตร์ บทที่ 15** กฎข้อที่สองของอุณหพลศาสตร์ถูกยกระดับเป็นเครื่องมือคำนวณเชิงวิเคราะห์และเรขาคณิตที่ทรงพลังที่สุดอย่างหนึ่งของฟิสิกส์

### 1. เอนโทรปีและเรขาคณิตวัฏจักรคาร์โนต์บนแผนภาพ $T$–$S$

:::figure[carnot-pv-ts-geometry|peach]
**รูปที่ 3.3 (การพิสูจน์ประสิทธิภาพคาร์โนต์ด้วยเรขาคณิต $T$–$S$):** บนแผนภาพ $P$–$V$ วัฏจักรคาร์โนต์ล้อมด้วยเส้นโค้ง 4 เส้น แต่เมื่อแปลงสู่แผนภาพ $T$–$S$ เส้นไอโซเทอร์มอลกลายเป็นเส้นนอน ($T = \\text{const}$) และเส้นอะเดียแบติกผันกลับได้กลายเป็นเส้นดิ่ง ($S = \\text{const}$) ทำให้เกิด **สี่เหลี่ยมผืนผ้าสมบูรณ์** อ่านคำตอบ $\\eta = \\frac{\\text{พื้นที่สี่เหลี่ยม}}{(T_H)\\Delta S} = \\frac{(T_H - T_C)\\Delta S}{T_H\\Delta S} = 1 - \\frac{T_C}{T_H}$ ได้ในบรรทัดเดียว!
:::

:::formula[(3.2)]
$$dS \\ge \\frac{\\delta Q}{T}, \\qquad \\Delta S_{\\text{ideal}} = \\nu C_V \\ln\\left(\\frac{T_2}{T_1}\\right) + \\nu R \\ln\\left(\\frac{V_2}{V_1}\\right)$$
$$\\frac{dP}{dT} = \\frac{L}{T(V_2 - V_1)} \\xrightarrow{\\text{ideal vapor}} P_{\\text{sat}}(T) = P_0 \\exp\\left[-\\frac{L}{R}\\left(\\frac{1}{T} - \\frac{1}{T_0}\\right)\\right]$$
note: งานสูงสุดจากก้อนความร้อนขนาดจำกัดสองก้อนความจุ $C$ ที่อุณหภูมิ $T_1, T_2$: ตั้ง $\\Delta S_{\\text{total}} = 0 \\implies T_f = \\sqrt{T_1 T_2}$ และ $W_{\\max} = C(\\sqrt{T_1} - \\sqrt{T_2})^2$
:::

### 2. ศักย์อุณหพลศาสตร์ทั้ง 4 และความสัมพันธ์แมกซ์เวลล์ (Blundell Ch. 16)
จากสมการมูลฐาน $dU = T\\,dS - P\\,dV$ ใช้การแปลงเลอจองดร์ (Legendre Transform) สร้างศักย์อีก 3 ตัว:
1. **พลังงานภายใน:** $dU = T\\,dS - P\\,dV \\implies \\left(\\frac{\\partial T}{\\partial V}\\right)_S = -\\left(\\frac{\\partial P}{\\partial S}\\right)_V$
2. **เอนทัลปี ($H = U + PV$):** $dH = T\\,dS + V\\,dP \\implies \\left(\\frac{\\partial T}{\\partial P}\\right)_S = \\left(\\frac{\\partial V}{\\partial S}\\right)_P$
3. **พลังงานอิสระเฮล์มโฮลทซ์ ($F = U - TS$):** $dF = -S\\,dT - P\\,dV \\implies \\left(\\frac{\\partial S}{\\partial V}\\right)_T = \\left(\\frac{\\partial P}{\\partial T}\\right)_V$
4. **พลังงานอิสระกิบส์ ($G = H - TS$):** $dG = -S\\,dT + V\\,dP \\implies \\left(\\frac{\\partial S}{\\partial P}\\right)_T = -\\left(\\frac{\\partial V}{\\partial T}\\right)_P$

### 3. แผนภาพวัฏภาคและสมการคลอเซียส–คลาเปย์รอง (Blundell Ch. 28)

:::figure[clausius-clapeyron-phase|sky]
**รูปที่ 3.4 (เรขาคณิตเส้นแบ่งวัฏภาคบนแผนภาพ $P$–$T$):** ตลอดเส้นสมดุลวัฏภาค พลังงานอิสระกิบส์ต่อโมลเท่ากัน ($g_1 = g_2$) ความชัน $dP/dT = L/(T\\Delta V)$ จึงเป็นบวกสำหรับของเหลว–ไอและของแข็งทั่วไป แต่ **เอียงซ้ายติดลบ** สำหรับน้ำแข็ง–น้ำ เพราะ $v_{\\text{water}} < v_{\\text{ice}}$!
:::

:::remark[ข้อสังเกต TPhO: พลังของแผนภาพ $T$–$S$ และการคำนวณ $\\Delta S$ ในกระบวนการผันกลับไม่ได้]
เนื่องจากเอนโทรปี $S$ เป็น **ฟังก์ชันสถานะ** แม้กระบวนการจริงจะผันกลับไม่ได้ (เช่น การผสมน้ำร้อน–เย็น หรือการขยายตัวอิสระในสุญญากาศ) เรายังคงคำนวณ $\\Delta S_{\\text{sys}}$ ได้โดยเชื่อมสถานะต้น–ปลายด้วยเส้นทางผันกลับได้สมมติใดก็ได้ แล้วค่อยเทียบ $\\Delta S_{\\text{universe}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} > 0$!
:::
      `,
      derivations: [
        {
          id: 'deriv-tpho-clausius-clapeyron',
          topicId: 'tpho-thermodynamics-statmech',
          titleTh: 'การพิสูจน์สมการคลอเซียส–คลาเปย์รองจากเรขาคณิตเส้นแบ่งวัฏภาคและสมดุลพลังงานอิสระกิบส์ (Blundell Ch. 28.2)',
          objectiveTh: 'พิสูจน์ความชัน $\\frac{dP}{dT} = \\frac{L}{T\\Delta V}$ ของเส้นสมดุลวัฏภาค พร้อมประยุกต์หาจุดเดือดบนยอดเขาและเส้นความดันไอ',
          proofStyle: 'dual',
          diagramId: 'clausius-clapeyron-phase',
          diagramCaptionTh: 'เรขาคณิตการขยับ $(dT, dP)$ ตามเส้นแบ่งวัฏภาค $g_1(T,P) = g_2(T,P)$ บนแผนภาพ $P$-$T$',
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

### 1. การแจกแจงแมกซ์เวลล์–โบลต์ซมันน์และอัตราเร็วลักษณะเฉพาะทั้ง 3

:::figure[maxwell-boltzmann-blackbody|mint]
**รูปที่ 3.5 (กราฟการแจกแจงอัตราเร็วแมกซ์เวลล์–โบลต์ซมันน์ที่สองอุณหภูมิ $T_1 < T_2$):** พื้นที่ใต้กราฟทั้งสองเท่ากับ $1$ เสมอ เมื่อเพิ่มอุณหภูมิยอดกราฟจะเตี้ยลงและเลื่อนไปทางขวา พร้อมแสดงตำแหน่งเรียงลำดับ $v_{\\text{mp}} < \\bar{v} < v_{\\text{rms}}$ ชัดเจน (แฟกเตอร์ $v^2$ มาจากพื้นที่ผิวทรงกลม $4\\pi v^2 dv$ ในปริภูมิความเร็ว 3 มิติ!)
:::

:::formula[(3.3)]
$$f(v) = 4\\pi \\left(\\frac{m}{2\\pi k_B T}\\right)^{3/2} v^2 e^{-mv^2 / 2k_B T}, \\qquad \\Phi_{\\text{eff}} = \\frac{1}{4} n \\bar{v} = \\frac{P}{\\sqrt{2\\pi m k_B T}}$$
$$j = \\varepsilon\\sigma T^4, \\qquad u_{\\text{photon}}(T) = aT^4 \\; \\left(P = \\frac{1}{3}u\\right) \\implies VT^3 = \\text{const (Adiabatic)}$$
note: อัตราเร็วลักษณะเฉพาะ: $v_{\\text{mp}} = \\sqrt{\\frac{2k_BT}{m}} < \\bar{v} = \\sqrt{\\frac{8k_BT}{\\pi m}} < v_{\\text{rms}} = \\sqrt{\\frac{3k_BT}{m}}$ และระยะทางอิสระเฉลี่ย $\\ell = \\frac{1}{\\sqrt{2}\\,n\\pi d^2}$
:::

- **ปัจจัยโบลต์ซมันน์และบรรยากาศอุณหภูมิคงที่:** $P(E) \\propto e^{-E/k_B T} \\implies n(z) = n_0 e^{-mgz/k_BT}$
- **แก๊สโฟตอนในโพรงวัตถุดำ (Blundell Ch. 23):** ค่าคงที่ $\\sigma = \\frac{2\\pi^5 k_B^4}{15 h^3 c^2} \\approx 5.67\\times 10^{-8}\\,\\text{W m}^{-2}\\text{K}^{-4}$, $a = 4\\sigma/c$ และกระบวนการอะเดียแบติก $PV^{4/3} = \\text{const} \\iff VT^3 = \\text{const}$ อธิบายการเย็นตัวของรังสีไมโครเวฟพื้นหลัง CMB ในจักรวาล!

:::remark[ข้อสังเกต TPhO สุดฮิต (Cahn & Nadgorny "Hole in Wall"): พลังงานเฉลี่ยของแก๊สที่หนีออกทางรูเข็ม!]
โมเลกุลที่หนีออกทางรูเข็มเล็กกว่าระยะอิสระเฉลี่ย ($d_{\\text{hole}} \\ll \\ell$) มีพลังงานจลน์เฉลี่ยเท่ากับ **$2k_BT$** (ไม่ใช่ $\\frac{3}{2}k_BT$!) เพราะโอกาสที่โมเลกุลจะพุ่งมาเจอรูเข็มแปรผันตรงกับอัตราเร็ว $v$ ของมันเอง (ต้องถ่วงน้ำหนักด้วย $v\\,f(v)$ ทำให้ $\\langle E \\rangle_{\\text{eff}} = \\frac{\\int \\frac{1}{2}mv^2 \\cdot v f(v)\\,dv}{\\int v f(v)\\,dv} = 2k_BT$)!
:::
      `,
      derivations: [
        {
          id: 'deriv-tpho-stefan-boltzmann-thermo',
          topicId: 'tpho-thermodynamics-statmech',
          titleTh: 'การพิสูจน์กฎ $u(T) = aT^4$ และสมการอะเดียแบติก $VT^3 = \\text{const}$ ของแก๊สโฟตอนจากความสัมพันธ์แมกซ์เวลล์ (Blundell Ch. 23.3)',
          objectiveTh: 'ใช้ความดันรังสี $P = u/3$ ร่วมกับความสัมพันธ์แมกซ์เวลล์พิสูจน์ว่าความหนาแน่นพลังงานของวัตถุดำต้องแปรผันตาม $T^4$ โดยไม่ต้องใช้กลศาสตร์ควอนตัม!',
          proofStyle: 'dual',
          diagramId: 'maxwell-boltzmann-blackbody',
          diagramCaptionTh: 'การเชื่อมโยงกลศาสตร์สถิติและอุณหพลศาสตร์ของโพรงรังสีวัตถุดำผ่าน $P = u/3$',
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

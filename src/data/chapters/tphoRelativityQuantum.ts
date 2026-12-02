// src/data/chapters/tphoRelativityQuantum.ts
import { Topic } from '@/types/curriculum';

export const TPHO_RELATIVITY_QUANTUM_TOPIC: Topic = {
  id: 'tpho-relativity-quantum',
  track: 'camp-2-tpho',
  titleTh: '5. สัมพัทธภาพพิเศษ โฟร์เวกเตอร์ และฟิสิกส์ควอนตัม (Special Relativity & Quantum Physics)',
  subtitleTh: 'Lorentz Transforms, Minkowski Invariant, 4-Momentum Collisions, Bohr Atom & Wave Mechanics (Morin Ch. 11–13, K&K Ch. 12–14)',
  iconName: 'Atom',
  colorAccent: '#EC4899',
  descriptionTh:
    'ฟิสิกส์ยุคใหม่ระดับค่าย 2 และ TPhO ตาม David Morin บทที่ 11–13 และ Kleppner & Kolenkow บทที่ 12–14: การแปลงลอเรนตซ์ แผนภาพมิงกอฟสกี ดอปเพลอร์สัมพัทธภาพ โฟร์เวกเตอร์พลังงาน-โมเมนตัม การชนอนุภาคพลังงานสูง คอมป์ตัน อะตอมบอร์ ไฮเซนแบร์ก และบ่อศักย์ควอนตัม',
  lessons: [
    {
      id: 'lesson-tpho-rel-1',
      slug: 'tpho-lorentz-minkowski-doppler',
      topicId: 'tpho-relativity-quantum',
      order: 1,
      titleTh: '5.1 การแปลงลอเรนตซ์ อินแวเรียนต์กาลอวกาศ ดอปเพลอร์สัมพัทธภาพ และแรพิดิตี',
      summaryTh:
        'สมมติฐานไอน์สไตน์ การแปลงลอเรนตซ์ การยืดเวลา-หดความยาว ความพร้อมกันสัมพัทธ์ อินแวเรียนต์ (Δs)² การบวกความเร็ว 2 มิติ และแรพิดิตี (Morin Ch. 11, K&K Ch. 12)',
      readTimeMinutes: 23,
      theoryMarkdownTh: `
ในข้อสอบ **สอวน. ค่าย 2** และ **TPhO** สัมพัทธภาพพิเศษไม่ได้มีแค่แทนสูตร $\\gamma = 1/\\sqrt{1-v^2/c^2}$ แต่ต้องใช้ **การแปลงลอเรนตซ์เต็มรูป** และ **อินแวเรียนต์กาลอวกาศ** อย่างแม่นยำตามตำรา *David Morin บทที่ 11* และ *Kleppner & Kolenkow บทที่ 12* ใน Google Drive

### 1. การแปลงลอเรนตซ์ (Lorentz Transformations — Morin Sec. 11.4)
ให้กรอบ $S'$ เคลื่อนที่ด้วยความเร็ว $v$ ตามแกน $+x$ เทียบกับกรอบ $S$ ($\beta = v/c$, $\gamma = (1-\beta^2)^{-1/2}$):
$$x' = \\gamma(x - vt), \\qquad ct' = \\gamma(ct - \\beta x), \\qquad y' = y, \\quad z' = z$$
**3 ปรากฏการณ์มูลฐาน (และจุดที่นักเรียนสับสนประจำ!):**
1. **การยืดเวลา (Time Dilation):** $\\Delta t = \\gamma \\Delta\\tau$ (เวลาแท้ $\\Delta\\tau$ วัดโดยนาฬิกาที่อยู่ **ตำแหน่งเดียวกัน** ในกรอบพัก!)
2. **การหดความยาว (Length Contraction):** $L = L_0 / \\gamma$ (ต้องวัดปลายทั้งสอง **พร้อมกันในกรอบที่สังเกต** $\\Delta t = 0$!)
3. **ความไม่พร้อมกัน (Relativity of Simultaneity):** นาฬิกาสองเรือนที่ตั้งตรงกันและห่างกันระยะพัก $L_0$ ในกรอบ $S'$ จะเดิน **ไม่พร้อมกัน** ในกรอบ $S$ โดย **นาฬิกาด้านหลังนำหน้าด้านหน้าอยู่ $v L_0 / c^2$** (*Rear clock ahead!* — Morin Sec. 11.3.1)

### 2. อินแวเรียนต์กาลอวกาศและการบวกความเร็ว (Morin Sec. 11.5–11.6)
ระยะห่างกาลอวกาศ (Spacetime Interval) มีค่าเท่ากันในทุกกรอบเฉื่อย:
$$(\\Delta s)^2 = c^2(\\Delta t)^2 - (\\Delta x)^2 - (\\Delta y)^2 - (\\Delta z)^2 = c^2(\\Delta t')^2 - (\\Delta x')^2 - (\\Delta y')^2 - (\\Delta z')^2$$
- **การบวกความเร็วทั้งแนวขนานและตั้งฉาก:**
  $$u_x = \\frac{u_x' + v}{1 + u_x' v / c^2}, \\qquad u_y = \\frac{u_y'}{\\gamma(1 + u_x' v / c^2)}$$
  > **ระวังกับดัก TPhO!** แม้ความยาวแกน $y$ จะไม่หด ($dy = dy'$) แต่ **ความเร็วแกน $y$ เปลี่ยนแปลง** เพราะเวลา $dt \\neq dt'$! ทำให้เกิดปรากฏการณ์ **การคลาดของแสง (Relativistic Aberration)**!

### 3. ปรากฏการณ์ดอปเพลอร์สัมพัทธภาพและแรพิดิตี (Rapidity — Morin Sec. 11.8–11.9)
- แหล่งกำเนิดแสงพุ่งเข้าหาผู้สังเกตด้วยอัตราเร็ว $v$: $f_{\\text{obs}} = f_0 \\sqrt{\\frac{1+\\beta}{1-\\beta}}$ (และกรณีทำมุม $\\theta$ ในกรอบผู้สังเกต: $f_{\\text{obs}} = \\frac{f_0}{\\gamma(1 - \\beta\\cos\\theta)}$ — มี **Transverse Doppler Effect** $f = f_0/\\gamma$ แม้ที่ $\\theta = 90^\\circ$!)
- **แรพิดิตี $\\phi$:** นิยาม $\\tanh\\phi \\equiv \\beta = v/c \\implies \\gamma = \\cosh\\phi, \\; \\gamma\\beta = \\sinh\\phi$
  การบวกความเร็วแนวเส้นตรงกลายเป็นแค่การบวกธรรมดา: $\\phi_{\\text{tot}} = \\phi_1 + \\phi_2$!
      `,
      derivations: [
        {
          id: 'deriv-tpho-relativistic-doppler',
          topicId: 'tpho-relativity-quantum',
          titleTh: 'การพิสูจน์ปรากฏการณ์ดอปเพลอร์เชิงสัมพัทธภาพทุกมุม $\\theta$ (รวม Transverse Doppler Effect)',
          objectiveTh: 'รวมผลของการยืดเวลาและระยะทางที่แสงเดินทางเพื่อพิสูจน์ $f_{\\text{obs}} = \\frac{f_0}{\\gamma(1 - \\beta\\cos\\theta)}$ ตาม Morin Sec. 11.8 และ K&K Sec. 12.10',
          startingAssumptions: [
            {
              id: 'asm-dopp-1',
              descriptionTh: 'แหล่งกำเนิดแสงปล่อยสันคลื่นทุกๆ คาบเวลาแท้ $T_0 = 1/f_0$ ขณะเคลื่อนที่ด้วยความเร็ว $v = \\beta c$ ทำมุม $\\theta$ กับแนวสายตาที่พุ่งเข้าหาผู้สังเกต',
              significanceTh: 'ในกรอบผู้สังเกต ช่วงเวลาระหว่างการปล่อยสันคลื่นสองลูกยืดออกเป็น $\\Delta t_e = \\gamma T_0$',
            },
          ],
          steps: [
            {
              stepNumber: 1,
              titleTh: 'คำนวณเวลาที่ปล่อยสันคลื่นลูกที่ 2 ในกรอบผู้สังเกต (Time Dilation)',
              latexMath: '\\Delta t_{\\text{emit}} = \\gamma T_0 = \\frac{\\gamma}{f_0}',
              physicalIntuitionTh: 'นาฬิกาบนแหล่งกำเนิดแสงเดินช้าลงในสายตาผู้สังเกต จึงปล่อยสันคลื่นห่างกันมากขึ้น $\\gamma$ เท่า',
              mathOperationTh: 'ใช้การยืดเวลา $\\Delta t = \\gamma\\Delta\\tau$',
            },
            {
              stepNumber: 2,
              titleTh: 'หักลบระยะทางที่แหล่งกำเนิดขยับเข้าใกล้ผู้สังเกตในช่วงเวลา $\\Delta t_{\\text{emit}}$',
              latexMath: '\\Delta t_{\\text{obs}} = \\Delta t_{\\text{emit}} - \\frac{v\\cos\\theta\\,\\Delta t_{\\text{emit}}}{c} = \\gamma T_0 (1 - \\beta\\cos\\theta)',
              physicalIntuitionTh: 'สันคลื่นลูกที่ 2 ถูกปล่อยใกล้ผู้สังเกตขึ้นเป็นระยะ $v\\cos\\theta\\,\\Delta t_{\\text{emit}}$ จึงลดเวลาเดินทางของแสงลง $(v/c)\\cos\\theta\\,\\Delta t_{\\text{emit}}$',
              mathOperationTh: 'ใช้ระยะทางที่ลดลงหารด้วยอัตราเร็วแสง $c$',
              isCrucialLeap: true,
            },
            {
              stepNumber: 3,
              titleTh: 'กลับเศษเป็นส่วนเพื่อหาความถี่ที่สังเกตได้ $f_{\\text{obs}} = 1/\\Delta t_{\\text{obs}}$',
              latexMath: 'f_{\\text{obs}} = \\frac{f_0}{\\gamma(1 - \\beta\\cos\\theta)} \\xrightarrow{\\theta = 0} f_0\\sqrt{\\frac{1+\\beta}{1-\\beta}}, \\quad \\xrightarrow{\\theta = \\pi/2} \\frac{f_0}{\\gamma}',
              physicalIntuitionTh: 'ที่มุมตั้งฉาก $\\theta = 90^\\circ$ ดอปเพลอร์คลาสสิกเป็นศูนย์ แต่สัมพัทธภาพยังมี Redshift $f_0/\\gamma$ จากการยืดเวลาล้วนๆ!',
              mathOperationTh: 'แทน $\\gamma = 1/\\sqrt{1-\\beta^2}$ เมื่อ $\\cos\\theta = 1$',
            },
          ],
          finalResultLatex: 'f_{\\text{obs}} = \\frac{f_0}{\\gamma(1 - \\beta\\cos\\theta)}',
          takeawayTh: 'สูตรนี้สามารถพิสูจน์ซ้ำใน 2 บรรทัดด้วยโฟร์เวกเตอร์คลื่น $k^\\mu = (\\omega/c, \\vec{k})$ ซึ่งสอดคล้องกับ $E = \\hbar\\omega$ ของโฟตอนพอดี!',
        },
      ],
      relatedProblemIds: ['prob-tpho-relativity-doppler-mirror'],
    },
    {
      id: 'lesson-tpho-rel-2',
      slug: 'tpho-four-vectors-collisions',
      topicId: 'tpho-relativity-quantum',
      order: 2,
      titleTh: '5.2 พลศาสตร์สัมพัทธภาพ โฟร์เวกเตอร์พลังงาน–โมเมนตัม และการชนอนุภาคพลังงานสูง',
      summaryTh:
        'โฟร์เวกเตอร์ P^μ = (E/c, p) อินแวเรียนต์ E² - (pc)² = (mc²)² การคำนวณพลังงานขีดเริ่ม (Threshold Energy) การสลายตัวของอนุภาค และการกระเจิงคอมป์ตัน (Morin Ch. 12–13, K&K Ch. 13–14)',
      readTimeMinutes: 25,
      theoryMarkdownTh: `
อาวุธลับที่ทำให้โจทย์การชนอนุภาคพลังงานสูงใน **TPhO** กลายเป็นพีชคณิต 3 บรรทัดคือ **โฟร์เวกเตอร์พลังงาน–โมเมนตัม (Energy–Momentum 4-Vector)** จาก *David Morin บทที่ 12–13* และ *Kleppner & Kolenkow บทที่ 13–14*!

### 1. โฟร์เวกเตอร์ $P^\\mu$ และผลคูณภายในแบบมิงกอฟสกี
สำหรับอนุภาคมวลนิ่ง $m$ ที่มีความเร็ว $\\vec{v}$:
$$E = \\gamma m c^2, \\qquad \\vec{p} = \\gamma m \\vec{v}, \\qquad \\vec{v} = \\frac{\\vec{p}c^2}{E}$$
นิยามโฟร์เวกเตอร์ $P^\\mu = (E/c,\\, \\vec{p})$ โดยมีผลคูณภายในอินแวเรียนต์ (เท่ากันในทุกกรอบเฉื่อย!):
$$P_1 \\cdot P_2 \\equiv \\frac{E_1 E_2}{c^2} - \\vec{p}_1\\cdot\\vec{p}_2, \\qquad P^2 = P\\cdot P = \\left(\\frac{E}{c}\\right)^2 - p^2 = m^2 c^2$$
- สำหรับ **โฟตอน ($m = 0$):** $E = pc$ และ $P_{\\gamma}^2 = 0$ (Null 4-vector)

### 2. กฎการอนุรักษ์โฟร์โมเมนตัม $P_{\\text{initial}}^\\mu = P_{\\text{final}}^\\mu$
**กฎทองของ Morin Ch. 13 สำหรับข้อสอบ TPhO:**
> อย่ารีบแตกองค์ประกอบ $x, y$ หรือแปลงลอเรนตซ์ทีละตัว! ให้ **ย้ายโฟร์เวกเตอร์ของอนุภาคที่ไม่รู้มุม/ความเร็วไปไว้ข้างเดียวแล้ว "ยกกำลังสอง" (Square both sides)** — ผลคูณ $P_{\\text{unknown}}^2 = m^2c^2$ จะตัดตัวแปรที่ไม่ทราบค่าหายไปทันที!

### 3. พลังงานขีดเริ่ม (Threshold Energy) — เทคนิคกรอบ Lab vs กรอบ CM
ต้องการชนอนุภาค A พุ่งเข้าชนอนุภาค B ที่อยู่นิ่งเพื่อสร้างอนุภาคใหม่รวมมวล $M_{\\text{tot}}$ ให้คำนวณอินแวเรียนต์ $(P_A + P_B)^2$ ในสองกรอบแล้วจับเท่ากัน:
- ในกรอบ Lab: $(P_A + P_B)^2 c^2 = m_A^2 c^4 + m_B^2 c^4 + 2 E_A m_B c^2$
- ในกรอบ CM (ที่ขีดเริ่ม อนุภาคใหม่ทั้งหมดหยุดนิ่งในกรอบ CM!): $(P_{\\text{final}})^2 c^2 = M_{\\text{tot}}^2 c^4$
จับเท่ากันได้พลังงานขีดเริ่มทันทีในบรรทัดเดียว:
$$E_{A,\\text{th}} = \\frac{M_{\\text{tot}}^2 - m_A^2 - m_B^2}{2 m_B} c^2$$
      `,
      derivations: [
        {
          id: 'deriv-tpho-compton-4vector',
          topicId: 'tpho-relativity-quantum',
          titleTh: 'การพิสูจน์การกระเจิงคอมป์ตัน $\\Delta\\lambda = \\frac{h}{m_e c}(1 - \\cos\\theta)$ ใน 3 บรรทัดด้วยโฟร์เวกเตอร์ (Morin Ch. 13)',
          objectiveTh: 'แสดงพลังของโฟร์เวกเตอร์ $P^\\mu$ ในการตัดโมเมนตัมของอิเล็กตรอนที่กระเด็นออกไปโดยไม่ต้องแก้ระบบสมการตรีโกณมิติยุ่งเหยิง',
          startingAssumptions: [
            {
              id: 'asm-comp-1',
              descriptionTh: 'โฟตอน $P_\\gamma = (E/c, \\vec{p})$ ชนอิเล็กตรอนอยู่นิ่ง $P_e = (m_ec, \\vec{0})$ กระเจิงเป็นโฟตอน $P_\\gamma\'$ ทำมุม $\\theta$ และอิเล็กตรอน $P_e\'$',
              significanceTh: 'โฟร์โมเมนตัมอนุรักษ์: $P_\\gamma + P_e = P_\\gamma\' + P_e\'$',
            },
          ],
          steps: [
            {
              stepNumber: 1,
              titleTh: 'ย้ายโฟร์เวกเตอร์อิเล็กตรอนหลังชน $P_e\'$ (ที่ไม่ทราบมุม) ไว้ข้างขวาคนเดียวแล้วยกกำลังสอง',
              latexMath: 'P_e\' = P_\\gamma + P_e - P_\\gamma\' \\implies (P_e\')^2 = (P_\\gamma - P_\\gamma\' + P_e)^2',
              physicalIntuitionTh: 'การแยก $P_e\'$ ไว้ข้างเดียวทำให้ $(P_e\')^2 = m_e^2 c^2$ ซึ่งตัดกับ $P_e^2 = m_e^2 c^2$ ทันที!',
              mathOperationTh: 'ยกกำลังสองแบบมิงกอฟสกีทั้งสองข้าง',
              isCrucialLeap: true,
            },
            {
              stepNumber: 2,
              titleTh: 'กระจายผลคูณภายในโดยใช้ $P_\\gamma^2 = (P_\\gamma\')^2 = 0$ และ $(P_e\')^2 = P_e^2 = m_e^2 c^2$',
              latexMath: 'm_e^2 c^2 = 0 + 0 + m_e^2 c^2 - 2(P_\\gamma \\cdot P_\\gamma\') + 2 P_e \\cdot (P_\\gamma - P_\\gamma\')',
              physicalIntuitionTh: 'เหลือเพียง 2 พจน์ง่ายๆ ที่ขึ้นกับพลังงานโฟตอน $E, E\'$ และมุมกระเจิง $\\theta$ เท่านั้น!',
              mathOperationTh: 'แทน $P_\\gamma\\cdot P_\\gamma\' = \\frac{EE\'}{c^2}(1-\\cos\\theta)$ และ $P_e\\cdot(P_\\gamma - P_\\gamma\') = m_e(E - E\')$',
            },
            {
              stepNumber: 3,
              titleTh: 'จัดรูปหารด้วย $EE\'$ แล้วแทน $E = hc/\\lambda$',
              latexMath: 'm_e c^2 (E - E\') = EE\'(1 - \\cos\\theta) \\implies \\frac{1}{E\'} - \\frac{1}{E} = \\frac{1 - \\cos\\theta}{m_e c^2} \\implies \\lambda\' - \\lambda = \\frac{h}{m_e c}(1 - \\cos\\theta)',
              physicalIntuitionTh: 'ได้ความยาวคลื่นคอมป์ตัน $\\lambda_C = h/(m_e c) \\approx 2.43\\times 10^{-12}\\,\\text{m}$ โดยไม่เคยต้องแตะมุมกระเด็นของอิเล็กตรอนเลย!',
              mathOperationTh: 'แทน $\\lambda = hc/E$',
            },
          ],
          finalResultLatex: '\\Delta\\lambda = \\lambda\' - \\lambda = \\frac{h}{m_e c}(1 - \\cos\\theta)',
          takeawayTh: 'วิธี "ย้ายตัวไม่รู้ไว้ข้างเดียวแล้วยกกำลังสอง" ใช้แก้โจทย์ TPhO ได้ทุกข้อทั้งการผลิตคู่ (Pair Production), การสลายตัวของไพออน $\\pi^0 \\to 2\\gamma$, และการชนโปรตอนสร้างแอนติโปรตอน ($K_{\\text{th}} = 6m_p c^2$)!',
        },
      ],
      relatedProblemIds: ['prob-tpho-antiproton-threshold', 'prob-tpho-compton-recoil-electron'],
    },
    {
      id: 'lesson-tpho-rel-3',
      slug: 'tpho-quantum-bohr-wavefunctions',
      topicId: 'tpho-relativity-quantum',
      order: 3,
      titleTh: '5.3 ฟิสิกส์ควอนตัมเบื้องต้น: อะตอมบอร์ เดอบรอยล์ หลักความไม่แน่นอน และบ่อศักย์ 1 มิติ',
      summaryTh:
        'คลื่นสสารเดอบรอยล์ แบบจำลองบอร์พร้อมการแก้มวลลดทอน (Reduced Mass) การประเมินพลังงานสถานะพื้นด้วยไฮเซนแบร์ก สมการชเรอดิงเงอร์ในบ่อศักย์อนันต์ และการทะลุกำแพงศักย์',
      readTimeMinutes: 20,
      theoryMarkdownTh: `
ในขอบเขต **TPhO / IPhO Syllabus หมวด Quantum Physics** ข้อสอบจะไม่ให้แก้สมการชเรอดิงเงอร์ 3 มิติซับซ้อน แต่จะเน้น **ความเข้าใจเชิงกายภาพของคลื่นสสาร การควอนไทซ์ หลักความไม่แน่นอน และผลของมวลลดทอน**

### 1. คลื่นสสารเดอบรอยล์และแบบจำลองอะตอมบอร์ (พร้อมมวลลดทอน!)
- ความยาวคลื่นเดอบรอยล์: $\\lambda = \\frac{h}{p}$ (สำหรับอนุภาคสัมพัทธภาพใช้ $p = \\frac{1}{c}\\sqrt{K^2 + 2Kmc^2}$!)
- เงื่อนไขคลื่นนิ่งรอบวงโคจรบอร์ $2\\pi r = n\\lambda \\iff L = n\\hbar$ นำไปสู่รัศมีและพลังงานของอะตอมคล้ายไฮโดรเจนประจุนิวเคลียส $Ze$:
  $$r_n = \\frac{n^2}{Z}\\left(\\frac{4\\pi\\varepsilon_0\\hbar^2}{\\mu e^2}\\right) = \\frac{n^2 a_0}{Z}\\left(\\frac{m_e}{\\mu}\\right), \\qquad E_n = -\\frac{Z^2}{n^2}\\left(\\frac{\\mu}{m_e}\\right)(13.6\\,\\text{eV})$$
  > **กับดัก TPhO สุดฮิต!** สำหรับ **โพซิโทรเนียม (Positronium: $e^- + e^+$)** มวลลดทอนคือ $\\mu = \\frac{m_e}{2}$ ทำให้พลังงานยึดเหนี่ยวลดลงเหลือ **ครึ่งหนึ่ง** ($-6.8\\,\\text{eV}$) และรัศมีขยายเป็น **สองเท่า**! และสำหรับ **อะตอมมิวออน (Muonic Hydrogen)** ที่ $\\mu \\approx 186\\,m_e$ รัศมีจะหดลงเกือบ 200 เท่า!

### 2. การประเมินพลังงานสถานะพื้นด้วยหลักความไม่แน่นอนไฮเซนแบร์ก
$$\\Delta x \\cdot \\Delta p \\ge \\frac{\\hbar}{2}$$
สามารถประเมินขนาดและพลังงานสถานะพื้นของระบบควอนตัมใดๆ ได้ทันทีโดยแทน $p \\sim \\hbar / r$ ลงใน $E(r) = \\frac{p^2}{2m} + U(r)$ แล้วหาจุดต่ำสุด $\\frac{dE}{dr} = 0$! (เช่น อะตอมไฮโดรเจน, ตัวสั่นฮาร์มอนิก, หรือนิวตรอนเด้งในสนามโน้มถ่วง $U = mgz$!)

### 3. สมการชเรอดิงเงอร์ไม่ขึ้นกับเวลา (1D Infinite Well & Barrier Tunneling)
$$-\\frac{\\hbar^2}{2m}\\frac{d^2\\psi}{dx^2} + U(x)\\psi(x) = E\\psi(x)$$
- **บ่อศักย์อนันต์กว้าง $L$:** $\\psi_n(x) = \\sqrt{\\frac{2}{L}}\\sin\\left(\\frac{n\\pi x}{L}\\right)$, $E_n = \\frac{n^2 h^2}{8mL^2} = \\frac{n^2\\pi^2\\hbar^2}{2mL^2}$
- **การทะลุกำแพงศักย์สี่เหลี่ยมสูง $U_0 > E$ กว้าง $a$ (WKB/Approximate):** ความน่าจะเป็นการทะลุผ่าน $T \\propto e^{-2\\kappa a}$ เมื่อ $\\kappa = \\frac{\\sqrt{2m(U_0 - E)}}{\\hbar}$
      `,
      derivations: [
        {
          id: 'deriv-tpho-heisenberg-ground-state',
          topicId: 'tpho-relativity-quantum',
          titleTh: 'การประเมินพลังงานสถานะพื้นของอะตอมไฮโดรเจนและอนุภาคในสนามโน้มถ่วงด้วยหลักความไม่แน่นอน',
          objectiveTh: 'ใช้ $\\Delta x \\Delta p \\sim \\hbar$ หาสเกลความยาวและพลังงานต่ำสุดของระบบควอนตัมได้อย่างแม่นยำโดยไม่ต้องแก้สมการเชิงอนุพันธ์',
          startingAssumptions: [
            {
              id: 'asm-heis-1',
              descriptionTh: 'อิเล็กตรอนถูกกักในบริเวณรัศมี $r$ ทำให้ความไม่แน่นอนโมเมนตัมมีขนาด $p \\sim \\hbar/r$',
              significanceTh: 'เกิดการแข่งขันระหว่างพลังงานจลน์กักขัง ($\\propto +1/r^2$) กับพลังงานศักย์ดึงดูด ($\\propto -1/r$)',
            },
          ],
          steps: [
            {
              stepNumber: 1,
              titleTh: 'เขียนพลังงานรวมโดยประมาณในรูปของรัศมี $r$',
              latexMath: 'E(r) \\approx \\frac{p^2}{2m_e} - \\frac{e^2}{4\\pi\\varepsilon_0 r} \\approx \\frac{\\hbar^2}{2m_e r^2} - \\frac{e^2}{4\\pi\\varepsilon_0 r}',
              physicalIntuitionTh: 'ถ้าบีบอิเล็กตรอนเข้าใกล้นิวเคลียสมากเกินไป ($r \\to 0$) พลังงานจลน์จากไฮเซนแบร์กจะพุ่งเป็น $+\\infty$ ป้องกันไม่ให้อะตอมยุบตัว!',
              mathOperationTh: 'แทน $p \\approx \\hbar/r$',
            },
            {
              stepNumber: 2,
              titleTh: 'หาค่ารัศมีสมดุล $r_0$ จาก $\\frac{dE}{dr} = 0$',
              latexMath: '\\frac{dE}{dr} = -\\frac{\\hbar^2}{m_e r_0^3} + \\frac{e^2}{4\\pi\\varepsilon_0 r_0^2} = 0 \\implies r_0 = \\frac{4\\pi\\varepsilon_0\\hbar^2}{m_e e^2} = a_0',
              physicalIntuitionTh: 'ได้ **รัศมีบอร์ $a_0 \\approx 0.529\\,\\text{\\AA}$** ออกมาตรงเป๊ะทุกค่าคงที่!',
              mathOperationTh: 'แก้สมการอนุพันธ์เท่ากับศูนย์',
              isCrucialLeap: true,
            },
            {
              stepNumber: 3,
              titleTh: 'แทนกลับเพื่อหาพลังงานสถานะพื้น $E_{\\min}$',
              latexMath: 'E_{\\min} = \\frac{\\hbar^2}{2m_e a_0^2} - \\frac{e^2}{4\\pi\\varepsilon_0 a_0} = -\\frac{e^2}{8\\pi\\varepsilon_0 a_0} = -13.6\\,\\text{eV}',
              physicalIntuitionTh: 'ตรงกับคำตอบแท้จริงของสมการชเรอดิงเงอร์ 3 มิติ และสอดคล้องกับทฤษฎีบทวิเรียล ($\\langle T \\rangle = -\\frac{1}{2}\\langle U \\rangle$)!',
              mathOperationTh: 'แทน $a_0$ กลับลงใน $E(r_0)$',
            },
          ],
          finalResultLatex: 'r_0 = a_0 = \\frac{4\\pi\\varepsilon_0\\hbar^2}{m_e e^2}, \\qquad E_0 = -\\frac{m_e e^4}{32\\pi^2\\varepsilon_0^2\\hbar^2} = -13.6\\,\\text{eV}',
          takeawayTh: 'เทคนิคไฮเซนแบร์กนี้คืออาวุธเอกสำหรับโจทย์ประมาณค่าควอนตัมใน TPhO (เช่น ความสูงสถานะพื้นของนิวตรอนที่เด้งบนกระจก $z_0 \\sim (\\hbar^2/m^2g)^{1/3}$)!',
        },
      ],
      relatedProblemIds: ['prob-tpho-positronium-recoil-photon'],
    },
  ],
};

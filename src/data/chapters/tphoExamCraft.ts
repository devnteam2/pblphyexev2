// src/data/chapters/tphoExamCraft.ts
import { Topic } from '@/types/curriculum';

export const TPHO_EXAM_CRAFT_TOPIC: Topic = {
  id: 'tpho-experimental-exam-craft',
  track: 'camp-2-tpho',
  titleTh: '6. โครงสร้างข้อสอบจริง TPhO & ปฏิบัติการวิเคราะห์ข้อมูล (Exam Craft & Experimental Lab)',
  subtitleTh: 'TPhO 2568 Format, Tonsonphysics Archive Patterns, Morin Ch. 1 Limits/Scaling, Linearization & Least-Squares Error Analysis',
  iconName: 'FlaskConical',
  colorAccent: '#10B981',
  descriptionTh:
    'คู่มือพิชิตสนามสอบจริงปลายค่าย 2 และ TPhO (อ้างอิงธรรมนูญ TPhO 2568, คลังข้อสอบ Tonsonphysics ครั้งที่ 2–25 และ Morin บทที่ 1): โครงสร้างคะแนน 30:20, วิธีตรวจสอบลิมิตและมิติ, การแปลงกราฟเส้นตรง (Linearization), ถดถอยเชิงเส้น และการคำนวณความคลาดเคลื่อนของความชัน',
  lessons: [
    {
      id: 'lesson-tpho-exam-1',
      slug: 'tpho-exam-blueprint-tonson',
      topicId: 'tpho-experimental-exam-craft',
      order: 1,
      titleTh: '6.1 พิมพ์เขียวสนามสอบปลายค่าย 2 & TPhO (อ้างอิง Tonsonphysics & Morin Ch. 1)',
      summaryTh:
        'โครงสร้างข้อสอบ TPhO ฉบับปรับปรุง 2568 (ทฤษฎี 4 ชม. 3 ข้อ 30 คะแนน : ปฏิบัติ 4 ชม. 20 คะแนน), รูปแบบโจทย์หลายชั้นจากคลัง Tonsonphysics และกลยุทธ์ตรวจสอบคำตอบด้วยมิติและลิมิตแบบ Morin บทที่ 1',
      readTimeMinutes: 18,
      theoryMarkdownTh: `
การจะคว้าเหรียญใน **การแข่งขันฟิสิกส์โอลิมปิกระดับชาติ (TPhO)** และสอบผ่าน **ปลายค่าย 2 ศูนย์ สอวน.** ไม่ได้วัดแค่การจำสูตร แต่ขึ้นอยู่กับ **ยุทธศาสตร์การทำข้อสอบอัตนัยหลายชั้น**

### 1. โครงสร้างข้อสอบจริง (อ้างอิงธรรมนูญ TPhO พ.ศ. 2568 & คลังข้อสอบ Tonsonphysics)
- **ข้อสอบปลายค่าย 2 (เช่น ศูนย์ กทม. บน Tonsonphysics):**
  - ภาคทฤษฎี: ข้อเขียนอัตนัย 5–6 ข้อ (3–4 ชม.) ครอบคลุมกลศาสตร์ขั้นสูง แม่เหล็กไฟฟ้า อุณหพลศาสตร์ คลื่น-แสง และสัมพัทธภาพ ตรวจ **ให้คะแนนย่อยทุกบรรทัด** (Partial Credit)
  - ภาคปฏิบัติ / แล็บแห้ง: 1–2 การทดลอง เน้นจัดรูปกราฟเส้นตรงและคำนวณความคลาดเคลื่อน
- **การแข่งขันฟิสิกส์โอลิมปิกระดับชาติ (TPhO — ฉบับปรับปรุง พ.ศ. 2568):**
  - **ภาคทฤษฎี (30 คะแนน):** เวลา 4 ชั่วโมง มีข้อสอบอัตนัยขนาดใหญ่ **3 ข้อ** (แต่ละข้อแตกเป็นข้อย่อยหลายชั้น A, B, C... มักบูรณาการ 2 สาขาเข้าด้วยกัน เช่น กลศาสตร์+แม่เหล็กไฟฟ้า หรือ อุณหพลศาสตร์+แสง)
  - **ภาคปฏิบัติ (20 คะแนน):** เวลา 4 ชั่วโมง มี 1–2 การทดลองจริง เน้นการออกแบบตารางบันทึกผล การวาดกราฟบนกระดาษกราฟ การหาความชันพร้อมค่าความคลาดเคลื่อน และการตีความทางกายภาพ
  - **สัดส่วนคะแนนรวม 30 : 20** (อันดับ 1–25 ได้รับคัดเลือกเข้าโครงการ สสวท. สู่ APhO / IPhO!)

### 2. อาวุธตรวจคำตอบแบบ David Morin บทที่ 1 (Strategies for Solving Problems)
ทุกครั้งที่ได้สมการคำตอบในข้อย่อยของ TPhO **ห้ามข้ามไปข้อย่อยถัดไปก่อนตรวจ 3 อย่างนี้ (ใช้เวลาแค่ 20 วินาที แต่ช่วยชีวิตได้หลายสิบคะแนน!):**
1. **การวิเคราะห์มิติ (Dimensional Check):** เช็กทุกพจน์ที่บวก/ลบกัน และทุกตัวแปรในฟังก์ชัน $\\sin(\\cdot), \\exp(\\cdot), \\ln(\\cdot)$ ต้อง **ไร้มิติ (Dimensionless)** เสมอ!
2. **การตรวจสอบลิมิต (Limiting Cases — Morin Sec. 1.3):** ลองแทนค่าสุดโต่งที่เรารู้คำตอบอยู่แล้ว เช่น $m/M \\to 0$, $\\theta \\to 0$, $\\theta \\to \\pi/2$, $B \\to 0$, $v/c \\to 0$ (ต้องลดรูปกลับเป็นกลศาสตร์นิวตัน!)
3. **การตรวจสอบสมมาตรและเครื่องหมาย (Symmetry & Sign Check):** หากสลับมวล $m_1 \\leftrightarrow m_2$ คำตอบที่ควรสมมาตรยังคงเดิมไหม? ถ้าเพิ่มแรงเสียดทาน $\\mu$ ความเร่งลดลงจริงไหม?

### 3. เทคนิคเก็บ Partial Credit เต็มระบบใน TPhO
- **เชื่อมข้อย่อยด้วยสัญลักษณ์:** หากทำข้อย่อย (ก) ไม่ได้ **อย่าทิ้งข้อย่อย (ข) และ (ค)!** ให้กำหนดตัวแปรสมมติ (เช่น "สมมติคำตอบข้อ (ก) คือ $v_0$") แล้วทำข้อ (ข)–(ค) ต่อในรูป $v_0$ — กรรมการให้คะแนนเต็มในข้อย่อยหลังทันที!
- **เขียนหลักการตั้งต้นชัดเจนก่อนแทนเลข:** ระบุชัดว่าใช้กฎข้อไหน เช่น *"อนุรักษ์โมเมนตัมเชิงมุมรอบจุดสัมผัส"* หรือ *"กฎฟาราเดย์รอบห่วงปิด"* เพราะคะแนน 40–60% อยู่ในสมการตั้งต้น!
      `,
      derivations: [
        {
          id: 'deriv-tpho-limiting-case-audit',
          topicId: 'tpho-experimental-exam-craft',
          titleTh: 'กรณีศึกษา Morin Sec. 1.3: ใช้ลิมิตตรวจสอบคำตอบหลายตัวแปรเพื่อจับผิดสมการในห้องสอบ TPhO',
          objectiveTh: 'แสดงวิธีตรวจความถูกต้องของคำตอบความเร่งระบบมวลบนลิ่ม $A = \\frac{mg\\sin\\theta\\cos\\theta}{M + m\\sin^2\\theta}$ ด้วย 4 กรณีลิมิตภายใน 30 วินาที',
          startingAssumptions: [
            {
              id: 'asm-lim-1',
              descriptionTh: 'ได้สูตรคำตอบผู้สมัคร $A = \\frac{mg\\sin\\theta\\cos\\theta}{M + m\\sin^2\\theta}$ จากการคำนวณในห้องสอบและต้องการยืนยันก่อนนำไปใช้ต่อ',
              significanceTh: 'หากผ่านลิมิตอิสระ 4 กรณี โอกาสผิดพลาดเชิงพีชคณิตจะเข้าใกล้ศูนย์',
            },
          ],
          steps: [
            {
              stepNumber: 1,
              titleTh: 'ตรวจมิติ (Dimensions)',
              latexMath: '[A] = \\frac{[M][LT^{-2}]\\cdot 1}{[M] + [M]\\cdot 1} = [LT^{-2}] \\quad \\checkmark',
              physicalIntuitionTh: 'ทั้งเศษและส่วนมีมิติมวล $[M]$ ตัดกัน เหลือมิติความเร่ง $[g]$ ถูกต้อง',
              mathOperationTh: 'เช็กพจน์ในตัวส่วน $M$ และ $m\\sin^2\\theta$ มีมิติเดียวกัน',
            },
            {
              stepNumber: 2,
              titleTh: 'ตรวจลิมิตมุม $\\theta \\to 0$ (พื้นราบ) และ $\\theta \\to \\pi/2$ (กำแพงดิ่ง)',
              latexMath: '\\theta \\to 0: \\; A \\to 0, \\qquad \\theta \\to \\frac{\\pi}{2}: \\; \\cos\\theta \\to 0 \\implies A \\to 0 \\quad \\checkmark',
              physicalIntuitionTh: 'ถ้าพื้นราบ มวลไม่ไถล ลิ่มไม่ขยับ ($A=0$); ถ้าหน้าลิ่มตั้งฉาก $90^\\circ$ มวลตกดิ่งอิสระไม่ดันลิ่ม ($A=0$)!',
              mathOperationTh: 'แทน $\\sin 0 = 0$ และ $\\cos(\\pi/2) = 0$',
            },
            {
              stepNumber: 3,
              titleTh: 'ตรวจลิมิตมวล $M \\gg m$ และ $M \\to 0$ (ลิ่มไร้มวล)',
              latexMath: 'M \\gg m: \\; A \\to 0, \\qquad M \\to 0: \\; A \\to \\frac{mg\\sin\\theta\\cos\\theta}{m\\sin^2\\theta} = g\\cot\\theta \\quad \\checkmark',
              physicalIntuitionTh: 'เมื่อลิ่มเบาหวิว ($M \\to 0$) มวล $m$ แทบจะตกดิ่งลงมาด้วยความเร่ง $a_y \\to g$ ลิ่มจึงต้องหลบไปด้านข้างด้วยความเร่ง $A = a_y\\cot\\theta = g\\cot\\theta$ พอดี!',
              mathOperationTh: 'ลิมิต $M \\to 0$ นี่แหละที่จับผิดตัวประกอบ $2$ หรือเครื่องหมายผิดในตัวส่วนได้ดีที่สุด!',
              isCrucialLeap: true,
            },
          ],
          finalResultLatex: 'A\\Big|_{M\\to 0} = g\\cot\\theta, \\quad A\\Big|_{\\theta\\to 0,\\pi/2} = 0, \\quad A\\Big|_{M\\gg m} \\to 0',
          takeawayTh: 'ฝึกใช้ลิมิตสุดโต่งในทุกโจทย์ TPhO — มันคือ "เครื่องตรวจคำตอบในตัว" ที่ใช้งานได้จริงในห้องสอบที่ไม่มีเฉลย!',
        },
      ],
      relatedProblemIds: ['prob-tpho-scaling-dimensional-blast'],
    },
    {
      id: 'lesson-tpho-exam-2',
      slug: 'tpho-experimental-data-uncertainty',
      topicId: 'tpho-experimental-exam-craft',
      order: 2,
      titleTh: '6.2 ภาคปฏิบัติ TPhO (20 คะแนน): การแปลงเส้นตรง Least-Squares และความคลาดเคลื่อนความชัน',
      summaryTh:
        'การแปลงความสัมพันธ์ไม่เชิงเส้นเป็นกราฟเส้นตรง (Log-Log / Semi-Log / ตัวแปรกำลัง) สมการถดถอยเชิงเส้น Least Squares ความคลาดเคลื่อนของความชัน σ_m และจุดตัดแกน σ_c และการรายงานเลขนัยสำคัญ',
      readTimeMinutes: 22,
      theoryMarkdownTh: `
ในสนามสอบ **TPhO ภาคปฏิบัติมีน้ำหนักถึง 40% (20 จาก 50 คะแนน!)** และในปลายค่าย 2 ก็มี **แล็บแห้ง (Data Analysis)** เสมอ นักเรียนจำนวนมากพลาดเหรียญทองไม่ใช่เพราะทำทฤษฎีไม่ได้ แต่เพราะเสียคะแนนกราฟและการวิเคราะห์ความคลาดเคลื่อน!

### 1. เทคนิคการแปลงสมการเป็นเส้นตรง (Linearization — หัวใจของแล็บ TPhO!)
ห้ามลากเส้นโค้งเดาค่าพารามิเตอร์! ต้องจัดรูปสมการทฤษฎีให้อยู่ในรูป $Y = m X + c$ เสมอ:
- **กฎยกกำลัง (Power Law)** $y = A x^p \\implies \\ln y = p \\ln x + \\ln A$ (ความชัน $= p$, จุดตัดแกน $= \\ln A$)
- **การสลายตัวเอกซ์โพเนนเชียล** $V(t) = V_0 e^{-t/\\tau} \\implies \\ln V = -\\frac{1}{\\tau} t + \\ln V_0$
- **ลูกตุ้มกายภาพ / วงแหวนนิวตัน / เลนส์บาง:**
  - เลนส์บาง $\\frac{1}{s} + \\frac{1}{s'} = \\frac{1}{f} \\implies$ พล็อต $\\frac{1}{s'}$ กับ $\\frac{1}{s}$ (หรือพล็อต $s+s'$ เทียบ $s s'$ ได้ความชัน $1/f$!)
  - ลูกตุ้มกายภาพ $T = 2\\pi\\sqrt{\\frac{I_0 + md^2}{mgd}} \\implies$ พล็อต $T^2 d$ กับ $d^2$ จะได้เส้นตรงความชัน $\\frac{4\\pi^2}{g}$ และจุดตัดแกน $\\frac{4\\pi^2 I_0}{mg}$!

### 2. การถดถอยเชิงเส้นแบบกำลังสองน้อยที่สุด (Least Squares Regression)
สำหรับข้อมูล $N$ จุด $(x_i, y_i)$ ที่ฟิตเส้นตรง $y = mx + c$:
$$m = \\frac{N\\sum x_i y_i - (\\sum x_i)(\\sum y_i)}{N\\sum x_i^2 - (\\sum x_i)^2} = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum (x_i - \\bar{x})^2}, \\qquad c = \\bar{y} - m\\bar{x}$$
ความแปรปรวนของค่าคงเหลือ (Residual Variance) และความคลาดเคลื่อนมาตรฐานของความชันและจุดตัดแกน:
$$s_y^2 = \\frac{1}{N - 2}\\sum_{i=1}^{N} (y_i - m x_i - c)^2, \\qquad \\sigma_m = \\frac{s_y}{\\sqrt{\\sum (x_i - \\bar{x})^2}}, \\qquad \\sigma_c = s_y \\sqrt{\\frac{1}{N} + \\frac{\\bar{x}^2}{\\sum (x_i - \\bar{x})^2}}$$

### 3. วิธีหาความคลาดเคลื่อนของความชันด้วยมือบนกระดาษกราฟ (Min–Max / Parallelogram Method)
หากในห้องสอบปฏิบัติไม่มีเวลาคำนวณ Least Squares เต็มรูป ให้ลากเส้นตรงดีที่สุด (Best-Fit Line) ผ่านจุดศูนย์กลางมวล $(\\bar{x}, \\bar{y})$ และลากเส้นชันสุด ($m_{\\max}$) กับเส้นลาดสุด ($m_{\\min}$) ที่ยังผ่านกรอบ Error Bars ส่วนใหญ่:
$$m_{\\text{best}} = \\frac{m_{\\max} + m_{\\min}}{2}, \\qquad \\Delta m = \\frac{m_{\\max} - m_{\\min}}{2}$$

### 4. การถ่ายทอดความคลาดเคลื่อน (Error Propagation) และกฎการปัดเลขนัยสำคัญ
สำหรับฟังก์ชัน $f(x, y)$ ที่ตัวแปรอิสระต่อกัน:
$$\\sigma_f = \\sqrt{\\left(\\frac{\\partial f}{\\partial x}\\sigma_x\\right)^2 + \\left(\\frac{\\partial f}{\\partial y}\\sigma_y\\right)^2}$$
- **กฎทองของการรายงานคำตอบ TPhO:** ปัดค่าความคลาดเคลื่อน $\\sigma_f$ ให้เหลือ **1 เลขนัยสำคัญ** (หรือ 2 ตัวถ้าตัวหน้าเป็นเลข 1 หรือ 2) แล้วปัดค่ากลาง $f$ ให้มี **ตำแหน่งทศนิยมตรงกันเป๊ะ** เช่น $g = 9.78 \\pm 0.06\\,\\text{m/s}^2$ (ห้ามเขียน $9.7834 \\pm 0.06$!)
      `,
      derivations: [
        {
          id: 'deriv-tpho-physical-pendulum-linearize',
          topicId: 'tpho-experimental-exam-craft',
          titleTh: 'การแปลงสมการลูกตุ้มกายภาพเป็นกราฟเส้นตรง $T^2 d$ เทียบ $d^2$ เพื่อหา $g$ และ $I_{\\text{cm}}$ พร้อมกัน',
          objectiveTh: 'แสดงเทคนิค Linearization ระดับ TPhO ภาคปฏิบัติที่สกัดค่าคงที่ทางกายภาพ 2 ตัวจากเส้นตรงเดียวพร้อมสมการถ่ายทอดความคลาดเคลื่อน',
          startingAssumptions: [
            {
              id: 'asm-lin-1',
              descriptionTh: 'วัดคาบแกว่งมุมเล็ก $T$ ของวัตถุแข็งเกร็งมวล $m$ ที่เจาะรูแขวนหลายตำแหน่งห่างจาก CM เป็นระยะ $d$',
              significanceTh: 'ทฤษฎีบทแกนขนานให้ $I = I_{\\text{cm}} + md^2$ ส่งผลให้ $T(d)$ ไม่เป็นเส้นตรง',
            },
          ],
          steps: [
            {
              stepNumber: 1,
              titleTh: 'ยกกำลังสองสมการคาบลูกตุ้มกายภาพและคูณตลอดด้วย $d$',
              latexMath: 'T = 2\\pi\\sqrt{\\frac{I_{\\text{cm}} + md^2}{mgd}} \\implies T^2 d = \\left(\\frac{4\\pi^2}{g}\\right) d^2 + \\frac{4\\pi^2 I_{\\text{cm}}}{mg}',
              physicalIntuitionTh: 'เลือกแกนตั้ง $Y = T^2 d$ และแกนนอน $X = d^2$ จะเปลี่ยนเส้นโค้งรูปตัว U ให้กลายเป็น **เส้นตรงสมบูรณ์แบบ**!',
              mathOperationTh: 'จัดรูปเทียบกับ $Y = m_{\\text{slope}} X + c$',
              isCrucialLeap: true,
            },
            {
              stepNumber: 2,
              titleTh: 'สกัดค่า $g$ และรัศมีไจเรชัน $k^2 = I_{\\text{cm}}/m$ จากความชันและจุดตัดแกน',
              latexMath: 'g = \\frac{4\\pi^2}{m_{\\text{slope}}}, \\qquad k^2 = \\frac{I_{\\text{cm}}}{m} = \\frac{c}{m_{\\text{slope}}}',
              physicalIntuitionTh: 'สังเกตว่าอัตราส่วนจุดตัดแกนต่อความชัน $c/m_{\\text{slope}} = k^2$ ตัดค่า $g$ ออกไปโดยอัตโนมัติ!',
              mathOperationTh: 'เทียบสัมประสิทธิ์ $m_{\\text{slope}} = 4\\pi^2/g$ และ $c = 4\\pi^2 k^2/g$',
            },
            {
              stepNumber: 3,
              titleTh: 'คำนวณความคลาดเคลื่อน $\\sigma_g$ จากความคลาดเคลื่อนความชัน $\\sigma_m$',
              latexMath: '\\frac{\\sigma_g}{g} = \\frac{\\sigma_m}{m_{\\text{slope}}} \\implies \\sigma_g = \\frac{4\\pi^2}{m_{\\text{slope}}^2}\\sigma_m',
              physicalIntuitionTh: 'เพราะ $g \\propto m_{\\text{slope}}^{-1}$ ความคลาดเคลื่อนสัมพัทธ์ของ $g$ จึงเท่ากับความคลาดเคลื่อนสัมพัทธ์ของความชันเป๊ะ!',
              mathOperationTh: 'ใช้ $\\sigma_g = |\\partial g / \\partial m_{\\text{slope}}|\\sigma_m$',
            },
          ],
          finalResultLatex: 'T^2 d = \\left(\\frac{4\\pi^2}{g}\\right)d^2 + \\frac{4\\pi^2 k^2}{g}, \\qquad \\frac{\\sigma_g}{g} = \\frac{\\sigma_m}{m_{\\text{slope}}}',
          takeawayTh: 'กลยุทธ์การเลือกแกน $Y$ และ $X$ เพื่อให้ได้เส้นตรงคือทักษะอันดับหนึ่งที่แยกผู้ได้เหรียญทองใน TPhO ภาคปฏิบัติ!',
        },
      ],
      relatedProblemIds: ['prob-tpho-lab-linearization-pendulum'],
    },
  ],
};

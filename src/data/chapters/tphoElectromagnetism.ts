// src/data/chapters/tphoElectromagnetism.ts
import { Topic } from '@/types/curriculum';

export const TPHO_EM_TOPIC: Topic = {
  id: 'tpho-electromagnetism',
  track: 'camp-2-tpho',
  titleTh: '2. แม่เหล็กไฟฟ้าแคลคูลัสเวกเตอร์ & สมการแมกซ์เวลล์ (Vector Electrodynamics & Maxwell)',
  subtitleTh: 'Method of Images, Dielectrics, Vector Potential, RLC Transients, Maxwell & Poynting (Griffiths Ch. 2–9, Purcell, สอวน. แม่เหล็กไฟฟ้า)',
  iconName: 'Zap',
  colorAccent: '#EAB308',
  descriptionTh:
    'หัวใจของ สอวน. ค่าย 2 และ TPhO ด้านแม่เหล็กไฟฟ้า: กฎเกาส์และวิธีประจุภาพ ความดันไฟฟ้าสถิต ไดอิเล็กทริก กฎบิโอต์-ซาวาร์ตและแอมแปร์ การเคลื่อนที่ในสนามไขว้ E×B ฟาราเดย์ วงจร RLC เชิงซ้อน จนถึงสมการแมกซ์เวลล์และเวกเตอร์พอยน์ติง',
  lessons: [
    {
      id: 'lesson-tpho-em-1',
      slug: 'tpho-electrostatics-images-dielectrics',
      topicId: 'tpho-electromagnetism',
      order: 1,
      titleTh: '2.1 ไฟฟ้าสถิตขั้นสูง วิธีประจุภาพ (Method of Images) ความดันไฟฟ้าสถิต และไดอิเล็กทริก',
      summaryTh:
        'กฎเกาส์เชิงอนุพันธ์และสมการปัวซง วิธีประจุภาพบนระนาบและทรงกลมตัวนำ การคำนวณความดันไฟฟ้าสถิต σ²/2ε₀ และสนาม D, P ประจุผูกพันในไดอิเล็กทริก (Griffiths Ch. 2–4, สอวน. แม่เหล็กไฟฟ้า)',
      readTimeMinutes: 25,
      theoryMarkdownTh: `
ไฟฟ้าสถิตในระดับ **ค่าย 2 และ TPhO** ก้าวข้ามกฎคูลอมบ์ของจุดประจุธรรมดาไปสู่ปัญหา **ตัวนำที่มีประจุเหนี่ยวนำ** และ **วัสดุไดอิเล็กทริก** ตามตำรา *David J. Griffiths — Introduction to Electrodynamics* (บทที่ 2–4), *Purcell* และ *ตำรา สอวน. ฟิสิกส์แม่เหล็กไฟฟ้า* ใน Google Drive

### 1. กฎเกาส์ในรูปอนุพันธ์และทฤษฎีบทความเป็นหนึ่งเดียว (Uniqueness Theorem)
$$\\vec{\\nabla}\\cdot\\vec{E} = \\frac{\\rho}{\\varepsilon_0}, \\qquad \\vec{\\nabla}\\times\\vec{E} = \\vec{0} \\implies \\nabla^2 V = -\\frac{\\rho}{\\varepsilon_0}$$
**ทฤษฎีบทความเป็นหนึ่งเดียว (Griffiths Sec. 3.1.5):** หากเราหาฟังก์ชันศักย์ $V(\\vec{r})$ ที่สอดคล้องสมการปัวซงภายในบริเวณที่สนใจ **และ** สอดคล้องเงื่อนไขขอบ (เช่น $V = 0$ บนผิวตัวนำต่อลงดิน) คำตอบนั้นคือคำตอบที่ถูกต้อง **เพียงหนึ่งเดียวเท่านั้น** ไม่ว่าจะเดามาด้วยวิธีใด!

### 2. วิธีประจุภาพ (The Method of Images — Griffiths Sec. 3.2)
- **ประจุ $q$ สูงระยะ $d$ เหนือระนาบตัวนำอนันต์ต่อลงดิน ($z=0$):**
  วางประจุภาพ $q' = -q$ ที่ตำแหน่ง $(0, 0, -d)$ ศักย์ในครึ่งอวกาศ $z > 0$ คือ:
  $$V(x,y,z) = \\frac{q}{4\\pi\\varepsilon_0}\\left(\\frac{1}{\\sqrt{x^2+y^2+(z-d)^2}} - \\frac{1}{\\sqrt{x^2+y^2+(z+d)^2}}\\right)$$
  - ความหนาแน่นประจุเหนี่ยวนำบนระนาบ: $\\sigma(\\rho) = -\\varepsilon_0\\left.\\frac{\\partial V}{\\partial z}\\right|_{z=0} = -\\frac{qd}{2\\pi(\\rho^2 + d^2)^{3/2}}$
  - แรงดึงดูดเข้าสู่แผ่นตัวนำ: $F = -\\frac{q^2}{16\\pi\\varepsilon_0 d^2}$
  - **ข้อควรระวังระดับ TPhO!** พลังงานของระบบคือ $W = -\\frac{q^2}{16\\pi\\varepsilon_0 d}$ ซึ่งเท่ากับ **ครึ่งหนึ่ง** ของพลังงานคู่ประจุอิสระ $(-\\frac{q^2}{8\\pi\\varepsilon_0 d})$ เพราะสนามไฟฟ้ามีอยู่แค่ครึ่งอวกาศ $z > 0$ เท่านั้น!
- **ประจุ $q$ ห่างจากจุดศูนย์กลางทรงกลมตัวนำรัศมี $R$ ต่อลงดินเป็นระยะ $a > R$:**
  วางประจุภาพ $q' = -\\frac{R}{a}q$ ที่ระยะ $b = \\frac{R^2}{a}$ จากจุดศูนย์กลางบนแนวเส้นเชื่อมเดิม!

### 3. ความดันไฟฟ้าสถิตบนผิวตัวนำ (Electrostatic Pressure — Griffiths Sec. 2.5.3)
บนผิวตัวนำที่มีความหนาแน่นประจุ $\\sigma$ สนามทันทีนอกผิวคือ $E_{\\text{out}} = \\sigma/\\varepsilon_0$ แต่สนามที่กระทำต่อชิ้นประจุเองต้องเป็น **ค่าเฉลี่ยของสนามด้านในและด้านนอก** $E_{\\text{avg}} = \\frac{1}{2}(0 + \\sigma/\\varepsilon_0) = \\frac{\\sigma}{2\\varepsilon_0}$ จึงเกิดความดันผลักออกด้านนอกเสมอ:
$$P_{\\text{elec}} = \\frac{\\sigma^2}{2\\varepsilon_0} = \\frac{1}{2}\\varepsilon_0 E_{\\text{out}}^2$$

### 4. สนามไฟฟ้าในไดอิเล็กทริก ($\\vec{P}, \\vec{D}$ และแรงดูดแผ่นไดอิเล็กทริก — Griffiths Ch. 4)
เมื่อใส่ฉนวนโพลาไรซ์ $\\vec{P}$ จะเกิดประจุผูกพัน $\\sigma_b = \\vec{P}\\cdot\\hat{n}$ และ $\\rho_b = -\\vec{\\nabla}\\cdot\\vec{P}$ นิยามเวกเตอร์การกระจัดไฟฟ้า $\\vec{D} \\equiv \\varepsilon_0\\vec{E} + \\vec{P}$ จะได้กฎเกาส์สำหรับประจุอิสระเท่านั้น:
$$\\oint \\vec{D}\\cdot d\\vec{A} = Q_{f,\\text{enc}}, \\qquad \\vec{D} = \\varepsilon\\vec{E} = \\kappa\\varepsilon_0\\vec{E} \\; (\\text{Linear Dielectric})$$
- **แรงดึงดูดแผ่นไดอิเล็กทริกเข้าในตัวเก็บประจุ:**
  - กรณีต่อแบตเตอรี่คงที่ ($V = \\text{const}$): $F = +\\frac{1}{2}V^2\\frac{dC}{dx}$ (ระวัง! เครื่องหมายบวกเพราะแบตเตอรี่จ่ายงาน $V\\,dQ = 2\\,dU$!)
  - กรณีปลดแบตเตอรี่ ($Q = \\text{const}$): $F = -\\frac{dU}{dx} = -\\frac{d}{dx}\\left(\\frac{Q^2}{2C}\\right) = +\\frac{Q^2}{2C^2}\\frac{dC}{dx}$ (ได้แรงเท่ากันเป๊ะที่ค่า $V$ เดียวกัน!)
      `,
      derivations: [
        {
          id: 'deriv-tpho-image-sphere',
          topicId: 'tpho-electromagnetism',
          titleTh: 'การพิสูจน์ตำแหน่งและขนาดประจุภาพของทรงกลมตัวนำต่อลงดิน (Griffiths Sec. 3.2.4)',
          objectiveTh: 'หาขนาดประจุภาพ $q\'$ และตำแหน่ง $b$ ที่ทำให้ศักย์ไฟฟ้าบนผิวทรงกลมรัศมี $R$ เป็นศูนย์ทุกจุดเมื่อมีจุดประจุ $q$ อยู่ที่ระยะ $a > R$',
          startingAssumptions: [
            {
              id: 'asm-img-1',
              descriptionTh: 'ทรงกลมตัวนำรัศมี $R$ ต่อลงดิน ($V(R,\\theta) = 0$) โดยมีจุดประจุ $q$ อยู่ที่ตำแหน่ง $(0, 0, a)$ บนแกน $z$',
              significanceTh: 'สมมาตรรอบแกน $z$ บังคับให้ประจุภาพ $q\'$ ต้องอยู่บนแกน $z$ ที่ระยะ $b < R$ ภายในทรงกลม',
            },
          ],
          steps: [
            {
              stepNumber: 1,
              titleTh: 'เขียนเงื่อนไขศักย์เป็นศูนย์บนผิวทรงกลม ณ มุม $\\theta$ ใดๆ',
              latexMath: 'V(R,\\theta) = \\frac{1}{4\\pi\\varepsilon_0}\\left(\\frac{q}{\\sqrt{R^2 + a^2 - 2aR\\cos\\theta}} + \\frac{q\'}{\\sqrt{R^2 + b^2 - 2bR\\cos\\theta}}\\right) = 0',
              physicalIntuitionTh: 'เราต้องการให้เทอม $\\cos\\theta$ ตัดกันหมดทุกมุม $\\theta \\in [0, \\pi]$ ซึ่งทำได้ก็ต่อเมื่ออัตราส่วนของรากที่สองเป็นค่าคงที่',
              mathOperationTh: 'ใช้กฎของโคไซน์หาระยะจากจุดบนผิวทรงกลมถึง $q$ และ $q\'$',
            },
            {
              stepNumber: 2,
              titleTh: 'จัดรูปเทียบสัมประสิทธิ์หน้า $1$ และหน้า $\\cos\\theta$ ภายใต้รากที่สอง',
              latexMath: '\\frac{R^2 + a^2 - 2aR\\cos\\theta}{R^2 + b^2 - 2bR\\cos\\theta} = \\left(\\frac{q}{q\'}\\right)^2 = \\text{const} \\implies \\frac{R^2 + a^2}{R^2 + b^2} = \\frac{a}{b}',
              physicalIntuitionTh: 'นี่คือเรขาคณิตของวงกลมอพอลโลเนียส (Circle of Apollonius) ที่ทำให้อัตราส่วนระยะห่างถึงจุดสองจุดคงที่ตลอดผิวทรงกลม!',
              mathOperationTh: 'คูณไขว้แก้สมการ $(R^2 + a^2)b = (R^2 + b^2)a$',
              isCrucialLeap: true,
            },
            {
              stepNumber: 3,
              titleTh: 'แยกตัวประกอบหา $b$ และแทนกลับหา $q\'$',
              latexMath: '(a - b)(ab - R^2) = 0 \\xrightarrow{b < R < a} b = \\frac{R^2}{a}, \\qquad q\' = -q\\sqrt{\\frac{b}{a}} = -\\frac{R}{a}q',
              physicalIntuitionTh: 'หากทรงกลมเป็นตัวนำอิสระเป็นกลาง (ไม่ต่อลงดิน) เพียงวางประจุภาพตัวที่สอง $q\'\' = -q\' = +\\frac{R}{a}q$ ไว้ที่จุดศูนย์กลางทรงกลมเพิ่มอีกหนึ่งตัวเพื่อรักษาประจุสุทธิเป็นศูนย์!',
              mathOperationTh: 'ตรวจคำตอบที่ $a \\to R^+$ จะได้ $b \\to R^-$ และ $q\' \\to -q$ เหมือนระนาบตัวนำ',
            },
          ],
          finalResultLatex: 'b = \\frac{R^2}{a}, \\qquad q\' = -\\frac{R}{a}q',
          takeawayTh: 'ทริกประจุภาพทรงกลม (ทั้งกรณีต่อลงดินและกรณีเป็นกลางอิสระ) เป็นโจทย์แม่เหล็กไฟฟ้ายอดฮิตของค่าย 2 และ TPhO ที่แก้ได้ภายในไม่กี่บรรทัดเมื่อเข้าใจสมการนี้',
        },
      ],
      relatedProblemIds: ['prob-tpho-image-sphere-neutral', 'prob-tpho-dielectric-slab-oscillation'],
    },
    {
      id: 'lesson-tpho-em-2',
      slug: 'tpho-magnetostatics-faraday-circuits',
      topicId: 'tpho-electromagnetism',
      order: 2,
      titleTh: '2.2 แม่เหล็กสถิต สนามไขว้ E×B การเหนี่ยวนำฟาราเดย์ และวงจร RLC เชิงซ้อน',
      summaryTh:
        'กฎบิโอต์-ซาวาร์ตและแอมแปร์ การเคลื่อนที่แบบไซคลอยด์ในสนามไขว้ E×B เวกเตอร์ศักย์แม่เหล็ก A ฟาราเดย์ ตัวเหนี่ยวนำร่วม M และอิมพีแดนซ์เชิงซ้อน (Griffiths Ch. 5 & 7, Purcell Ch. 7–8)',
      readTimeMinutes: 24,
      theoryMarkdownTh: `
สนามสอบ TPhO ชอบผสม **กลศาสตร์ + แม่เหล็กไฟฟ้า** เข้าด้วยกัน เช่น อนุภาคประจุเคลื่อนที่ในสนามไขว้ $\\vec{E}\\times\\vec{B}$, แท่งตัวนำไถลบนรางเอียงต่อตัวเก็บประจุหรือตัวเหนี่ยวนำ, หรือวงจรตัวเหนี่ยวนำคู่ควบที่มีค่าความเหนี่ยวนำร่วม $M$

### 1. กฎบิโอต์–ซาวาร์ต, กฎแอมแปร์ และเวกเตอร์ศักย์ $\\vec{A}$
$$\\vec{B}(\\vec{r}) = \\frac{\\mu_0}{4\\pi}\\int \\frac{I\\,d\\vec{l}'\\times\\hat{\\mathscr{r}}}{\\mathscr{r}^2}, \\qquad \\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}}, \\qquad \\vec{B} = \\vec{\\nabla}\\times\\vec{A}$$
> **สมบัติอันงดงามของ $\\vec{A}$ ใน TPhO:** ฟลักซ์แม่เหล็กผ่านห่วงปิด $\\Phi_B = \\oint \\vec{A}\\cdot d\\vec{l}$ และสนามไฟฟ้าเหนี่ยวนำที่เกิดจากฟลักซ์เปลี่ยนแปลง (เช่น นอกโซลีนอยด์ยาวที่มี $dI/dt$) คือ $\\vec{E}_{\\text{ind}} = -\\frac{\\partial\\vec{A}}{\\partial t}$!

### 2. การเคลื่อนที่ของประจุในสนามไขว้ $\\vec{E} \\perp \\vec{B}$ (Cycloid & $\\vec{E}\\times\\vec{B}$ Drift — Griffiths Ex. 5.2)
อนุภาคประจุ $q$ มวล $m$ ในสนาม $\\vec{E} = E\\hat{j}$ และ $\\vec{B} = B\\hat{k}$ มีสมการลอเรนตซ์ $m\\vec{a} = q(\\vec{E} + \\vec{v}\\times\\vec{B})$
**เคล็ดลับเปลี่ยนกรอบอ้างอิง:** ก้าวเข้าสู่กรอบที่เคลื่อนที่ด้วยความเร็ว **ดริฟต์**:
$$\\vec{v}_d = \\frac{\\vec{E}\\times\\vec{B}}{B^2} = \\frac{E}{B}\\hat{i}$$
ในกรอบนี้สนามไฟฟ้าหายไปเป็นศูนย์ ($\\vec{E}' = \\vec{E} + \\vec{v}_d\\times\\vec{B} = \\vec{0}$) อนุภาคจึงหมุนเป็น **วงกลมสม่ำเสมอ** ด้วยความถี่ไซโคลตรอน $\\omega_c = qB/m$ เมื่อแปลงกลับสู่กรอบห้องแล็บ วิถีจึงเป็น **เส้นโค้งไซคลอยด์ (Cycloid)** ที่เลื่อนไปข้างหน้าด้วยความเร็วเฉลี่ย $E/B$ โดยไม่ขึ้นกับประจุหรือมวล!

### 3. กฎฟาราเดย์ ความเหนี่ยวนำร่วม และพลังงานสนามแม่เหล็ก
$$\\mathcal{E} = -\\frac{d\\Phi_B}{dt}, \\qquad U_B = \\frac{1}{2}L_1 I_1^2 + \\frac{1}{2}L_2 I_2^2 + M I_1 I_2 = \\int \\frac{B^2}{2\\mu_0}\\,dV$$
- **การอนุรักษ์ฟลักซ์ในวงจรตัวนำยิ่งยวด ($R = 0$):** หากห่วงตัวนำมีความต้านทานเป็นศูนย์ กฎฟาราเดย์ให้ $\\frac{d\\Phi_{\\text{total}}}{dt} = 0 \\implies \\Phi_{\\text{ext}} + LI = \\text{const}$ ตลอดเวลา!
- **วิธีอิมพีแดนซ์เชิงซ้อน (Complex Impedance) สำหรับไฟฟ้ากระแสสลับ AC:**
  $$Z_R = R, \\quad Z_L = i\\omega L, \\quad Z_C = \\frac{1}{i\\omega C}, \\quad \\langle P \\rangle = \\frac{1}{2}\\operatorname{Re}(\\tilde{V}\\tilde{I}^*) = I_{\\text{rms}}^2 R$$
      `,
      derivations: [
        {
          id: 'deriv-tpho-flux-conservation-rail',
          topicId: 'tpho-electromagnetism',
          titleTh: 'แท่งตัวนำไถลบนรางไร้ความต้านทานที่ต่อกับตัวเก็บประจุ $C$ — มวลแม่เหล็กประสิทธิผล (Effective Mass)',
          objectiveTh: 'แสดงว่าเมื่อต่อตัวเก็บประจุ $C$ ที่ปลายรางแทนตัวต้านทาน แท่งตัวนำจะไม่ได้ถูกหน่วงจนหยุด แต่จะเคลื่อนที่ด้วยความเร่งคงที่เสมือนมวลเพิ่มขึ้นเป็น $m + B^2 L^2 C$',
          startingAssumptions: [
            {
              id: 'asm-rail-1',
              descriptionTh: 'แท่งตัวนำมวล $m$ ยาว $L$ ไถลไร้แรงเสียดทานบนรางขนานเอียงทำมุม $\\theta$ ในสนามแม่เหล็กตั้งฉากสม่ำเสมอ $B$',
              significanceTh: 'แรงเคลื่อนไฟฟ้าเหนี่ยวนำ $\\mathcal{E} = BLv$ เท่ากับความต่างศักย์คร่อมตัวเก็บประจุ $q/C$ ตลอดเวลาเมื่อ $R \\to 0$',
            },
          ],
          steps: [
            {
              stepNumber: 1,
              titleTh: 'เชื่อมโยงประจุบนตัวเก็บประจุ $q(t)$ กับความเร็วแท่งตัวนำ $v(t)$',
              latexMath: '\\frac{q}{C} = BLv \\implies q = BLCv',
              physicalIntuitionTh: 'เมื่อความเร็ว $v$ เพิ่มขึ้น ประจุที่ต้องไหลเข้าไปอัดในตัวเก็บประจุก็เพิ่มขึ้นเป็นสัดส่วนตรงกับ $v$',
              mathOperationTh: 'ใช้กฎเคอร์ชอฟฟ์รอบห่วงปิดเมื่อ $R = 0$',
            },
            {
              stepNumber: 2,
              titleTh: 'หาอนุพันธ์เทียบเวลาเพื่อหากระแสไฟฟ้า $I = \\dot{q}$',
              latexMath: 'I = \\frac{dq}{dt} = BLC\\frac{dv}{dt} = BLCa',
              physicalIntuitionTh: 'หัวใจสำคัญ! กระแสไฟฟ้าในวงจรไม่ได้ขึ้นกับความเร็ว $v$ เหมือนกรณีมีตัวต้านทาน $R$ แต่แปรผันตรงกับ **ความเร่ง $a$**!',
              mathOperationTh: 'ดิฟ $q = BLCv$ เทียบกับเวลา $t$',
              isCrucialLeap: true,
            },
            {
              stepNumber: 3,
              titleTh: 'แทนกระแส $I$ ลงในสมการกฎข้อที่ 2 ของนิวตันตามแนวราง',
              latexMath: 'mg\\sin\\theta - ILB = ma \\implies mg\\sin\\theta - (BLCa)LB = ma \\implies a = \\frac{mg\\sin\\theta}{m + B^2 L^2 C}',
              physicalIntuitionTh: 'พลังงานศักย์โน้มถ่วงถูกแบ่งออกเป็นพลังงานจลน์ $\\frac{1}{2}mv^2$ และพลังงานไฟฟ้าในตัวเก็บประจุ $\\frac{1}{2}C(BLv)^2 = \\frac{1}{2}(B^2L^2C)v^2$ อย่างคงสัดส่วน!',
              mathOperationTh: 'ย้ายเทอม $B^2L^2Ca$ ไปรวมกับ $ma$ แล้วแก้หา $a$',
            },
          ],
          finalResultLatex: 'a = \\frac{mg\\sin\\theta}{m + B^2 L^2 C}, \\qquad m_{\\text{eff}} = m + B^2 L^2 C',
          takeawayTh: 'เปลี่ยน $C$ เป็น $L_{\\text{ind}}$ (ตัวเหนี่ยวนำ): จะได้แรงต้านแปรผันตามการกระจัด $x$ ทำให้แท่งตัวนำ **สั่นแบบ SHM** ด้วยความถี่ $\\omega = BL/\\sqrt{m L_{\\text{ind}}}$ — ทั้งสองรูปแบบออกสอบบ่อยมากในค่าย 2 และ TPhO!',
        },
      ],
      relatedProblemIds: ['prob-tpho-crossed-eb-cycloid', 'prob-tpho-superconducting-loop-inductance'],
    },
    {
      id: 'lesson-tpho-em-3',
      slug: 'tpho-maxwell-poynting-emwaves',
      topicId: 'tpho-electromagnetism',
      order: 3,
      titleTh: '2.3 สมการแมกซ์เวลล์ กระแสกระจัด เวกเตอร์พอยน์ติง และความดันรังสี',
      summaryTh:
        'การเติมเต็มกฎแอมแปร์ด้วยกระแสกระจัด การพิสูจน์สมการคลื่นแม่เหล็กไฟฟ้า c = 1/√(μ₀ε₀) ทฤษฎีบทพอยน์ติง การไหลของพลังงานในสายโคแอกเชียล และความดันรังสี (Griffiths Ch. 7.3, 8.1, 9.2)',
      readTimeMinutes: 22,
      theoryMarkdownTh: `
จุดสูงสุดของแม่เหล็กไฟฟ้าแบบคลาสสิกใน **Griffiths บทที่ 7–9** และ **TPhO** คือการรวมไฟฟ้าและแม่เหล็กเข้าเป็นสมการชุดเดียว — **สมการแมกซ์เวลล์ (Maxwell's Equations)**

### 1. สมการแมกซ์เวลล์ทั้ง 4 ในสุญญากาศ (รูปแบบอนุพันธ์และปริพันธ์)
1. **กฎเกาส์ไฟฟ้า:** $\\vec{\\nabla}\\cdot\\vec{E} = \\frac{\\rho}{\\varepsilon_0} \\iff \\oint \\vec{E}\\cdot d\\vec{A} = \\frac{Q_{\\text{enc}}}{\\varepsilon_0}$
2. **กฎเกาส์แม่เหล็ก:** $\\vec{\\nabla}\\cdot\\vec{B} = 0 \\iff \\oint \\vec{B}\\cdot d\\vec{A} = 0$
3. **กฎฟาราเดย์:** $\\vec{\\nabla}\\times\\vec{E} = -\\frac{\\partial\\vec{B}}{\\partial t} \\iff \\oint \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}$
4. **กฎแอมแปร์–แมกซ์เวลล์:** $\\vec{\\nabla}\\times\\vec{B} = \\mu_0\\vec{J} + \\mu_0\\varepsilon_0\\frac{\\partial\\vec{E}}{\\partial t} \\iff \\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}} + \\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}$

> **ทำไมต้องมีกระแสกระจัด $I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt}$?** เพราะหากไม่มีเทอมนี้ การใส่ $\\vec{\\nabla}\\cdot$ บนกฎแอมแปร์จะขัดกับสมการความต่อเนื่องของประจุ $\\vec{\\nabla}\\cdot\\vec{J} + \\frac{\\partial\\rho}{\\partial t} = 0$ และทำให้ตัวเก็บประจุที่กำลังชาร์จให้คำตอบสนามแม่เหล็กไม่เท่ากันเมื่อเปลี่ยนพื้นผิวแอมแปร์!

### 2. ทฤษฎีบทพอยน์ติง (Poynting's Theorem — Griffiths Sec. 8.1.2)
พลังงานแม่เหล็กไฟฟ้าไหลผ่านอวกาศด้วยความหนาแน่นฟลักซ์พลังงาน (เวกเตอร์พอยน์ติง):
$$\\vec{S} = \\frac{1}{\\mu_0}(\\vec{E}\\times\\vec{B}) \\quad [\\text{W/m}^2]$$
สมการอนุรักษ์พลังงานเชิงอนุพันธ์:
$$-\\frac{\\partial u_{\\text{em}}}{\\partial t} = \\vec{\\nabla}\\cdot\\vec{S} + \\vec{J}\\cdot\\vec{E}, \\qquad u_{\\text{em}} = \\frac{1}{2}\\varepsilon_0 E^2 + \\frac{1}{2\\mu_0}B^2$$
> **ภาพที่ขัดสามัญสำนึกแต่เป็นความจริง (Griffiths Ex. 8.1):** พลังงานความร้อน $I^2R$ ในลวดตัวต้านทานไม่ได้ไหล *ตามแนวแกนลวด* จากแบตเตอรี่ แต่ไหล **พุ่งเข้าทางด้านข้างของลวดจากสนาม $\\vec{E}\\times\\vec{B}$ ในอากาศรอบนอก**!

### 3. โมเมนตัมของคลื่นแม่เหล็กไฟฟ้าและความดันรังสี (Radiation Pressure)
คลื่นแม่เหล็กไฟฟ้ามีความหนาแน่นโมเมนตัม $\\vec{g} = \\frac{\\vec{S}}{c^2}$ เมื่อตกกระทบตั้งฉากด้วยความเข้มเฉลี่ย $I = \\langle S \\rangle$:
- ผิวดูดกลืนสมบูรณ์ (Black absorber): $P_{\\text{rad}} = \\frac{I}{c}$
- ผิวสะท้อนสมบูรณ์ (Mirror): $P_{\\text{rad}} = \\frac{2I}{c}$ (และที่มุมตกกระทบ $\\theta$ จะได้ $P_{\\text{rad}} = \\frac{2I}{c}\\cos^2\\theta$)
      `,
      derivations: [
        {
          id: 'deriv-tpho-poynting-resistor',
          topicId: 'tpho-electromagnetism',
          titleTh: 'การพิสูจน์ว่าฟลักซ์พอยน์ติงพุ่งเข้าผิวข้างลวดตัวต้านทานเท่ากับกำลังความร้อน $I^2R$ พอดี (Griffiths Ex. 8.1)',
          objectiveTh: 'คำนวณ $\\oint \\vec{S}\\cdot d\\vec{A}$ รอบลวดทรงกระบอกรัศมี $a$ ยาว $L$ ความต้านทาน $R$ ที่มีกระแสคงตัว $I$ เพื่อยืนยันทฤษฎีบทพอยน์ติง',
          startingAssumptions: [
            {
              id: 'asm-poynt-1',
              descriptionTh: 'ลวดทรงกระบอกสม่ำเสมอรัศมี $a$ ยาว $L$ มีกระแสคงตัว $I$ และความต่างศักย์ระหว่างปลาย $V = IR$',
              significanceTh: 'สนามไฟฟ้าในและบนผิวลวดมีค่าสม่ำเสมอ $E = V/L$ ชี้ตามทิศกระแส $\\hat{z}$',
            },
          ],
          steps: [
            {
              stepNumber: 1,
              titleTh: 'หาสนามไฟฟ้า $\\vec{E}$ และสนามแม่เหล็ก $\\vec{B}$ ที่ผิวข้างของลวด ($r = a$)',
              latexMath: '\\vec{E} = \\frac{V}{L}\\hat{z}, \\qquad \\vec{B} = \\frac{\\mu_0 I}{2\\pi a}\\hat{\\phi}',
              physicalIntuitionTh: 'สนามไฟฟ้าชี้ตามแนวยาวลวด ส่วนสนามแม่เหล็กวนรอบลวดตามกฎมือขวา',
              mathOperationTh: 'ใช้กฎแอมแปร์รอบวงกลมรัศมี $a$',
            },
            {
              stepNumber: 2,
              titleTh: 'คำนวณเวกเตอร์พอยน์ติง $\\vec{S} = \\frac{1}{\\mu_0}(\\vec{E}\\times\\vec{B})$',
              latexMath: '\\vec{S} = \\frac{1}{\\mu_0}\\left(\\frac{V}{L}\\hat{z}\\right)\\times\\left(\\frac{\\mu_0 I}{2\\pi a}\\hat{\\phi}\\right) = -\\frac{VI}{2\\pi a L}\\hat{r}',
              physicalIntuitionTh: 'เนื่องจาก $\\hat{z}\\times\\hat{\\phi} = -\\hat{r}$ เวกเตอร์พอยน์ติงจึงชี้ **พุ่งตั้งฉากเข้าสู่แกนลวด** ตลอดความยาว!',
              mathOperationTh: 'ใช้ผลคูณไขว้ในพิกัดทรงกระบอก $\\hat{z}\\times\\hat{\\phi} = -\\hat{r}$',
              isCrucialLeap: true,
            },
            {
              stepNumber: 3,
              titleTh: 'อินทิเกรตฟลักซ์พลังงานที่ไหลเข้าผิวข้างทั้งหมด ($A = 2\\pi a L$)',
              latexMath: 'P_{\\text{in}} = \\int |\\vec{S}|\\,dA = \\left(\\frac{VI}{2\\pi a L}\\right)(2\\pi a L) = VI = I^2R',
              physicalIntuitionTh: 'พื้นที่ผิวข้าง $2\\pi a L$ ตัดกันอย่างสมบูรณ์ เหลือกำลังงานไฟฟ้า $I^2R$ ตามกฎจูลพอดี!',
              mathOperationTh: 'คูณขนาดของ $\\vec{S}$ ด้วยพื้นที่ผิวข้างทรงกระบอก',
            },
          ],
          finalResultLatex: 'P_{\\text{in}} = \\oint (-\\vec{S})\\cdot d\\vec{A} = VI = I^2R',
          takeawayTh: 'เทคนิคเดียวกันนี้ใช้คำนวณกำลังงานที่ไหลเข้าตัวเก็บประจุขณะชาร์จและกำลังส่งในสายเคเบิลโคแอกเชียล ซึ่งเป็นโจทย์โปรดของ TPhO!',
        },
      ],
      relatedProblemIds: ['prob-tpho-coaxial-poynting', 'prob-tpho-solar-sail-radiation'],
    },
  ],
};

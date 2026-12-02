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

:::definition[นิยาม 2.1: ทฤษฎีบทความเป็นหนึ่งเดียว (Uniqueness Theorem — Griffiths Sec. 3.1.5)]
ภายในบริเวณที่กำหนดการกระจายประจุ $\\rho(\\vec{r})$ หากเราพบฟังก์ชันศักย์ $V(\\vec{r})$ ที่สอดคล้องสมการปัวซง $\\nabla^2 V = -\\rho/\\varepsilon_0$ **และ** สอดคล้องเงื่อนไขขอบ (เช่น $V = 0$ บนผิวตัวนำต่อลงดิน) คำตอบนั้นคือคำตอบที่ถูกต้อง **เพียงหนึ่งเดียวเท่านั้น** ไม่ว่าจะหามาด้วยวิธีประจุภาพหรือการเดาใดๆ ก็ตาม
:::

### 1. วิธีประจุภาพ (Method of Images — เรขาคณิตสามเหลี่ยมคล้ายอพอลโลเนียส)

:::figure[em-method-of-images-sphere|sky]
**รูปที่ 2.1 (เรขาคณิตวิธีประจุภาพบนทรงกลมต่อลงดิน — Griffiths Sec. 3.2.4):** เลือกตำแหน่งประจุภาพ $b = R^2/a$ เพื่อให้ $\\frac{b}{R} = \\frac{R}{a}$ ทำให้สามเหลี่ยม $\\triangle Oq'P \\sim \\triangle OPq$ (ด้าน-มุม-ด้านร่วมมุม $\\theta$) ส่งผลให้อัตราส่วนระยะห่าง $r'/r = R/a$ คงที่ทุกจุดบนผิวทรงกลม!
:::

:::formula[(2.1)]
$$b = \\frac{R^2}{a}, \\qquad q' = -\\frac{R}{a}q \\qquad \\text{(ทรงกลมต่อลงดิน)}$$
$$P_{\\text{elec}} = \\frac{\\sigma^2}{2\\varepsilon_0} = \\frac{1}{2}\\varepsilon_0 E_{\\text{out}}^2, \\qquad \\oint \\vec{D}\\cdot d\\vec{A} = Q_{f,\\text{enc}} \\; (\\vec{D} = \\varepsilon_0\\vec{E} + \\vec{P})$$
note: สำหรับระนาบตัวนำอนันต์ ($R\\to\\infty$): ประจุภาพ $q' = -q$ ที่ระยะ $-d$, แรงดึงดูด $F = -\\frac{q^2}{16\\pi\\varepsilon_0 d^2}$ และพลังงานระบบ $W = -\\frac{q^2}{16\\pi\\varepsilon_0 d}$ (ครึ่งหนึ่งของคู่ประจุอิสระ!)
:::

- **ความหนาแน่นประจุเหนี่ยวนำบนระนาบตัวนำ:** $\\sigma(\\rho) = -\\varepsilon_0\\left.\\frac{\\partial V}{\\partial z}\\right|_{z=0} = -\\frac{qd}{2\\pi(\\rho^2 + d^2)^{3/2}}$

### 2. ความดันไฟฟ้าสถิตและไดอิเล็กทริก (Electrostatic Pressure & Dielectrics)

:::figure[em-gauss-pillbox-capacitor|peach]
**รูปที่ 2.2 (ผิวเกาส์ทรงกล่องยาบนผิวตัวนำ — Griffiths Sec. 2.5.3):** สนามไฟฟ้ากระโดดจาก $0$ (ในเนื้อตัวนำ) เป็น $\\sigma/\\varepsilon_0$ (ทันทีนอกผิว) ดังนั้นสนามเฉลี่ยที่ผลักชิ้นประจุ $\\sigma\\,dA$ เองคือ $E_{\\text{avg}} = \\frac{\\sigma}{2\\varepsilon_0}$ เกิดความดันไฟฟ้าสถิตผลักออก $P_{\\text{elec}} = \\frac{\\sigma^2}{2\\varepsilon_0}$ เสมอ
:::

:::remark[ข้อสังเกต TPhO: เครื่องหมายแรงดูดแผ่นไดอิเล็กทริกเข้าตัวเก็บประจุ!]
- กรณี **ปลดแบตเตอรี่** ($Q = \\text{const}$): $F = -\\frac{dU}{dx} = -\\frac{d}{dx}\\left(\\frac{Q^2}{2C}\\right) = +\\frac{Q^2}{2C^2}\\frac{dC}{dx} > 0$
- กรณี **ต่อแบตเตอรี่คงที่** ($V = \\text{const}$): อย่าลืมงานที่แบตเตอรี่จ่ายให้ระบบ $dW_{\\text{batt}} = V\\,dQ = V^2 dC = +2\\,dU$! จึงได้ $F = +\\frac{1}{2}V^2\\frac{dC}{dx}$ (**เครื่องหมายบวก!** และมีขนาดเท่ากรณี $Q$ คงที่ทุกประการ ณ แรงดัน $V$ เดียวกัน)
:::
      `,
      derivations: [
        {
          id: 'deriv-tpho-image-sphere',
          topicId: 'tpho-electromagnetism',
          titleTh: 'การพิสูจน์วิธีประจุภาพทรงกลมตัวนำต่อลงดิน: เทียบวิธีเรขาคณิตสามเหลี่ยมคล้ายอพอลโลเนียส กับกฎของโคไซน์ (Griffiths Sec. 3.2.4)',
          objectiveTh: 'หาขนาดประจุภาพ $q\'$ และตำแหน่ง $b$ ที่ทำให้ศักย์ไฟฟ้าบนผิวทรงกลมรัศมี $R$ เป็นศูนย์ทุกจุดเมื่อมีจุดประจุ $q$ อยู่ที่ระยะ $a > R$',
          proofStyle: 'dual',
          diagramId: 'em-method-of-images-sphere',
          diagramCaptionTh: 'การพิสูจน์เชิงเรขาคณิต: $\\triangle Oq\'P \\sim \\triangle OPq$ บังคับให้ $r\'/r = R/a$ คงที่ตลอดทุกมุม $\\theta$',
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
              titleTh: 'วิธีเรขาคณิต (สามเหลี่ยมคล้ายอพอลโลเนียส): ตั้งเงื่อนไขให้ $r\'/r$ คงที่ทุกจุด $P$ บนผิวทรงกลม',
              latexMath: '\\frac{q}{r} + \\frac{q\'}{r\'} = 0 \\implies \\frac{r\'}{r} = -\\frac{q\'}{q} = \\text{const} \\xleftarrow{\\triangle Oq\'P \\sim \\triangle OPq} \\frac{b}{R} = \\frac{R}{a} = \\frac{r\'}{r}',
              physicalIntuitionTh: 'ดูรูปที่ 2.1: สามเหลี่ยม $\\triangle Oq\'P$ และ $\\triangle OPq$ ใช้มุม $\\theta$ ร่วมกัน หากเลือก $b/R = R/a$ ทั้งสองสามเหลี่ยมจะคล้ายกันทันที (ด.ม.ด.) ได้ $b = R^2/a$ และ $r\'/r = R/a$ โดยแทบไม่ต้องคิดพีชคณิต!',
              mathOperationTh: 'หลักการผกผันในวงกลม (Circle Inversion / Apollonius Sphere)',
              isCrucialLeap: true,
            },
            {
              stepNumber: 2,
              titleTh: 'วิธีพีชคณิตทั่วไป (กฎของโคไซน์): ตรวจยืนยันโดยเขียน $V(R,\\theta) = 0$ ทุกมุม $\\theta$',
              latexMath: '\\frac{R^2 + a^2 - 2aR\\cos\\theta}{R^2 + b^2 - 2bR\\cos\\theta} = \\left(\\frac{q}{q\'}\\right)^2 = \\text{const} \\implies \\frac{R^2 + a^2}{R^2 + b^2} = \\frac{a}{b}',
              physicalIntuitionTh: 'เพื่อให้เทอม $\\cos\\theta$ ตัดกันหมดทุกมุม $\\theta \\in [0, \\pi]$ อัตราส่วนพจน์คงที่ต้องเท่ากับอัตราส่วนสัมประสิทธิ์หน้า $\\cos\\theta$',
              mathOperationTh: 'คูณไขว้แก้สมการ $(R^2 + a^2)b = (R^2 + b^2)a$',
            },
            {
              stepNumber: 3,
              titleTh: 'แยกตัวประกอบหา $b$ และแทนกลับหา $q\'$ (พร้อมขยายสู่ทรงกลมเป็นกลางอิสระ)',
              latexMath: '(a - b)(ab - R^2) = 0 \\xrightarrow{b < R < a} b = \\frac{R^2}{a}, \\qquad q\' = -q\\sqrt{\\frac{b}{a}} = -\\frac{R}{a}q',
              physicalIntuitionTh: 'หากทรงกลมเป็นตัวนำอิสระเป็นกลาง (ไม่ต่อลงดิน) เพียงวางประจุภาพตัวที่สอง $q\'\' = -q\' = +\\frac{R}{a}q$ ไว้ที่จุดศูนย์กลางทรงกลมเพิ่มอีกหนึ่งตัวเพื่อรักษาประจุสุทธิเป็นศูนย์!',
              mathOperationTh: 'ตรวจลิมิตที่ $a \\to R^+$ จะได้ $b \\to R^-$ และ $q\' \\to -q$ ลดรูปเป็นระนาบตัวนำทันที',
            },
          ],
          finalResultLatex: 'b = \\frac{R^2}{a}, \\qquad q\' = -\\frac{R}{a}q',
          takeawayTh: 'ทริกประจุภาพทรงกลม (ทั้งกรณีต่อลงดินและกรณีเป็นกลางอิสระ) เป็นโจทย์แม่เหล็กไฟฟ้ายอดฮิตของค่าย 2 และ TPhO ที่แก้ได้ภายในไม่กี่บรรทัดเมื่อจำเรขาคณิต $\\triangle Oq\'P \\sim \\triangle OPq$!',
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
        'กฎบิโอต์-ซาวาร์ตและอนุภาคกระแส กฎแอมแปร์ การเคลื่อนที่แบบไซคลอยด์ในสนามไขว้ E×B เวกเตอร์ศักย์แม่เหล็ก A ฟาราเดย์ ตัวเหนี่ยวนำร่วม M และอิมพีแดนซ์เชิงซ้อน (Griffiths Ch. 5 & 7, สอวน. แม่เหล็กไฟฟ้า หน้า 155–156)',
      readTimeMinutes: 24,
      theoryMarkdownTh: `
สนามสอบ TPhO ชอบผสม **กลศาสตร์ + แม่เหล็กไฟฟ้า** เข้าด้วยกัน เช่น แรงระหว่างอนุภาคกระแส (Current Elements), อนุภาคประจุเคลื่อนที่ในสนามไขว้ $\\vec{E}\\times\\vec{B}$, แท่งตัวนำไถลบนรางเอียงต่อตัวเก็บประจุหรือตัวเหนี่ยวนำ, หรือวงจรตัวเหนี่ยวนำคู่ควบที่มีค่าความเหนี่ยวนำร่วม $M$

### 1. อนุภาคกระแส กฎบิโอต์–ซาวาร์ต และเวกเตอร์ศักย์ $\\vec{A}$ (อ้างอิง *ตำรา สอวน. ฟิสิกส์แม่เหล็กไฟฟ้า หน้า 155–156*)

:::definition[นิยาม 2.2: อนุภาคกระแส (Current Element $I\\,\\delta\\vec{l}$) และกรอบความเร็วดริฟต์ $\\vec{v}_d$]
1. **อนุภาคกระแส:** คือส่วนของลวดกระแสความยาวสั้นมาก $\\delta\\vec{l}$ ชี้ตามทิศกระแส $I$ ซึ่งเป็นหน่วยย่อยในการคำนวณแรงแม่เหล็กระหว่างวงจรปิดสองวงจรผ่านผลคูณไขว้สองชั้น (Triple Cross Product)
2. **ความเร็วดริฟต์ในสนามไขว้ $\\vec{E} \\perp \\vec{B}$:** คือความเร็วกรอบอ้างอิง $\\vec{v}_d = \\frac{\\vec{E}\\times\\vec{B}}{B^2}$ ที่ทำให้สนามไฟฟ้าสัมพัทธ์หายไปเป็นศูนย์ ($\\vec{E}' = \\vec{E} + \\vec{v}_d\\times\\vec{B} = \\vec{0}$)
:::

:::figure[em-current-element-biot-savart]
**รูปที่ 2.3 (ต้นฉบับตำรา สอวน. แม่เหล็กไฟฟ้า หน้า 155–156):** กรอบพีชแสดงการแบ่งวงจรเป็นอนุภาคกระแส $I_1\\delta\\vec{l}_1$ และ $I_2\\delta\\vec{l}_2$ ที่ห่างกันด้วยเวกเตอร์ $\\vec{r}_{12}$ และกรอบฟ้าแสดงรูปขยายเรขาคณิตของผลคูณเวกเตอร์ $\\delta^{(2)}\\vec{F}_{21} = \\frac{\\mu_0}{4\\pi}\\frac{I_2\\delta\\vec{l}_2\\times(I_1\\delta\\vec{l}_1\\times\\hat{r}_{12})}{r_{12}^2}$
:::

:::formula[(2.2)]
$$\\delta^{(2)}\\vec{F}_{21} = I_2\\delta\\vec{l}_2 \\times \\delta\\vec{B}_1, \\qquad \\delta\\vec{B}_1 = \\frac{\\mu_0}{4\\pi}\\frac{I_1\\delta\\vec{l}_1\\times\\hat{r}_{12}}{r_{12}^2}$$
$$\\vec{v}_d = \\frac{\\vec{E}\\times\\vec{B}}{B^2}, \\qquad \\mathcal{E} = -\\frac{d\\Phi_B}{dt} = -\\frac{d}{dt}\\oint \\vec{A}\\cdot d\\vec{l}$$
note: ในวงจรตัวนำยิ่งยวด ($R=0$) ฟลักซ์รวมอนุรักษ์ตลอดเวลา: $\\Phi_{\\text{ext}} + LI = \\text{const}$ และอิมพีแดนซ์ AC คือ $Z_R = R, \\; Z_L = i\\omega L, \\; Z_C = \\frac{1}{i\\omega C}$
:::

:::remark[ข้อสังเกตลึกซึ้งจาก สอวน. หน้า 156: กฎข้อที่ 3 ของนิวตันกับอนุภาคกระแส!]
สำหรับชิ้นส่วนอนุภาคกระแสแยกเดี่ยวสองชิ้นที่ตั้งฉากกัน (เช่น $I_1\\delta\\vec{l}_1$ ชี้ไปหา $I_2\\delta\\vec{l}_2$) จะพบว่า $\\delta^{(2)}\\vec{F}_{21} \\neq -\\delta^{(2)}\\vec{F}_{12}$! อย่าตกใจว่ากฎนิวตันพัง — เมื่ออินทิเกรตรวมตลอด **วงจรปิดทั้งสองวง** พจน์ที่ทำลายความสมมาตรจะรวมกันเป็นศูนย์พอดี ($\\vec{F}_{21} = -\\vec{F}_{12}$ เสมอ!) และในกรณีประจุจุดเคลื่อนที่ โมเมนตัมที่ขาดหายไปถูกเก็บอยู่ใน **สนามแม่เหล็กไฟฟ้า** ($\\vec{g}_{\\text{em}} = \\varepsilon_0\\vec{E}\\times\\vec{B}$) นั่นเอง!
:::

### 2. เรขาคณิตวิถีไซคลอยด์ในสนามไขว้ $\\vec{E} \\perp \\vec{B}$ (Griffiths Ex. 5.2)

:::figure[em-crossed-eb-cycloid|lavender]
**รูปที่ 2.4 (เรขาคณิตวงกลมกลิ้งของวิถีไซคลอยด์):** ในกรอบอ้างอิงที่เลื่อนไปด้วยความเร็วดริฟต์ $\\vec{v}_d = (E/B)\\hat{i}$ อนุภาคหมุนเป็นวงกลมด้วยความถี่ไซโคลตรอน $\\omega_c = qB/m$ เมื่อแปลงกลับสู่กรอบห้องแล็บ จึงเทียบเท่า **จุดบนขอบล้อรัศมี $R = E/(\\omega_c B)$ ที่กลิ้งไม่ไถล** ไปตามแกน $x$ เกิดความสูงสูงสุด $y_{\\max} = 2R = \\frac{2mE}{qB^2}$!
:::

- **พลังงานสนามแม่เหล็กและการเหนี่ยวนำร่วม:** $U_B = \\frac{1}{2}L_1 I_1^2 + \\frac{1}{2}L_2 I_2^2 + M I_1 I_2 = \\int \\frac{B^2}{2\\mu_0}\\,dV$ และกำลังเฉลี่ยวงจร AC: $\\langle P \\rangle = \\frac{1}{2}\\operatorname{Re}(\\tilde{V}\\tilde{I}^*) = I_{\\text{rms}}^2 R$
      `,
      derivations: [
        {
          id: 'deriv-tpho-flux-conservation-rail',
          topicId: 'tpho-electromagnetism',
          titleTh: 'แท่งตัวนำไถลบนรางไร้ความต้านทานที่ต่อกับตัวเก็บประจุ $C$ — มวลแม่เหล็กประสิทธิผล (Effective Mass)',
          objectiveTh: 'แสดงว่าเมื่อต่อตัวเก็บประจุ $C$ ที่ปลายรางแทนตัวต้านทาน แท่งตัวนำจะไม่ได้ถูกหน่วงจนหยุด แต่จะเคลื่อนที่ด้วยความเร่งคงที่เสมือนมวลเพิ่มขึ้นเป็น $m + B^2 L^2 C$',
          proofStyle: 'dual',
          diagramId: 'em-crossed-eb-cycloid',
          diagramCaptionTh: 'พลวัตของประจุในสนามไขว้และรางตัวนำในสนามแม่เหล็กเชื่อมโยงกันผ่านแรงลอเรนตซ์และสมดุลพลังงานสนาม',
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
              titleTh: 'แทนกระแส $I$ ลงในสมการกฎข้อที่ 2 ของนิวตันตามแนวราง (และตรวจด้วยพลังงาน)',
              latexMath: 'mg\\sin\\theta - ILB = ma \\implies mg\\sin\\theta - (BLCa)LB = ma \\implies a = \\frac{mg\\sin\\theta}{m + B^2 L^2 C}',
              physicalIntuitionTh: 'ตรวจด้วยกฎอนุรักษ์พลังงาน: พลังงานรวม $T_{\\text{tot}} = \\frac{1}{2}mv^2 + \\frac{1}{2}C(BLv)^2 = \\frac{1}{2}(m + B^2L^2C)v^2$ แสดงให้เห็นทันทีว่า $m_{\\text{eff}} = m + B^2L^2C$!',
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
จุดสูงสุดของแม่เหล็กไฟฟ้าแบบคลาสสิกใน **Griffiths บทที่ 7–9** และ **TPhO** คือการรวมไฟฟ้าและแม่เหล็กเข้าเป็นสมการชุดเดียว — **สมการแมกซ์เวลล์ (Maxwell's Equations)** และทฤษฎีบทการไหลของพลังงานแม่เหล็กไฟฟ้าของพอยน์ติง

### 1. สมการแมกซ์เวลล์ทั้ง 4 และเวกเตอร์พอยน์ติง

:::formula[(2.3)]
$$\\vec{\\nabla}\\cdot\\vec{E} = \\frac{\\rho}{\\varepsilon_0}, \\qquad \\vec{\\nabla}\\cdot\\vec{B} = 0, \\qquad \\vec{\\nabla}\\times\\vec{E} = -\\frac{\\partial\\vec{B}}{\\partial t}, \\qquad \\vec{\\nabla}\\times\\vec{B} = \\mu_0\\vec{J} + \\mu_0\\varepsilon_0\\frac{\\partial\\vec{E}}{\\partial t}$$
$$\\vec{S} = \\frac{1}{\\mu_0}(\\vec{E}\\times\\vec{B}), \\qquad -\\frac{\\partial u_{\\text{em}}}{\\partial t} = \\vec{\\nabla}\\cdot\\vec{S} + \\vec{J}\\cdot\\vec{E}, \\qquad c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}$$
note: ความหนาแน่นพลังงานสนาม $u_{\\text{em}} = \\frac{1}{2}\\varepsilon_0 E^2 + \\frac{1}{2\\mu_0}B^2$ และความหนาแน่นโมเมนตัมของคลื่นแม่เหล็กไฟฟ้า $\\vec{g} = \\vec{S}/c^2$
:::

:::figure[em-faraday-rail-poynting|peach]
**รูปที่ 2.5 (เรขาคณิตการไหลของพลังงานพอยน์ติงเข้าผิวข้างลวดตัวต้านทาน — Griffiths Ex. 8.1):** สนามไฟฟ้า $\\vec{E}$ ชี้ตามแกนลวด ($+\\hat{z}$) ขณะที่สนามแม่เหล็ก $\\vec{B}$ วนรอบลวด ($+\\hat{\\phi}$) ทำให้เวกเตอร์พอยน์ติง $\\vec{S} = \\frac{1}{\\mu_0}\\vec{E}\\times\\vec{B}$ พุ่งตั้งฉาก **เข้าด้านข้างลวด** ($-\\hat{r}$) โดยฟลักซ์รวมเท่ากับกำลังความร้อน $I^2 R$ พอดี!
:::

:::remark[ข้อสังเกต TPhO: ทำไมต้องมีกระแสกระจัด $I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt}$ และความดันรังสีมีแฟกเตอร์ 2?]
1. หากขาดพจน์กระแสกระจัด การใส่ $\\vec{\\nabla}\\cdot$ บนกฎแอมแปร์จะได้ $\\vec{\\nabla}\\cdot\\vec{J} = 0$ ซึ่งขัดกับกฎอนุรักษ์ประจุ $\\vec{\\nabla}\\cdot\\vec{J} + \\frac{\\partial\\rho}{\\partial t} = 0$ และทำให้คำนวณสนามแม่เหล็กรอบตัวเก็บประจุที่กำลังชาร์จขัดแย้งกัน!
2. คลื่นแม่เหล็กไฟฟ้าความเข้ม $I = \\langle S \\rangle$ พาโมเมนตัมต่อพื้นที่ต่อเวลา $I/c$ ดังนั้นผิวดูดกลืนสมบูรณ์รับความดันรังสี $P_{\\text{rad}} = I/c$ แต่ผิวสะท้อนสมบูรณ์ที่มุมตกกระทบ $\\theta$ กลับทิศโมเมนตัมตั้งฉาก $2\\cos\\theta$ และพื้นที่รับแสงกว้างขึ้น $1/\\cos\\theta$ จึงได้ $P_{\\text{rad}} = \\frac{2I}{c}\\cos^2\\theta$!
:::
      `,
      derivations: [
        {
          id: 'deriv-tpho-poynting-resistor',
          topicId: 'tpho-electromagnetism',
          titleTh: 'การพิสูจน์ว่าฟลักซ์พอยน์ติงพุ่งเข้าผิวข้างลวดตัวต้านทานเท่ากับกำลังความร้อน $I^2R$ พอดี (เรขาคณิตทรงกระบอก + เวกเตอร์ — Griffiths Ex. 8.1)',
          objectiveTh: 'คำนวณ $\\oint \\vec{S}\\cdot d\\vec{A}$ รอบลวดทรงกระบอกรัศมี $a$ ยาว $L$ ความต้านทาน $R$ ที่มีกระแสคงตัว $I$ เพื่อยืนยันทฤษฎีบทพอยน์ติง',
          proofStyle: 'dual',
          diagramId: 'em-faraday-rail-poynting',
          diagramCaptionTh: 'เรขาคณิต $\\hat{z}\\times\\hat{\\phi} = -\\hat{r}$ บนผิวข้างลวดทรงกระบอกพื้นที่ $2\\pi a L$',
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

// src/data/chapters/tphoMechanics.ts
import { Topic } from '@/types/curriculum';

export const TPHO_MECHANICS_TOPIC: Topic = {
  id: 'tpho-analytical-mechanics',
  track: 'camp-2-tpho',
  titleTh: '1. กลศาสตร์เชิงวิเคราะห์: ลากรานเจียน เมทริกซ์โหมดปกติ และของไหล-ยืดหยุ่น (Analytical & Continuum Mechanics)',
  subtitleTh: 'Euler-Lagrange, Noether, Small Oscillations, 3D Inertia Tensor & Continuum (Morin Ch. 6 & 9, Taylor Ch. 7 & 10, K&K Ch. 8)',
  iconName: 'Compass',
  colorAccent: '#F59E0B',
  descriptionTh:
    'อาวุธหนักระดับค่าย 2 และ TPhO: แคลคูลัสการแปรผัน สมการออยเลอร์-ลากรานจ์ ทฤษฎีบทโนเธอร์ เมทริกซ์การสั่นหลายองศาเสรี สมการออยเลอร์ 3 มิติ จนถึงความตึงผิว ความหนืด และความยืดหยุ่นของของแข็ง',
  lessons: [
    {
      id: 'lesson-tpho-mech-1',
      slug: 'tpho-lagrangian-noether',
      topicId: 'tpho-analytical-mechanics',
      order: 1,
      titleTh: '1.1 หลักการแอกชันต่ำสุด สมการออยเลอร์-ลากรานจ์ และทฤษฎีบทโนเธอร์',
      summaryTh:
        'การตั้งฟังก์ชันลากรานเจียน L = T - V ในพิกัดวางนัยทั่วไป การตัดแรงข้อจำกัดที่ไม่ทำงาน พิกัดวงจร โมเมนตัมสังยุค และการหาแรงปฏิกิริยาด้วยตัวคูณลากรานจ์ (Morin Ch. 6.1–6.6)',
      readTimeMinutes: 24,
      theoryMarkdownTh: `
ในสนามสอบ **สอวน. ค่าย 2** และ **TPhO (ฟิสิกส์โอลิมปิกระดับชาติ)** ระบบกลศาสตร์มักประกอบด้วยวัตถุหลายชิ้นที่เคลื่อนที่บนรางโค้ง ลิ่มที่เลื่อนได้ หรือห่วงหมุน ซึ่งการแตกเวกเตอร์แรงปฏิกิริยา $N$ และแรงตึงเชือก $T$ ด้วย $\\vec{F}=m\\vec{a}$ ทำได้ยากและผิดพลาดง่าย

ตำราอ้างอิงหลักในคลัง Google Drive: *David Morin — Introduction to Classical Mechanics* (บทที่ 6: The Lagrangian Method) และ *John R. Taylor — Classical Mechanics* (บทที่ 7) แสดงให้เห็นว่าเราสามารถแทนที่เวกเตอร์แรงทั้งหมดด้วย **สเกลาร์เพียงตัวเดียว** คือฟังก์ชันลากรานเจียน $L(q_i, \\dot{q}_i, t) \\equiv T - V$

:::definition[นิยาม 1.1: หลักการแอกชันคงที่ (Principle of Stationary Action / Hamilton's Principle)]
ระหว่างเวลา $t_1$ ถึง $t_2$ ที่ตรึงจุดเริ่มต้น $q(t_1)$ และจุดปลายทาง $q(t_2)$ ไว้แน่นอน เส้นทางการเคลื่อนที่จริงของระบบกลศาสตร์คือเส้นทางที่ทำให้ปริพันธ์แอกชัน $S[q] = \\int_{t_1}^{t_2} L(q, \\dot{q}, t)\\,dt$ มีค่าแปรผันอันดับหนึ่งเป็นศูนย์ ($\\delta S = 0$) ต่อการขยับเส้นทางเล็กน้อย $q(t) \\to q(t) + \\varepsilon\\eta(t)$ ใดๆ ที่มี $\\eta(t_1) = \\eta(t_2) = 0$
:::

:::figure[tpho-lagrangian-variation|lavender]
**รูปที่ 1.1 (เรขาคณิตของแคลคูลัสการแปรผัน — Morin Ch. 6 & Taylor Ch. 7):** เส้นทางจริง $q(t)$ (เส้นทึบ) กับเส้นทางทดสอบ $q(t) + \\varepsilon\\eta(t)$ (เส้นประ) ที่ถูกตรึงจุดปลายทั้งสองข้าง การขยับเส้นทางเล็กๆ เปลี่ยนทั้งตำแหน่ง $\\delta q$ และความชัน $\\delta\\dot{q}$ แต่เงื่อนไขขอบ $\\eta(t_1)=\\eta(t_2)=0$ ทำให้พจน์ขอบจากการอินทิเกรตทีละส่วนหายไปเป็นศูนย์!
:::

### 1. สมการออยเลอร์–ลากรานจ์และโมเมนตัมสังยุค (Euler–Lagrange & Noether's Theorem)

:::formula[(1.1)]
$$S[q] = \\int_{t_1}^{t_2} L(q_i, \\dot{q}_i, t)\\,dt, \\qquad \\delta S = 0 \\iff \\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial \\dot{q}_i}\\right) - \\frac{\\partial L}{\\partial q_i} = 0$$
$$p_i \\equiv \\frac{\\partial L}{\\partial \\dot{q}_i}, \\qquad H = \\sum_i \\dot{q}_i \\frac{\\partial L}{\\partial \\dot{q}_i} - L$$
note: เมื่อ $L$ ไม่ขึ้นกับพิกัด $q_i$ (Cyclic Coordinate) จะได้ $p_i = \\text{const}$ และเมื่อ $\\partial L/\\partial t = 0$ จะได้แฮมิลโทเนียน $H = \\text{const}$ (ทฤษฎีบทโนเธอร์)
:::

- **จุดแข็งระดับ TPhO (Coordinate Invariance):** เราเลือกใช้พิกัดใดก็ได้ (มุม $\\theta$, ระยะเลื่อนลิ่ม $X$, พิกัดเชิงขั้ว $r, \\phi$) โดย **ไม่ต้องสนใจแรงข้อจำกัดที่ไม่ทำงาน** เช่น แรงตั้งฉาก $N$ หรือแรงตึงเชือก $T$ เลยแม้แต่น้อย!
- **ทฤษฎีบทโนเธอร์ (Morin Sec. 6.6):** ทุกความสมมาตรต่อเนื่องของ $L$ ย่อมให้ปริมาณอนุรักษ์ 1 ค่าเสมอ — สมมาตรการเลื่อนตำแหน่ง $\\implies$ อนุรักษ์ $\\vec{P}$, สมมาตรการหมุน $\\implies$ อนุรักษ์ $\\vec{L}$, สมมาตรการเลื่อนเวลา ($\\partial L/\\partial t = 0$) $\\implies$ อนุรักษ์แฮมิลโทเนียน $H$

:::remark[ข้อสังเกต TPhO สุดคลาสสิก! แฮมิลโทเนียน $H$ ไม่จำเป็นต้องเท่ากับ $T + V$]
เมื่อข้อจำกัดของระบบ **ขึ้นกับเวลา** เช่น ลูกปัดร้อยบนห่วงที่ถูกมอเตอร์บังคับให้หมุนด้วยอัตราเร็วเชิงมุม $\\omega$ คงที่ พลังงานกลรวม $E = T + V$ **ไม่อนุรักษ์** เพราะมอเตอร์ภายนอกทำงานป้อน/ดูดพลังงานตลอดเวลา แต่เนื่องจาก $\\partial L/\\partial t = 0$ ปริมาณที่อนุรักษ์จริงคือ **แฮมิลโทเนียน** $H = \\frac{1}{2}mR^2\\dot{\\theta}^2 - \\frac{1}{2}mR^2\\omega^2\\sin^2\\theta - mgR\\cos\\theta = T_{\\text{rel}} + V_{\\text{eff}}$ (เครื่องหมายหน้าพจน์หมุนสลับเป็นลบ!)
:::

### 2. การหาแรงข้อจำกัดด้วยตัวคูณลากรานจ์ (Lagrange Multipliers)
เมื่อโจทย์ TPhO ถามหา **มุมที่วัตถุหลุดจากผิวโค้ง** ($N = 0$) ให้คงพิกัดที่ถูกบังคับไว้ (เช่น รัศมี $r$) พร้อมเงื่อนไขบังคับ $f(r,\\theta) = 0$ แล้วแก้สมการ:
$$\\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial \\dot{q}_i}\\right) - \\frac{\\partial L}{\\partial q_i} = \\lambda \\frac{\\partial f}{\\partial q_i}$$
โดยที่ $Q_i^{\\text{constraint}} = \\lambda \\frac{\\partial f}{\\partial q_i}$ คือแรงข้อจำกัดวางนัยทั่วไปในทิศพิกัด $q_i$ โดยตรง!
      `,
      derivations: [
        {
          id: 'deriv-tpho-euler-lagrange-proof',
          topicId: 'tpho-analytical-mechanics',
          titleTh: 'การพิสูจน์สมการออยเลอร์–ลากรานจ์จากหลักการแอกชันคงที่ $\\delta S = 0$ (เรขาคณิตเส้นทางแปรผัน + แคลคูลัส — Morin Sec. 6.1)',
          objectiveTh: 'แสดงขั้นตอนแคลคูลัสการแปรผัน (Calculus of Variations) จากภาพเรขาคณิตของการขยับเส้นทาง $q(t) + \\alpha\\eta(t)$ และอินทิเกรตทีละส่วนจนได้สมการออยเลอร์–ลากรานจ์',
          proofStyle: 'dual',
          diagramId: 'tpho-lagrangian-variation',
          diagramCaptionTh: 'เรขาคณิตของการแปรผันเส้นทาง $q(t) \\to q(t) + \\alpha\\eta(t)$ ที่ตรึงจุดปลาย $\\eta(t_1) = \\eta(t_2) = 0$',
          startingAssumptions: [
            {
              id: 'asm-el-1',
              descriptionTh: 'เส้นทางทดสอบ $q_{\\alpha}(t) = q(t) + \\alpha\\eta(t)$ โดยที่ฟังก์ชันรบกวน $\\eta(t)$ ตรึงปลายทั้งสองข้างเป็นศูนย์ $\\eta(t_1) = \\eta(t_2) = 0$',
              significanceTh: 'ทำให้พจน์ขอบเขตจากการอินทิเกรตทีละส่วนหายไปเป็นศูนย์อย่างแม่นยำ',
            },
            {
              id: 'asm-el-2',
              descriptionTh: 'เส้นทางจริง $q(t)$ ทำให้แอกชันมีค่าวิกฤต $\\left.\\frac{dS}{d\\alpha}\\right|_{\\alpha=0} = 0$ สำหรับทุกฟังก์ชันเรียบ $\\eta(t)$',
              significanceTh: 'เป็นเงื่อนไขของ Fundamental Lemma of Calculus of Variations',
            },
          ],
          steps: [
            {
              stepNumber: 1,
              titleTh: 'หาอนุพันธ์ของแอกชัน $S(\\alpha)$ เทียบกับพารามิเตอร์ $\\alpha$ ที่ $\\alpha=0$',
              latexMath: '\\left.\\frac{dS}{d\\alpha}\\right|_{\\alpha=0} = \\int_{t_1}^{t_2} \\left( \\frac{\\partial L}{\\partial q}\\eta(t) + \\frac{\\partial L}{\\partial \\dot{q}}\\dot{\\eta}(t) \\right) dt = 0',
              physicalIntuitionTh: 'เชิงเรขาคณิต: การขยับเส้นโค้งขึ้นเล็กน้อยด้วย $\\alpha\\eta(t)$ เปลี่ยนทั้งความสูง (ตำแหน่ง $\\delta q$) และความชันเส้นสัมผัส (ความเร็ว $\\delta\\dot{q}$) พร้อมกัน',
              mathOperationTh: 'ใช้กฎลูกโซ่หลายตัวแปรภายใต้เครื่องหมายอินทิกรัล',
            },
            {
              stepNumber: 2,
              titleTh: 'อินทิเกรตทีละส่วน (Integration by Parts) พจน์ที่สองเพื่อย้ายอนุพันธ์ออกจาก $\\dot{\\eta}(t)$',
              latexMath: '\\int_{t_1}^{t_2} \\frac{\\partial L}{\\partial \\dot{q}} \\frac{d\\eta}{dt}\\,dt = \\left[ \\frac{\\partial L}{\\partial \\dot{q}}\\eta(t) \\right]_{t_1}^{t_2} - \\int_{t_1}^{t_2} \\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial \\dot{q}}\\right)\\eta(t)\\,dt',
              physicalIntuitionTh: 'เราต้องดึงตัวร่วม $\\eta(t)$ ออกมาให้ได้ จึงย้ายอนุพันธ์เวลาไปวางบน $\\partial L / \\partial \\dot{q}$ แทน และเงื่อนไขตรึงปลายในรูปที่ 1.1 ตัดพจน์ขอบทิ้งพอดี',
              mathOperationTh: 'ใช้ $\\int u\\,dv = uv - \\int v\\,du$ และเงื่อนไขขอบ $\\eta(t_1) = \\eta(t_2) = 0$',
              isCrucialLeap: true,
            },
            {
              stepNumber: 3,
              titleTh: 'ดึงตัวร่วม $\\eta(t)$ และสรุปสมการออยเลอร์–ลากรานจ์',
              latexMath: '\\int_{t_1}^{t_2} \\left[ \\frac{\\partial L}{\\partial q} - \\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial \\dot{q}}\\right) \\right] \\eta(t)\\,dt = 0 \\implies \\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial \\dot{q}}\\right) = \\frac{\\partial L}{\\partial q}',
              physicalIntuitionTh: 'เนื่องจากอินทิกรัลต้องเป็นศูนย์สำหรับทุกฟังก์ชัน "ลูกคลื่น" $\\eta(t)$ ใดๆ ก้อนในวงเล็บเหลี่ยมจึงต้องเป็นศูนย์ทุกขณะเวลา $t$',
              mathOperationTh: 'Fundamental Lemma of Calculus of Variations',
            },
          ],
          finalResultLatex: '\\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial \\dot{q}_i}\\right) - \\frac{\\partial L}{\\partial q_i} = 0',
          takeawayTh: 'สมการนี้คงรูปแบบเดิมในทุกระบบพิกัด (Coordinate Invariance) ทำให้แก้โจทย์ TPhO ที่พื้นเอียงเคลื่อนที่หรือพิกัดโค้งได้เร็วกว่าวิธีนิวตันหลายเท่า',
        },
        {
          id: 'deriv-tpho-bead-rotating-hoop',
          topicId: 'tpho-analytical-mechanics',
          titleTh: 'โจทย์ต้นแบบ Morin Ch. 6 & TPhO: ลูกปัดบนห่วงหมุน จุดแยกกิ่ง (Pitchfork Bifurcation) และความถี่การสั่น',
          objectiveTh: 'ใช้ลากรานเจียนหาสมการการเคลื่อนที่ของลูกปัดมวล $m$ ร้อยบนห่วงรัศมี $R$ ที่หมุนรอบแกนดิ่งด้วยอัตราเร็วเชิงมุม $\\omega$ คงที่ พร้อมหาเงื่อนไขสมดุลเสถียรและคาบการสั่นเล็ก',
          proofStyle: 'calculus',
          startingAssumptions: [
            {
              id: 'asm-hoop-1',
              descriptionTh: 'ห่วงรัศมี $R$ หมุนรอบแกนดิ่งด้วย $\\omega$ คงที่ และลูกปัดไถลได้โดยไร้แรงเสียดทาน',
              significanceTh: 'พิกัดอิสระมีเพียงตัวเดียวคือมุม $\\theta$ วัดจากจุดต่ำสุดของห่วง',
            },
            {
              id: 'asm-hoop-2',
              descriptionTh: 'องค์ประกอบความเร็วสองทิศตั้งฉากกัน: ตามแนวเส้นรอบวงห่วง $R\\dot{\\theta}$ และตามแนววงกลมราบ $R\\sin\\theta\\,\\omega$',
              significanceTh: 'สามารถบวกกำลังสองของความเร็วได้ตรงๆ $v^2 = R^2\\dot{\\theta}^2 + R^2\\omega^2\\sin^2\\theta$',
            },
          ],
          steps: [
            {
              stepNumber: 1,
              titleTh: 'เขียนพลังงานจลน์ พลังงานศักย์ และฟังก์ชันลากรานเจียน $L(\\theta, \\dot{\\theta})$',
              latexMath: 'L = T - V = \\frac{1}{2}mR^2\\dot{\\theta}^2 + \\frac{1}{2}mR^2\\omega^2\\sin^2\\theta + mgR\\cos\\theta',
              physicalIntuitionTh: 'เลือกจุดอ้างอิงพลังงานศักย์ $V=0$ ที่จุดศูนย์กลางห่วง ทำให้ที่มุม $\\theta$ จากด้านล่าง $V = -mgR\\cos\\theta$',
              mathOperationTh: 'แทน $v^2 = R^2(\\dot{\\theta}^2 + \\omega^2\\sin^2\\theta)$ ลงใน $T = \\frac{1}{2}mv^2$',
            },
            {
              stepNumber: 2,
              titleTh: 'ประยุกต์สมการออยเลอร์–ลากรานจ์กับพิกัด $\\theta$',
              latexMath: 'mR^2\\ddot{\\theta} = mR^2\\omega^2\\sin\\theta\\cos\\theta - mgR\\sin\\theta \\implies \\ddot{\\theta} = \\sin\\theta\\left(\\omega^2\\cos\\theta - \\frac{g}{R}\\right)',
              physicalIntuitionTh: 'เทอม $\\omega^2\\sin\\theta\\cos\\theta$ คือทอร์กจากแรงหนีศูนย์กลางที่พยายามเหวี่ยงลูกปัดออกด้านข้าง แข่งกับแรงโน้มถ่วง $-\\frac{g}{R}\\sin\\theta$ ที่ดึงลงล่าง',
              mathOperationTh: 'คำนวณ $\\frac{d}{dt}(\\partial L/\\partial\\dot{\\theta}) = \\partial L/\\partial\\theta$',
              isCrucialLeap: true,
            },
            {
              stepNumber: 3,
              titleTh: 'หาจุดสมดุลและวิเคราะห์เสถียรภาพผ่านศักย์ประสิทธิผล $V_{\\text{eff}}(\\theta)$',
              latexMath: 'V_{\\text{eff}}(\\theta) = -mgR\\cos\\theta - \\frac{1}{2}mR^2\\omega^2\\sin^2\\theta \\implies \\cos\\theta_0 = \\frac{g}{R\\omega^2} \\quad (\\omega > \\omega_c = \\sqrt{g/R})',
              physicalIntuitionTh: 'เมื่อ $\\omega < \\omega_c$ จุดต่ำสุด $\\theta=0$ เสถียร แต่ทันทีที่ $\\omega > \\omega_c$ จุด $\\theta=0$ กลายเป็นยอดเขาไม่เสถียรและแตกออกเป็น 2 หลุมสมดุลสมมาตรที่ $\\pm\\theta_0$!',
              mathOperationTh: 'แก้ $\\ddot{\\theta} = 0$ และตรวจเครื่องหมาย $V_{\\text{eff}}\'\'(\\theta_0) > 0$',
            },
            {
              stepNumber: 4,
              titleTh: 'หาความถี่เชิงมุมของการสั่นขนาดเล็กรอบ $\\theta_0$ (กรณี $\\omega > \\omega_c$)',
              latexMath: '\\Omega = \\sqrt{\\frac{V_{\\text{eff}}\'\'(\\theta_0)}{mR^2}} = \\omega\\sin\\theta_0 = \\sqrt{\\omega^2 - \\frac{g^2}{R^2\\omega^2}}',
              physicalIntuitionTh: 'สังเกตลิมิตตรวจสอบแบบ Morin: เมื่อ $\\omega \\to \\omega_c^+$ จะได้ $\\Omega \\to 0$ (Critical Slowing Down) และเมื่อ $\\omega \\gg \\omega_c$ จะได้ $\\theta_0 \\to \\pi/2$ และ $\\Omega \\to \\omega$',
              mathOperationTh: 'กระจายมุมเล็ก $\\theta = \\theta_0 + \\epsilon$ ลงในสมการการเคลื่อนที่',
            },
          ],
          finalResultLatex: '\\cos\\theta_0 = \\frac{g}{R\\omega^2}, \\qquad \\Omega = \\omega\\sin\\theta_0 = \\sqrt{\\omega^2 - \\frac{g^2}{R^2\\omega^2}}',
          takeawayTh: 'รูปแบบศักย์ประสิทธิผล $V_{\\text{eff}} = V - T_{\\text{rot}}$ และการแตกแขนงเสถียรภาพ (Bifurcation) ออกสอบซ้ำบ่อยมากทั้งในปลายค่าย 2 ศูนย์ กทม. และ TPhO!',
        },
      ],
      relatedProblemIds: ['prob-tpho-lagrangian-hoop', 'prob-tpho-double-wedge-lagrangian'],
    },
    {
      id: 'lesson-tpho-mech-2',
      slug: 'tpho-small-oscillations-matrix',
      topicId: 'tpho-analytical-mechanics',
      order: 2,
      titleTh: '1.2 การสั่นหลายองศาเสรี เมทริกซ์โหมดปกติ และเทนเซอร์ความเฉื่อย 3 มิติ (Euler Equations)',
      summaryTh:
        'การตั้งสมการค่าลักษณะเฉพาะ det(V - ω²T) = 0 สำหรับลูกตุ้มคู่และระบบสปริง-มวลหลายตัว และพลศาสตร์วัตถุแข็งเกร็ง 3 มิติด้วยสมการออยเลอร์ (Morin Ch. 6.7 & Ch. 9, K&K Ch. 8)',
      readTimeMinutes: 22,
      theoryMarkdownTh: `
เมื่อระบบมี $N$ องศาเสรีที่ไม่สมมาตร (เช่น **ลูกตุ้มคู่ Double Pendulum** หรือลิ่มติดสปริงที่มีมวลไถลบนผิวเอียง) เราไม่สามารถเดาพิกัดปกติด้วย $x_1 \\pm x_2$ ได้เหมือนในค่าย 1 แต่ต้องใช้ **เมทริกซ์จลน์และเมทริกซ์ศักย์** ตาม *Morin Sec. 6.7* และ *Taylor Ch. 11*

:::figure[tpho-coupled-normal-modes|mint]
**รูปที่ 1.2 (เรขาคณิตโหมดปกติ — Symmetric vs Antisymmetric Modes):** ในโหมดสมมาตร ($\\omega_-$) มวลทั้งสองแกว่งไปด้วยกัน สปริงกลางไม่ยืดหด (เหมือนขาดหายไป) ส่วนในโหมดปฏิสมมาตร ($\\omega_+$) มวลเคลื่อนสวนทางกัน จุดกึ่งกลางสปริงหยุดนิ่ง (Node) ทำให้ค่าคงตัวสปริงประสิทธิผลเพิ่มขึ้น!
:::

### 1. รูปแบบกำลังสองของลากรานเจียนและสมการค่าลักษณะเฉพาะ

:::formula[(1.2)]
$$T \\approx \\frac{1}{2}\\dot{\\mathbf{q}}^\\top \\mathbf{T}\\dot{\\mathbf{q}}, \\qquad V \\approx \\frac{1}{2}\\mathbf{q}^\\top \\mathbf{V}\\mathbf{q} \\implies \\det(\\mathbf{V} - \\omega^2 \\mathbf{T}) = 0$$
$$I_1\\dot{\\omega}_1 - (I_2 - I_3)\\omega_2\\omega_3 = \\tau_1, \\qquad \\text{(วนดัชนี } 1 \\to 2 \\to 3 \\text{)}$$
note: สูตรบนหาความถี่ปกติ $\\omega_k$ สำหรับทุกจำนวนองศาเสรี ส่วนสูตรล่างคือสมการออยเลอร์ 3 มิติในแกนมุขสำคัญ
:::

สมการออยเลอร์–ลากรานจ์ให้สมการเมทริกซ์ $\\mathbf{T}\\ddot{\\mathbf{q}} + \\mathbf{V}\\mathbf{q} = \\mathbf{0}$ เมื่อแทนคำตอบโหมดปกติ $\\mathbf{q}(t) = \\mathbf{a}e^{i\\omega t}$ จะได้สมการค่าลักษณะเฉพาะวางนัยทั่วไป (Generalized Eigenvalue Equation) $\\det(\\mathbf{V} - \\omega^2 \\mathbf{T}) = 0$

### 2. เทนเซอร์ความเฉื่อย (Inertia Tensor) และสมการออยเลอร์ 3 มิติ (Morin Ch. 9, K&K Ch. 8)
ในการหมุน 3 มิติทั่วไป โมเมนตัมเชิงมุม $\\vec{L}$ **ไม่จำเป็นต้องชี้ทิศเดียวกับความเร็วเชิงมุม $\\vec{\\omega}$**! ความสัมพันธ์แท้จริงคือการคูณเมทริกซ์เทนเซอร์ $3\\times 3$:
$$\\vec{L} = \\mathbf{I}\\vec{\\omega}, \\qquad I_{ij} = \\int \\rho(\\vec{r})\\left(r^2\\delta_{ij} - x_i x_j\\right)dV$$
- **แกนมุขสำคัญ (Principal Axes):** เสมอมีแกนตั้งฉาก 3 แกนที่ทำให้ $I_{ij} = 0$ ($i\\neq j$) ส่งผลให้ $\\vec{L} = (I_1\\omega_1, I_2\\omega_2, I_3\\omega_3)$

:::remark[ข้อสังเกตเชิงเรขาคณิต: ทฤษฎีบทแกนกลาง (Tennis Racket / Dzhanibekov Instability)]
เมื่อวัตถุอสมมาตร ($I_1 < I_2 < I_3$) หมุนอิสระในอวกาศ ($\\vec{\\tau}=0$) การรบกวนเล็กๆ รอบแกน $I_1$ หรือ $I_3$ ให้สมการ $\\ddot{\\epsilon} = -\\Omega^2\\epsilon$ (แกว่งเสถียร) แต่รอบ **แกนกลาง $I_2$** ผลคูณ $(I_2 - I_3)(I_1 - I_2) < 0$ เปลี่ยนเครื่องหมายเป็น $\\ddot{\\epsilon} = +\\lambda^2\\epsilon$ — ความเบี่ยงเบนโตแบบเอกซ์โพเนนเชียลจนวัตถุ **พลิกกลับหัวกลางอากาศ**!
:::
      `,
      derivations: [
        {
          id: 'deriv-tpho-double-pendulum-modes',
          topicId: 'tpho-analytical-mechanics',
          titleTh: 'การหาความถี่โหมดปกติของลูกตุ้มคู่ (Double Pendulum) ด้วยเมทริกซ์ $\\det(\\mathbf{V} - \\omega^2\\mathbf{T}) = 0$ และเรขาคณิตโหมดแกว่ง',
          objectiveTh: 'คำนวณความถี่ปกติทั้งสองของลูกตุ้มคู่มวล $m, m$ ยาว $l, l$ เมื่อแกว่งมุมเล็ก พร้อมตีความเรขาคณิตของโหมดอินเฟสและแอนตีเฟส',
          proofStyle: 'dual',
          diagramId: 'tpho-coupled-normal-modes',
          diagramCaptionTh: 'เปรียบเทียบโหมดความถี่ต่ำ (แกว่งเฟสเดียวกัน) กับโหมดความถี่สูง (แกว่งสวนเฟสกัน)',
          startingAssumptions: [
            {
              id: 'asm-dp-1',
              descriptionTh: 'ลูกตุ้มสองท่อนมวลเท่ากัน $m$ และเชือกเบายาวเท่ากัน $l$ แกว่งในระนาบดิ่งด้วยมุมเล็ก $\\theta_1, \\theta_2 \\ll 1$',
              significanceTh: 'ประมาณ $\\cos(\\theta_1 - \\theta_2) \\approx 1$ ในพลังงานจลน์ และ $\\cos\\theta_i \\approx 1 - \\theta_i^2/2$ ในพลังงานศักย์',
            },
          ],
          steps: [
            {
              stepNumber: 1,
              titleTh: 'เขียนพลังงานจลน์ $T$ และศักย์ $V$ จนถึงพจน์กำลังสองของ $\\theta_1, \\theta_2$',
              latexMath: 'T \\approx \\frac{1}{2}ml^2\\left(2\\dot{\\theta}_1^2 + \\dot{\\theta}_2^2 + 2\\dot{\\theta}_1\\dot{\\theta}_2\\right), \\qquad V \\approx \\frac{1}{2}mgl\\left(2\\theta_1^2 + \\theta_2^2\\right)',
              physicalIntuitionTh: 'มวลบนมีศักย์ $mgl\\theta_1^2/2$ ส่วนมวลล่างยกสูงขึ้นจากทั้งมุมบนและล่าง รวมเป็น $mgl(\\theta_1^2 + \\theta_2^2)/2$',
              mathOperationTh: 'ใช้ความเร็ว $v_2^2 = l^2(\\dot{\\theta}_1^2 + \\dot{\\theta}_2^2 + 2\\dot{\\theta}_1\\dot{\\theta}_2\\cos(\\theta_1-\\theta_2))$',
            },
            {
              stepNumber: 2,
              titleTh: 'ถอดเมทริกซ์สมมาตร $\\mathbf{T}$ และ $\\mathbf{V}$ แล้วตั้งดีเทอร์มิแนนต์ $\\det(\\mathbf{V} - \\omega^2\\mathbf{T}) = 0$',
              latexMath: '\\mathbf{T} = ml^2\\begin{pmatrix} 2 & 1 \\\\ 1 & 1 \\end{pmatrix}, \\quad \\mathbf{V} = mgl\\begin{pmatrix} 2 & 0 \\\\ 0 & 1 \\end{pmatrix} \\implies \\det\\begin{pmatrix} 2(\\omega_0^2 - \\omega^2) & -\\omega^2 \\\\ -\\omega^2 & \\omega_0^2 - \\omega^2 \\end{pmatrix} = 0',
              physicalIntuitionTh: 'กำหนด $\\omega_0^2 = g/l$ เพื่อให้สมการไร้มิติและคำนวณง่ายขึ้นมาก',
              mathOperationTh: 'อ่านค่าสัมประสิทธิ์หน้า $\\dot{\\theta}_i\\dot{\\theta}_j$ (ระวังตัวประกอบ $\\frac{1}{2}$ สำหรับพจน์ไขว้!)',
              isCrucialLeap: true,
            },
            {
              stepNumber: 3,
              titleTh: 'แก้สมการกำลังสองของ $\\omega^2$ และตีความไอเกนเวกเตอร์เชิงเรขาคณิต',
              latexMath: '2(\\omega_0^2 - \\omega^2)^2 - \\omega^4 = 0 \\implies \\sqrt{2}(\\omega_0^2 - \\omega^2) = \\pm\\omega^2 \\implies \\omega^2 = \\frac{\\sqrt{2}}{\\sqrt{2}\\pm 1}\\omega_0^2 = (2 \\mp \\sqrt{2})\\frac{g}{l}',
              physicalIntuitionTh: 'โหมดช้า $\\omega_- = \\sqrt{2-\\sqrt{2}}\\,\\omega_0$ แกว่งไปทางเดียวกัน ($\\theta_2 = +\\sqrt{2}\\theta_1$) ส่วนโหมดเร็ว $\\omega_+ = \\sqrt{2+\\sqrt{2}}\\,\\omega_0$ แกว่งสวนทางกัน ($\\theta_2 = -\\sqrt{2}\\theta_1$)',
              mathOperationTh: 'คอนจูเกตส่วน $\\frac{\\sqrt{2}}{\\sqrt{2}\\pm 1} = 2 \\mp \\sqrt{2}$',
            },
          ],
          finalResultLatex: '\\omega_{\\pm} = \\sqrt{(2 \\pm \\sqrt{2})\\frac{g}{l}}',
          takeawayTh: 'ขั้นตอน 3 บรรทัด (เขียน $T,V$ กำลังสอง → อ่านเมทริกซ์ $\\mathbf{T},\\mathbf{V}$ → แก้ $\\det(\\mathbf{V}-\\omega^2\\mathbf{T})=0$) คือสูตรสำเร็จที่เก็บคะแนนเต็มข้อสอบการสั่นหลายตัวของ TPhO',
        },
      ],
      relatedProblemIds: ['prob-tpho-normal-modes-cart-pendulum'],
    },
    {
      id: 'lesson-tpho-mech-3',
      slug: 'tpho-continuum-elasticity-fluids',
      topicId: 'tpho-analytical-mechanics',
      order: 3,
      titleTh: '1.3 กลศาสตร์ของไหลขั้นสูง ความตึงผิว ความหนืด และความยืดหยุ่นของของแข็ง',
      summaryTh:
        'สมการความดันยัง–ลาปลาซ (Young-Laplace) ความสูงคาปิลลารี กฎความหนืดของนิวตันและการไหลแบบปัวซีย์ (Poiseuille Flow) มอดุลัสยัง-บัลก์ และความเร็วคลื่นยืดหยุ่นในแท่งแข็ง',
      readTimeMinutes: 20,
      theoryMarkdownTh: `
ในข้อสอบ **TPhO** และ **สอวน. ค่าย 2** หัวข้อที่มักเป็นตัวตัดสินเหรียญทองแดง–เหรียญทองคือ **กลศาสตร์ตัวกลางต่อเนื่อง (Continuum Mechanics)** ได้แก่ ความตึงผิว ความหนืด และความยืดหยุ่นของของแข็ง ซึ่งต้องใช้การตั้งสมดุลแรงบนชิ้นส่วนขนาดเล็ก $dr$ หรือ $dx$

:::figure[bernoulli-streamtube-work|sky]
**รูปที่ 1.3 (เรขาคณิตท่อกระแสและปริมาตรควบคุมของไหล):** การเทียบสมดุลงาน–พลังงานในของไหลอุดมคติ (แบร์นูลลี) กับสมดุลแรงดัน–แรงเฉือนหนืดบนแกนทรงกระบอกรัศมี $r$ ในของไหลหนืด (ปัวซีย์) ล้วนใช้แนวคิดตัดปริมาตรควบคุมขนาดเล็กแบบเดียวกัน!
:::

### 1. ความตึงผิว ความหนืด และความยืดหยุ่น (Continuum Master Equations)

:::formula[(1.3)]
$$\\Delta P = P_{\\text{in}} - P_{\\text{out}} = \\gamma\\left(\\frac{1}{R_1} + \\frac{1}{R_2}\\right), \\qquad Q = \\frac{\\pi R^4 \\Delta P}{8\\eta L}$$
$$v_{\\text{rod}} = \\sqrt{\\frac{Y}{\\rho}}, \\qquad v_{\\text{fluid}} = \\sqrt{\\frac{B}{\\rho}} \\quad \\left(B = -V\\frac{dP}{dV}\\right)$$
note: สูตรซ้ายบนคือสมการยัง–ลาปลาซ (หยดน้ำ $2\\gamma/R$, ฟองสบู่ $4\\gamma/R$) ส่วนขวาบนคือกฎฮาเกน–ปัวซีย์ ($Q \\propto R^4$)
:::

- **กฎจูริน (Jurin's Law)** ของหลอดคาปิลลารีรัศมี $r$ มุมสัมผัส $\\theta_c$: $h = \\frac{2\\gamma\\cos\\theta_c}{\\rho g r}$
- **แรงเฉือนความหนืดและโปรไฟล์ความเร็วพาราโบลา:** $\\tau = \\eta\\left|\\frac{dv}{dr}\\right|$ ให้ $v(r) = \\frac{\\Delta P}{4\\eta L}(R^2 - r^2)$ โดยความเร็วเฉลี่ยเท่ากับครึ่งหนึ่งของความเร็วสูงสุดกลางท่อพอดี ($v_{\\text{avg}} = \\frac{1}{2}v_{\\max}$)
- **ความยืดหยุ่นของของแข็ง:** ความเค้น $\\sigma = F/A$, ความเครียด $\\varepsilon = \\Delta L/L$, มอดุลัสยัง $Y = \\sigma/\\varepsilon$, และพลังงานศักย์ยืดหยุ่นต่อหน่วยปริมาตร $u = \\frac{1}{2}\\sigma\\varepsilon = \\frac{1}{2}Y\\varepsilon^2 = \\frac{\\sigma^2}{2Y}$

:::remark[ข้อสังเกต TPhO: ความต้านทานของไหลเทียบเท่าวงจรไฟฟ้า!]
จาก $Q = \\frac{\\pi R^4 \\Delta P}{8\\eta L}$ หากมอง $\\Delta P$ เป็นความต่างศักย์ $V$ และ $Q$ เป็นกระแส $I$ จะได้ **ความต้านทานของไหล** $R_{\\text{fluid}} = \\frac{8\\eta L}{\\pi R^4}$ ทำให้เราสามารถยุบท่อแคบ–กว้างที่ต่ออนุกรมหรือขนานกันได้เหมือนตัวต้านทานในวงจรไฟฟ้าทันที — และระวังว่าหากรัศมีท่อเล็กลงครึ่งหนึ่ง ความต้านทานจะพุ่งขึ้นถึง **$2^4 = 16$ เท่า**!
:::
      `,
      derivations: [
        {
          id: 'deriv-tpho-poiseuille-flow',
          topicId: 'tpho-analytical-mechanics',
          titleTh: 'การพิสูจน์โปรไฟล์ความเร็วพาราโบลาและกฎปัวซีย์ (Hagen–Poiseuille Law) จากสมดุลแรงเฉือน',
          objectiveTh: 'หาการกระจายความเร็ว $v(r)$ และอัตราการไหลเชิงปริมาตร $Q$ ของของไหลหนืดในท่อทรงกระบอกรัศมี $R$ จากหลักการพื้นฐาน',
          proofStyle: 'calculus',
          startingAssumptions: [
            {
              id: 'asm-pois-1',
              descriptionTh: 'การไหลแบบราบเรียบสม่ำเสมอ (Steady Laminar Flow) ของไหลอัดตัวไม่ได้ และความเร็วที่ผนังท่อเป็นศูนย์ (No-slip condition: $v(R)=0$)',
              significanceTh: 'แรงผลักจากความดันบนแกนทรงกระบอกของไหลรัศมี $r$ สมดุลพอดีกับแรงหนืดที่ผิวข้าง',
            },
          ],
          steps: [
            {
              stepNumber: 1,
              titleTh: 'ตั้งสมดุลแรงบนทรงกระบอกของไหลรัศมี $r$ ยาว $L$',
              latexMath: '\\Delta P (\\pi r^2) = \\left(-\\eta \\frac{dv}{dr}\\right)(2\\pi r L) \\implies \\frac{dv}{dr} = -\\frac{\\Delta P}{2\\eta L} r',
              physicalIntuitionTh: 'ความเร็วสูงสุดที่กลางท่อและลดลงเมื่อ $r$ เพิ่มขึ้น ดังนั้น $dv/dr < 0$ จึงใส่เครื่องหมายลบเพื่อให้แรงต้านเป็นบวก',
              mathOperationTh: 'จับแรงดันที่หน้าตัด $\\pi r^2$ เท่ากับแรงเฉือนบนพื้นที่ผิวข้าง $2\\pi r L$',
            },
            {
              stepNumber: 2,
              titleTh: 'อินทิเกรตหาความเร็ว $v(r)$ โดยใช้เงื่อนไขขอบ $v(R) = 0$',
              latexMath: '\\int_{v(r)}^{0} dv = -\\frac{\\Delta P}{2\\eta L} \\int_r^R r\'\\,dr\' \\implies v(r) = \\frac{\\Delta P}{4\\eta L}(R^2 - r^2)',
              physicalIntuitionTh: 'ได้โปรไฟล์ความเร็วรูปพาราโบลา โดยความเร็วสูงสุดกลางท่อคือ $v_{\\max} = \\frac{\\Delta P R^2}{4\\eta L}$',
              mathOperationTh: 'อินทิเกรตจำกัดเขตจาก $r$ ถึงขอบท่อ $R$',
              isCrucialLeap: true,
            },
            {
              stepNumber: 3,
              titleTh: 'อินทิเกรตหาอัตราการไหลเชิงปริมาตรรวม $Q = \\int_0^R v(r)\\,2\\pi r\\,dr$',
              latexMath: 'Q = \\frac{\\pi \\Delta P}{2\\eta L} \\int_0^R (R^2 r - r^3)\\,dr = \\frac{\\pi \\Delta P}{2\\eta L}\\left(\\frac{R^4}{2} - \\frac{R^4}{4}\\right) = \\frac{\\pi R^4 \\Delta P}{8\\eta L}',
              physicalIntuitionTh: 'สังเกตว่าความเร็วเฉลี่ย $v_{\\text{avg}} = Q/(\\pi R^2) = \\frac{1}{2}v_{\\max}$ พอดี!',
              mathOperationTh: 'รวมอัตราการไหลผ่านวงแหวนบาง $dA = 2\\pi r\\,dr$',
            },
          ],
          finalResultLatex: 'v(r) = \\frac{\\Delta P}{4\\eta L}(R^2 - r^2), \\qquad Q = \\frac{\\pi R^4 \\Delta P}{8\\eta L}',
          takeawayTh: 'ข้อสอบ สอวน. และ TPhO ชอบนำกฎปัวซีย์ไปผสมกับถังน้ำรั่ว (แก้สมการ $dh/dt \\propto -h$) หรือการต่อท่อแคบ-กว้างอนุกรมกัน!',
        },
      ],
      relatedProblemIds: ['prob-tpho-soap-bubble-coalesce', 'prob-tpho-poiseuille-tank'],
    },
  ],
};

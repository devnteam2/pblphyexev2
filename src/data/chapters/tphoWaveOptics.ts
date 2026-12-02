// src/data/chapters/tphoWaveOptics.ts
import { Topic } from '@/types/curriculum';

export const TPHO_WAVE_OPTICS_TOPIC: Topic = {
  id: 'tpho-wave-optics',
  track: 'camp-2-tpho',
  titleTh: '4. แสงเชิงคลื่น การแทรกสอด การเลี้ยวเบน และโพลาไรเซชัน (Physical & Wave Optics)',
  subtitleTh: 'Phasors, Thin Films, Michelson/Fabry-Pérot, Fraunhofer Diffraction, Gratings & Fresnel (Griffiths Ch. 9, Serway, IPhO/TPhO)',
  iconName: 'Sun',
  colorAccent: '#A855F7',
  descriptionTh:
    'แสงเชิงฟิสิกส์ที่ออกสอบทั้งภาคทฤษฎีและภาคปฏิบัติใน TPhO: การรวมเฟสเซอร์เชิงซ้อน ฟิล์มบาง วงแหวนนิวตัน ไมเคิลสันอินเทอร์เฟอโรมิเตอร์ การเลี้ยวเบนสลิตเดี่ยว-เกรตติง เกณฑ์เรย์ลีห์ และสมการเฟรสเนล-โพลาไรเซชัน',
  lessons: [
    {
      id: 'lesson-tpho-optics-1',
      slug: 'tpho-interference-thinfilm-interferometers',
      topicId: 'tpho-wave-optics',
      order: 1,
      titleTh: '4.1 เฟสเซอร์เชิงซ้อน การแทรกสอดฟิล์มบาง วงแหวนนิวตัน และอินเทอร์เฟอโรมิเตอร์',
      summaryTh:
        'ความยาวเส้นทางเชิงแสง (OPL) การกลับเฟส π ที่รอยต่อ n₁ < n₂ วงแหวนนิวตัน การวัดดัชนีหักเหด้วยไมเคิลสันอินเทอร์เฟอโรมิเตอร์ และการสะท้อนหลายครั้งในฟาบรี-เปโรต์',
      readTimeMinutes: 20,
      theoryMarkdownTh: `
ในข้อสอบ **TPhO ทั้งภาคทฤษฎีและภาคปฏิบัติ** แสงเชิงคลื่น (Physical Optics) เป็นหนึ่งในหมวดที่ออกสอบถี่ที่สุด โดยเฉพาะการวัดความยาวคลื่นและดัชนีหักเหผ่านการแทรกสอดของเฟสคลื่น (อ้างอิง *Griffiths Ch. 9* และ *Serway Ch. 37–38* ใน Google Drive)

### 1. ความยาวเส้นทางเชิงแสง (Optical Path Length) และการรวมคลื่นด้วยจำนวนเชิงซ้อน
เมื่อคลื่นเดินทางระยะทางจริง $L$ ในตัวกลางดัชนีหักเห $n$ เฟสที่เปลี่ยนไปคือ $\\Delta\\phi = k_0 (n L) = \\frac{2\\pi}{\\lambda_0}\\,\\text{OPL}$
การซ้อนทับของคลื่นอาพันธ์ $N$ ขบวนที่มีแอมพลิจูด $E_0$ และเฟสต่างกันทีละ $\\delta$:
$$E_{\\text{tot}} = E_0 \\sum_{j=0}^{N-1} e^{ij\\delta} = E_0 \\frac{1 - e^{iN\\delta}}{1 - e^{i\\delta}} \\implies I(\\delta) = I_0 \\left(\\frac{\\sin(N\\delta/2)}{\\sin(\\delta/2)}\\right)^2$$
- กรณี $N = 2$ (สลิตคู่ยัง): $I = 4I_0\\cos^2(\\delta/2)$ โดย $\\delta = \\frac{2\\pi}{\\lambda}d\\sin\\theta$

### 2. การแทรกสอดฟิล์มบาง (Thin-Film Interference) และวงแหวนนิวตัน
เมื่อแสงตกกระทบฟิล์มดัชนีหักเห $n_f$ หนา $t$ ด้วยมุมหักเห $\\theta_t$ ภายในฟิล์ม ผลต่างเส้นทางเชิงแสงคือ:
$$\\Delta(\\text{OPL}) = 2 n_f t \\cos\\theta_t$$
**กฎการกลับเฟส $\\pi$ (เทียบเท่า $\\lambda/2$):** เกิดขึ้นเมื่อคลื่นสะท้อนจากตัวกลางที่ **ดัชนีหักเหสูงกว่า** ($n_{\\text{incident}} < n_{\\text{reflect}}$)
- **วงแหวนนิวตัน (Newton's Rings):** เลนส์นูนรัศมีความโค้ง $R$ วางบนแผ่นกระจกราบ ช่องอากาศหนา $t(r) \\approx \\frac{r^2}{2R}$
  - มีการกลับเฟส $\\pi$ เพียง 1 ครั้งที่แผ่นกระจกล่าง $\\implies$ จุดกลาง ($r=0$) เป็น **จุดมืด** และรัศมีวงแหวนมืดลำดับ $m$ คือ $r_m = \\sqrt{m\\lambda R}$ (ในของเหลวดัชนี $n$ จะหดลงเป็น $\\sqrt{m\\lambda R/n}$!)

### 3. อินเทอร์เฟอโรมิเตอร์ไมเคิลสัน (Michelson) และฟาบรี–เปโรต์ (Fabry–Pérot)
- **ไมเคิลสัน:** เลื่อนกระจกไประยะ $\\Delta x$ เส้นทางไป–กลับเปลี่ยน $2\\Delta x$ จำนวนแถบที่เลื่อนผ่านคือ $\\Delta m = \\frac{2\\Delta x}{\\lambda}$ และหากใส่หลอดแก๊สยาว $L$ ดัชนี $n$ ในแขนหนึ่ง แถบจะเลื่อน $\\Delta m = \\frac{2(n-1)L}{\\lambda}$
- **ฟาบรี–เปโรต์ (การแทรกสอดหลายลำแสง Multiple-Beam):** กระจกขนานสะท้อนแสงสัมประสิทธิ์ $R$ ห่างกัน $d$ ให้ฟังก์ชันแอร์รี (Airy Function):
  $$\\frac{I_t}{I_0} = \\frac{1}{1 + F\\sin^2(\\delta/2)}, \\qquad F = \\frac{4R}{(1-R)^2}, \\qquad \\delta = \\frac{4\\pi n d\\cos\\theta}{\\lambda}$$
      `,
      derivations: [
        {
          id: 'deriv-tpho-n-slit-phasor',
          topicId: 'tpho-wave-optics',
          titleTh: 'การพิสูจน์ฟังก์ชันความเข้ม $N$ แหล่งกำเนิดอาพันธ์ด้วยอนุกรมเรขาคณิตเชิงซ้อน',
          objectiveTh: 'พิสูจน์ $I(\\delta) = I_0 \\frac{\\sin^2(N\\delta/2)}{\\sin^2(\\delta/2)}$ ซึ่งใช้ได้ทั้งกับสลิตคู่ เกรตติงเลี้ยวเบน และขยายสู่สลิตเดี่ยวเมื่อ $N \\to \\infty$',
          startingAssumptions: [
            {
              id: 'asm-nslit-1',
              descriptionTh: 'แหล่งกำเนิดอาพันธ์ $N$ แหล่งเรียงระยะห่างเท่ากัน $d$ ในบริเวณฟาร์ฟิลด์ (Fraunhofer regime) ทำให้แต่ละแหล่งมีเฟสต่างกัน $\\delta = \\frac{2\\pi}{\\lambda}d\\sin\\theta$',
              significanceTh: 'สามารถบวกสนามไฟฟ้าในรูปอนุกรมเรขาคณิตเชิงซ้อนได้ตรงๆ',
            },
          ],
          steps: [
            {
              stepNumber: 1,
              titleTh: 'เขียนสนามไฟฟ้ารวมในรูปผลบวกอนุกรมเรขาคณิตเชิงซ้อน',
              latexMath: '\\tilde{E} = E_0\\left(1 + e^{i\\delta} + e^{i2\\delta} + \\dots + e^{i(N-1)\\delta}\\right) = E_0 \\frac{e^{iN\\delta} - 1}{e^{i\\delta} - 1}',
              physicalIntuitionTh: 'แต่ละเทอม $e^{ij\\delta}$ คือเวกเตอร์เฟสเซอร์ความยาว $E_0$ ที่หมุนมุมเพิ่มขึ้นทีละ $\\delta$',
              mathOperationTh: 'ใช้สูตรผลบวกอนุกรมเรขาคณิต $\\sum_{j=0}^{N-1} r^j = \\frac{r^N - 1}{r - 1}$',
            },
            {
              stepNumber: 2,
              titleTh: 'ดึงตัวร่วมครึ่งเฟสออกมาทั้งเศษและส่วนเพื่อแปลงเป็นฟังก์ชันไซน์',
              latexMath: '\\tilde{E} = E_0 \\frac{e^{iN\\delta/2}\\left(e^{iN\\delta/2} - e^{-iN\\delta/2}\\right)}{e^{i\\delta/2}\\left(e^{i\\delta/2} - e^{-i\\delta/2}\\right)} = E_0 e^{i(N-1)\\delta/2} \\frac{\\sin(N\\delta/2)}{\\sin(\\delta/2)}',
              physicalIntuitionTh: 'แฟกเตอร์ $e^{i(N-1)\\delta/2}$ เป็นเพียงเฟสเฉลี่ยของระบบซึ่งมีขนาดเท่ากับ 1 เมื่อคิดความเข้มแสง!',
              mathOperationTh: 'ใช้เอกลักษณ์ออยเลอร์ $e^{i\\alpha} - e^{-i\\alpha} = 2i\\sin\\alpha$',
              isCrucialLeap: true,
            },
            {
              stepNumber: 3,
              titleTh: 'คำนวณความเข้มแสง $I \\propto |\\tilde{E}|^2$',
              latexMath: 'I(\\delta) = I_0 \\left(\\frac{\\sin(N\\delta/2)}{\\sin(\\delta/2)}\\right)^2, \\qquad I_{\\max} = N^2 I_0',
              physicalIntuitionTh: 'เมื่อ $N$ เพิ่มขึ้น ยอดสว่างหลักจะสูงขึ้นเป็น $N^2$ และแคบลงเป็น $1/N$ ทำให้เกรตติงแยกสีแสงได้คมชัดมาก!',
              mathOperationTh: 'ใช้ลิมิต $\\lim_{\\delta\\to 0}\\frac{\\sin(N\\delta/2)}{\\sin(\\delta/2)} = N$',
            },
          ],
          finalResultLatex: 'I(\\theta) = I_0 \\left(\\frac{\\sin(N\\delta/2)}{\\sin(\\delta/2)}\\right)^2, \\qquad \\delta = \\frac{2\\pi d\\sin\\theta}{\\lambda}',
          takeawayTh: 'หากซอยสลิตเดี่ยวกว้าง $a$ เป็น $N \\to \\infty$ แหล่งย่อยระยะ $d = a/N$ เฟสรวม $\\beta = \\frac{\\pi a\\sin\\theta}{\\lambda}$ จะเปลี่ยนตัวส่วน $\\sin(\\beta/N) \\to \\beta/N$ ได้สูตรเลี้ยวเบนสลิตเดี่ยว $I_0(\\sin\\beta/\\beta)^2$ ทันที!',
        },
      ],
      relatedProblemIds: ['prob-tpho-newton-rings-liquid', 'prob-tpho-michelson-gas-index'],
    },
    {
      id: 'lesson-tpho-optics-2',
      slug: 'tpho-diffraction-grating-polarization',
      topicId: 'tpho-wave-optics',
      order: 2,
      titleTh: '4.2 การเลี้ยวเบนฟรอนโฮเฟอร์ เกรตติง กำลังแยกชัด เกณฑ์เรย์ลีห์ และสมการเฟรสเนล',
      summaryTh:
        'การหักล้างแบบ Missing Orders ในสลิตคู่ที่มีความกว้างจำกัด กำลังแยกชัดของเกรตติง R = mN เกณฑ์เรย์ลีห์ของช่องกลม และโพลาไรเซชัน-มุมบริวสเตอร์-สมการเฟรสเนล (Griffiths Sec. 9.3.3)',
      readTimeMinutes: 20,
      theoryMarkdownTh: `
### 1. การเลี้ยวเบนสลิตเดี่ยวและการผสมสลิตหลายช่อง (Diffraction Envelope)
เมื่อช่องสลิตแต่ละช่องมีความกว้างจำกัด $a$ และระยะห่างศูนย์กลางสลิตคือ $d$ ความเข้มแสงบนฉากไกลคือผลคูณระหว่าง **แฟกเตอร์เลี้ยวเบนของสลิตเดี่ยว** และ **แฟกเตอร์แทรกสอดของ $N$ สลิต**:
$$I(\\theta) = I_{\\max} \\underbrace{\\left(\\frac{\\sin\\beta}{\\beta}\\right)^2}_{\\text{Diffraction Envelope}} \\underbrace{\\left(\\frac{\\sin N\\alpha}{N\\sin\\alpha}\\right)^2}_{\\text{Interference Peaks}}, \\qquad \\beta = \\frac{\\pi a\\sin\\theta}{\\lambda}, \\quad \\alpha = \\frac{\\pi d\\sin\\theta}{\\lambda}$$
- **แถบสว่างหาย (Missing Orders):** แถบสว่างลำดับที่ $m$ ของการแทรกสอด ($d\\sin\\theta = m\\lambda$) จะหายไปเมื่อตกตรงกับแถบมืดของการเลี้ยวเบน ($a\\sin\\theta = p\\lambda$) นั่นคือเมื่อ $\\frac{m}{p} = \\frac{d}{a}$ เป็นจำนวนเต็ม!

### 2. กำลังแยกชัดของเกรตติงและเกณฑ์เรย์ลีห์ (Resolving Power & Rayleigh Criterion)
- **เกรตติงเลี้ยวเบน $N$ เส้น:** ยอดสว่างลำดับที่ $m$ มีความกว้างเชิงมุม $\\Delta\\theta = \\frac{\\lambda}{Nd\\cos\\theta}$ ตามเกณฑ์เรย์ลีห์ เกรตติงแยกความยาวคลื่น $\\lambda$ กับ $\\lambda + \\Delta\\lambda$ ได้เมื่อ:
  $$R \\equiv \\frac{\\lambda}{\\Delta\\lambda} = mN$$
- **ช่องเปิดวงกลมเส้นผ่านศูนย์กลาง $D$ (Airy Disk):** มุมมืดแรกคือ $\\sin\\theta_{\\min} \\approx 1.22\\frac{\\lambda}{D}$ (มาจากรากแรกของฟังก์ชันเบสเซล $J_1(3.8317)=0$ ที่ $3.8317/\\pi \\approx 1.22$!)

### 3. โพลาไรเซชัน สมการเฟรสเนล และมุมบริวสเตอร์ (Griffiths Sec. 9.3.3)
- **กฎของมาลุส:** $I = I_0\\cos^2\\theta$ (ผ่านโพลาไรเซอร์ 2 แผ่นทำมุม $\\theta$; แสงไม่โพลาไรซ์ผ่านแผ่นแรกเหลือ $I_0/2$)
- **แผ่นหน่วงคลื่น (Quarter-Wave Plate):** หนา $d = \\frac{\\lambda}{4|n_e - n_o|}$ แปลงแสงโพลาไรซ์เชิงเส้นมุม $45^\\circ$ เป็นแสงโพลาไรซ์วงกลม!
- **มุมบริวสเตอร์ (Brewster's Angle):** ที่มุมตกกระทบ $\\tan\\theta_B = n_2/n_1$ รังสีสะท้อนตั้งฉากกับรังสีหักเห ($\\theta_B + \\theta_t = 90^\\circ$) ทำให้องค์ประกอบ $p$-polarized ไม่สะท้อนเลย ($r_\\parallel = 0$) แสงสะท้อนจึงเป็นโพลาไรซ์เชิงเส้น $100\\%$!
      `,
      derivations: [
        {
          id: 'deriv-tpho-grating-resolving-power',
          topicId: 'tpho-wave-optics',
          titleTh: 'การพิสูจน์กำลังแยกชัดของเกรตติงเลี้ยวเบน $R = \\frac{\\lambda}{\\Delta\\lambda} = mN$ จากเกณฑ์เรย์ลีห์',
          objectiveTh: 'เชื่อมโยงความกว้างแถบสว่างหลักของเกรตติง $N$ เส้นกับสมการเกรตติง $d\\sin\\theta = m\\lambda$ เพื่อพิสูจน์ว่ากำลังแยกชัดไม่ขึ้นกับระยะ $d$ แต่ขึ้นกับ $mN$ เท่านั้น',
          startingAssumptions: [
            {
              id: 'asm-grat-1',
              descriptionTh: 'เกรตติงมีร่องทั้งหมด $N$ ร่อง ระยะห่างร่อง $d$ รับแสงความยาวคลื่นใกล้เคียงกัน $\\lambda$ และ $\\lambda + \\Delta\\lambda$',
              significanceTh: 'ตามเกณฑ์เรย์ลีห์ ยอดสว่างหลักลำดับ $m$ ของ $\\lambda + \\Delta\\lambda$ ต้องตกทับแถบมืดแรกข้างยอดลำดับ $m$ ของ $\\lambda$',
            },
          ],
          steps: [
            {
              stepNumber: 1,
              titleTh: 'หาความกว้างครึ่งฐานเชิงเฟสจากยอดสว่างหลักลำดับ $m$ ไปยังแถบมืดแรก',
              latexMath: '\\text{ยอดหลัก: } \\frac{N\\delta}{2} = N(m\\pi) \\implies \\text{แถบมืดแรก: } \\frac{N(\\delta + \\Delta\\delta)}{2} = N m\\pi + \\pi \\implies \\Delta\\delta = \\frac{2\\pi}{N}',
              physicalIntuitionTh: 'ระหว่างยอดสว่างหลักสองยอดมีแถบมืดคั่น $N-1$ แถบ ทำให้ระยะห่างเฟสถึงแถบมืดแรกแคบลงเป็น $2\\pi/N$',
              mathOperationTh: 'จับตัวเศษ $\\sin(N\\delta/2) = 0$ ที่จุดถัดจากยอดหลัก',
            },
            {
              stepNumber: 2,
              titleTh: 'แปลงผลต่างเฟส $\\Delta\\delta$ เป็นผลต่างมุม $\\Delta\\theta_{\\text{min}}$',
              latexMath: '\\delta = \\frac{2\\pi d\\sin\\theta}{\\lambda} \\implies \\Delta\\delta = \\frac{2\\pi d\\cos\\theta}{\\lambda}\\Delta\\theta = \\frac{2\\pi}{N} \\implies \\Delta\\theta = \\frac{\\lambda}{Nd\\cos\\theta}',
              physicalIntuitionTh: 'สังเกตว่า $Nd = W$ คือความกว้างรวมของเกรตติงทั้งหมดที่แสงส่องถึง — ยิ่งส่องโดนหลายเส้น ยอดยิ่งคม!',
              mathOperationTh: 'หาอนุพันธ์ของ $\\delta$ เทียบกับมุม $\\theta$',
              isCrucialLeap: true,
            },
            {
              stepNumber: 3,
              titleTh: 'เทียบกับมุมที่แยกออกของ $\\lambda + \\Delta\\lambda$ จาก $d\\sin\\theta = m\\lambda$',
              latexMath: 'd\\cos\\theta\\,\\Delta\\theta = m\\Delta\\lambda \\implies d\\cos\\theta\\left(\\frac{\\lambda}{Nd\\cos\\theta}\\right) = m\\Delta\\lambda \\implies R = \\frac{\\lambda}{\\Delta\\lambda} = mN',
              physicalIntuitionTh: 'กำลังแยกชัด $R = mN = \\frac{\\Delta(\\text{OPL})_{\\max}}{\\lambda}$ เท่ากับผลต่างเส้นทางเชิงแสงสูงสุดระหว่างร่องแรกกับร่องสุดท้ายในหน่วย $\\lambda$!',
              mathOperationTh: 'แทน $\\Delta\\theta$ แล้วตัด $d\\cos\\theta$ ทิ้ง',
            },
          ],
          finalResultLatex: 'R = \\frac{\\lambda}{\\Delta\\lambda} = mN',
          takeawayTh: 'ข้อสอบภาคปฏิบัติ TPhO มักให้วัดความยาวคลื่นเลเซอร์หรือระยะร่องของแผ่น CD/DVD ด้วยสมการเกรตติงและให้วิเคราะห์กำลังแยกชัดพร้อมกัน',
        },
      ],
      relatedProblemIds: ['prob-tpho-grating-missing-orders'],
    },
  ],
};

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

:::definition[นิยาม 4.1: ความยาวเส้นทางเชิงแสง (Optical Path Length: OPL) และกฎกลับเฟส $\\pi$]
เมื่อคลื่นเดินทางระยะทางจริง $L$ ในตัวกลางดัชนีหักเห $n$ ความยาวเส้นทางเชิงแสงคือ $\\text{OPL} = nL$ ซึ่งเปลี่ยนเฟสไป $\\Delta\\phi = \\frac{2\\pi}{\\lambda_0}\\,\\text{OPL}$ และเมื่อคลื่นสะท้อนจากรอยต่อสู่ตัวกลางที่ **ดัชนีหักเหสูงกว่า** ($n_{\\text{incident}} < n_{\\text{reflect}}$) เฟสจะกระโดดเพิ่มอีก $\\pi$ (เทียบเท่า $\\lambda_0/2$)
:::

### 1. เรขาคณิตรูปหลายเหลี่ยมเฟสเซอร์ (Phasor Polygon) และวงแหวนนิวตัน

:::figure[tpho-phasor-polygon-newtons-rings|lavender]
**รูปที่ 4.1 (เรขาคณิตการแทรกสอด $N$ สลิตและวงแหวนนิวตัน):** (ซ้าย) เวกเตอร์เฟสเซอร์ $N$ เส้นยาวเท่ากัน $E_0$ ทำมุมเอียงต่อกันทีละ $\\delta$ วางแนบในวงกลมรัศมี $R_p$ ได้ขนาดลัพธ์จากอัตราส่วนคอร์ด $E_{\\text{tot}} = 2R_p\\sin(N\\delta/2) = E_0\\frac{\\sin(N\\delta/2)}{\\sin(\\delta/2)}$! (ขวา) ทฤษฎีบทคอร์ดตัดกันในวงกลมรัศมี $R$ ให้ $r^2 = t(2R - t) \\approx 2Rt$ เป็นที่มาของรัศมีวงแหวนนิวตัน!
:::

:::formula[(4.1)]
$$I(\\delta) = I_0 \\left(\\frac{\\sin(N\\delta/2)}{\\sin(\\delta/2)}\\right)^2, \\qquad \\Delta(\\text{OPL})_{\\text{film}} = 2 n_f t \\cos\\theta_t$$
$$r_m^{\\text{dark}} = \\sqrt{\\frac{m\\lambda R}{n}}, \\qquad \\frac{I_t}{I_0} = \\frac{1}{1 + F\\sin^2(\\delta/2)} \\;\\left(F = \\frac{4R}{(1-R)^2}\\right)$$
note: ไมเคิลสันอินเทอร์เฟอโรมิเตอร์: เลื่อนกระจก $\\Delta x$ แถบเลื่อน $\\Delta m = \\frac{2\\Delta x}{\\lambda}$; ใส่หลอดแก๊สยาว $L$ ดัชนี $n$ แถบเลื่อน $\\Delta m = \\frac{2(n-1)L}{\\lambda}$
:::

:::remark[ข้อสังเกตเชิงเรขาคณิต vs พีชคณิตใน TPhO]
สูตรความเข้ม $N$ สลิตสามารถพิสูจน์ได้ทั้ง **วิธีเรขาคณิต** (อัตราส่วนคอร์ดของวงกลมล้อมรอบรูปหลายเหลี่ยมเฟสเซอร์ในรูปที่ 4.1) และ **วิธีพีชคณิตเชิงซ้อน** (ผลบวกอนุกรมเรขาคณิต $\\sum e^{ij\\delta}$) ซึ่งให้ผลลัพธ์ตรงกันเป๊ะ! และในวงแหวนนิวตัน อย่าลืมตรวจสอบจำนวนครั้งของการกลับเฟส $\\pi$ เสมอ — หากของเหลวระหว่างเลนส์กับกระจกมีดัชนี $n_{\\text{lens}} < n_{\\text{liquid}} < n_{\\text{glass}}$ จะเกิดกลับเฟส 2 ครั้ง จุดกลางจะพลิกจากมืดเป็น **จุดสว่าง** ทันที!
:::
      `,
      derivations: [
        {
          id: 'deriv-tpho-n-slit-phasor',
          topicId: 'tpho-wave-optics',
          titleTh: 'การพิสูจน์ฟังก์ชันความเข้ม $N$ แหล่งกำเนิดอาพันธ์: เรขาคณิตคอร์ดเฟสเซอร์ vs อนุกรมเรขาคณิตเชิงซ้อน',
          objectiveTh: 'พิสูจน์ $I(\\delta) = I_0 \\frac{\\sin^2(N\\delta/2)}{\\sin^2(\\delta/2)}$ ทั้งจากวงกลมล้อมเฟสเซอร์และอนุกรมเชิงซ้อน เพื่อขยายสู่สลิตเดี่ยวและเกรตติงเลี้ยวเบน',
          proofStyle: 'dual',
          diagramId: 'tpho-phasor-polygon-newtons-rings',
          diagramCaptionTh: 'อัตราส่วนคอร์ดรวม $2R_p\\sin(N\\delta/2)$ ต่อคอร์ดย่อย $E_0 = 2R_p\\sin(\\delta/2)$ ให้สูตรแทรกสอด $N$ สลิตทันที',
          startingAssumptions: [
            {
              id: 'asm-nslit-1',
              descriptionTh: 'แหล่งกำเนิดอาพันธ์ $N$ แหล่งเรียงระยะห่างเท่ากัน $d$ ในบริเวณฟาร์ฟิลด์ (Fraunhofer regime) ทำให้แต่ละแหล่งมีเฟสต่างกัน $\\delta = \\frac{2\\pi}{\\lambda}d\\sin\\theta$',
              significanceTh: 'สามารถบวกสนามไฟฟ้าได้ทั้งแบบเวกเตอร์เฟสเซอร์เรขาคณิตและอนุกรมเรขาคณิตเชิงซ้อน',
            },
          ],
          steps: [
            {
              stepNumber: 1,
              titleTh: 'วิธีเรขาคณิต (รูปหลายเหลี่ยมเฟสเซอร์): ใช้คอร์ดของวงกลมรัศมี $R_p$',
              latexMath: 'E_0 = 2R_p\\sin\\left(\\frac{\\delta}{2}\\right), \\qquad E_{\\text{tot}} = 2R_p\\sin\\left(\\frac{N\\delta}{2}\\right) \\implies E_{\\text{tot}} = E_0 \\frac{\\sin(N\\delta/2)}{\\sin(\\delta/2)}',
              physicalIntuitionTh: 'ดูรูปที่ 4.1 (ซ้าย): เฟสเซอร์ $N$ เส้นวางต่อกันรองรับมุมที่จุดศูนย์กลางวงกลมเส้นละ $\\delta$ รวมมุมทั้งหมด $N\\delta$ คอร์ดลัพธ์จึงยาว $2R_p\\sin(N\\delta/2)$ ในบรรทัดเดียว!',
              mathOperationTh: 'หารสมการคอร์ดรวมด้วยคอร์ดเดี่ยวเพื่อกำจัดรัศมี $R_p$',
            },
            {
              stepNumber: 2,
              titleTh: 'วิธีพีชคณิตเชิงซ้อน: เขียนผลบวกอนุกรมเรขาคณิตแล้วดึงตัวร่วมครึ่งเฟส',
              latexMath: '\\tilde{E} = E_0\\sum_{j=0}^{N-1} e^{ij\\delta} = E_0 \\frac{e^{iN\\delta} - 1}{e^{i\\delta} - 1} = E_0 e^{i(N-1)\\delta/2} \\frac{\\sin(N\\delta/2)}{\\sin(\\delta/2)}',
              physicalIntuitionTh: 'แฟกเตอร์ $e^{i(N-1)\\delta/2}$ เป็นเพียงเฟสเฉลี่ยของระบบซึ่งมีขนาดเท่ากับ 1 เมื่อคิดความเข้มแสง!',
              mathOperationTh: 'ใช้เอกลักษณ์ออยเลอร์ $e^{i\\alpha} - e^{-i\\alpha} = 2i\\sin\\alpha$',
              isCrucialLeap: true,
            },
            {
              stepNumber: 3,
              titleTh: 'คำนวณความเข้มแสง $I \\propto |\\tilde{E}|^2$ และขยายสู่สลิตเดี่ยว ($N\\to\\infty$)',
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
### 1. การเลี้ยวเบนฟรอนโฮเฟอร์ กำลังแยกชัดเกรตติง และโพลาไรเซชัน

:::formula[(4.2)]
$$I(\\theta) = I_{\\max} \\underbrace{\\left(\\frac{\\sin\\beta}{\\beta}\\right)^2}_{\\text{Diffraction Envelope}} \\underbrace{\\left(\\frac{\\sin N\\alpha}{N\\sin\\alpha}\\right)^2}_{\\text{Interference Peaks}}, \\qquad \\beta = \\frac{\\pi a\\sin\\theta}{\\lambda}, \\quad \\alpha = \\frac{\\pi d\\sin\\theta}{\\lambda}$$
$$R \\equiv \\frac{\\lambda}{\\Delta\\lambda} = mN, \\qquad \\sin\\theta_{\\min} \\approx 1.22\\frac{\\lambda}{D}, \\qquad \\tan\\theta_B = \\frac{n_2}{n_1}$$
note: แถบสว่างหาย (Missing Orders) เกิดเมื่อ $m/p = d/a$ เป็นจำนวนเต็ม; กฎมาลุส $I = I_0\\cos^2\\theta$; แผ่นหน่วงคลื่น $\\lambda/4$ หนา $d = \\frac{\\lambda}{4|n_e - n_o|}$
:::

:::figure[optics-snell-wavefront-fermat|sky]
**รูปที่ 4.2 (เรขาคณิตหน้าคลื่นฮอยเกนส์และมุมบริวสเตอร์ $\\theta_B + \\theta_t = 90^\\circ$):** เมื่อรังสีสะท้อนตั้งฉากกับรังสีหักเห อิเล็กตรอนไดโพลที่สั่นตามทิศสนามไฟฟ้า $p$-polarized ในตัวกลางที่ 2 จะชี้แกนสั่นพุ่งตรงตามแนวรังสีสะท้อนพอดี — แต่ไดโพลไม่แผ่คลื่นตามแนวแกนสั่นของตัวเอง รังสีสะท้อนจึงเหลือเพียงองค์ประกอบ $s$-polarized $100\\%$!
:::

:::remark[ข้อสังเกต TPhO: ที่มาของตัวเลข $1.22$ และกำลังแยกชัด $R = mN$]
1. ค่า $1.22\\,\\lambda/D$ ของเกณฑ์เรย์ลีห์สำหรับช่องเปิดวงกลมไม่ได้ถูกสุ่มขึ้นมา แต่มาจากรากแรกของฟังก์ชันเบสเซล $J_1(3.8317) = 0$ โดยที่ $3.8317/\\pi \\approx 1.2197 \\approx 1.22$!
2. กำลังแยกชัด $R = mN = \\frac{\\Delta(\\text{OPL})_{\\max}}{\\lambda}$ ขึ้นอยู่กับ **จำนวนร่องทั้งหมด $N$ ที่ลำแสงส่องโดน** เท่านั้น ไม่ขึ้นกับระยะห่าง $d$ หากส่องเลเซอร์แคบๆ โดนร่องน้อยลง กำลังแยกชัดจะตกลงทันที!
:::
      `,
      derivations: [
        {
          id: 'deriv-tpho-grating-resolving-power',
          topicId: 'tpho-wave-optics',
          titleTh: 'การพิสูจน์กำลังแยกชัดของเกรตติงเลี้ยวเบน $R = \\frac{\\lambda}{\\Delta\\lambda} = mN$ จากเกณฑ์เรย์ลีห์',
          objectiveTh: 'เชื่อมโยงความกว้างแถบสว่างหลักของเกรตติง $N$ เส้นกับสมการเกรตติง $d\\sin\\theta = m\\lambda$ เพื่อพิสูจน์ว่ากำลังแยกชัดไม่ขึ้นกับระยะ $d$ แต่ขึ้นกับ $mN$ เท่านั้น',
          proofStyle: 'dual',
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
              physicalIntuitionTh: 'เชิงเรขาคณิตเฟสเซอร์: ที่แถบมืดแรก รูปหลายเหลี่ยมเฟสเซอร์ $N$ เส้นหมุนกลับมาปิดวงกลมครบรอบพอดี ($N\\Delta\\delta = 2\\pi$)!',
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

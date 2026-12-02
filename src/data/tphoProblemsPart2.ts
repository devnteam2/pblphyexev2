// src/data/tphoProblemsPart2.ts
import { POSNProblem } from '@/types/problem';

export const TPHO_PROBLEMS_PART2: POSNProblem[] = [
  // =========================================================================
  // 4. WAVE OPTICS
  // =========================================================================
  {
    id: 'prob-tpho-newton-rings-liquid',
    code: 'TPhO-OPT-01',
    sourceExam: 'แนวข้อสอบ TPhO ภาคทฤษฎี–ปฏิบัติ (วงแหวนนิวตัน & ฟิล์มบาง)',
    topicId: 'tpho-wave-optics',
    difficulty: 'Camp2_Core',
    titleTh: 'วงแหวนนิวตันเมื่อเติมของเหลวและยกเลนส์ขึ้นจากแผ่นกระจก',
    statementTh:
      'เลนส์นูนแกมราบทำจากแก้วดัชนีหักเห $n_g = 1.50$ ผิวโค้งรัศมี $R = 4.0\\,\\text{m}$ วางสัมผัสบนแผ่นกระจกราบดัชนีหักเห $n_p = 1.70$ ส่องด้วยแสงความยาวคลื่น $\\lambda = 600\\,\\text{nm}$ ตั้งฉากลงมา (ก) หากเติมของเหลวดัชนีหักเห $n_f = 1.60$ เข้าไปในช่องว่างระหว่างเลนส์กับกระจก จุดศูนย์กลาง ($r = 0$) จะเป็นจุดมืดหรือจุดสว่าง เพราะเหตุใด? และ (ข) จงหารัศมีของวงแหวนสว่างลำดับที่ $m = 5$',
    statementLatex: 'n_g = 1.50 < n_f = 1.60 < n_p = 1.70, \\quad t(r) \\approx \\frac{r^2}{2R}',
    hints: [
      {
        tier: 1,
        type: 'physical_model',
        titleTh: 'Hint 1: นับจำนวนครั้งของการกลับเฟส $\\pi$ ที่รอยต่อทั้งสอง!',
        contentTh: 'รอยต่อบน ($n_g = 1.50 \\to n_f = 1.60$): สะท้อนจากตัวกลางหนาแน่นกว่า $\\to$ **กลับเฟส $\\pi$**; รอยต่อล่าง ($n_f = 1.60 \\to n_p = 1.70$): สะท้อนจากตัวกลางหนาแน่นกว่า $\\to$ **กลับเฟส $\\pi$ อีกครั้ง!**',
        latexSnippets: ['\\Delta\\phi_{\\text{reflect}} = \\pi - \\pi = 0'],
      },
      {
        tier: 2,
        type: 'governing_equations',
        titleTh: 'Hint 2: เงื่อนไขแทรกสอดเสริมจึงกลายเป็น $2 n_f t = m\\lambda$!',
        contentTh: 'เพราะกลับเฟสทั้งสองรอยต่อ ผลต่างเฟสจากการสะท้อนหักล้างกันหมด ที่ $r=0$ ($t=0$) จึงเป็น **จุดสว่าง** ($m=0$)!',
        latexSnippets: ['2 n_f \\left(\\frac{r_m^2}{2R}\\right) = m\\lambda \\implies r_m = \\sqrt{\\frac{m\\lambda R}{n_f}}'],
      },
      {
        tier: 3,
        type: 'mathematical_trick',
        titleTh: 'Hint 3: แทนค่า $m = 5$, $\\lambda = 600\\times 10^{-9}\\,\\text{m}$, $R = 4.0\\,\\text{m}$, $n_f = 1.60$',
        contentTh: 'คำนวณ $r_5 = \\sqrt{\\frac{5 \\times 600\\times 10^{-9} \\times 4.0}{1.60}} = \\sqrt{7.5\\times 10^{-6}} \\approx 2.74\\,\\text{mm}$',
        latexSnippets: ['r_5 = \\sqrt{7.5}\\,\\text{mm} \\approx 2.74\\,\\text{mm}'],
      },
    ],
    fullSolution: {
      approachOverviewTh: 'ตรวจสอบการกลับเฟสที่รอยต่อทั้งสองของฟิล์มของเหลวอย่างรอบคอบก่อนเขียนเงื่อนไขแทรกสอด',
      coordinateSystemSetupTh: 'ความหนาฟิล์มที่รัศมี $r \\ll R$ คือ $t(r) = R - \\sqrt{R^2 - r^2} \\approx \\frac{r^2}{2R}$',
      steps: [
        {
          stepNumber: 1,
          stepTitleTh: 'วิเคราะห์การกลับเฟสที่รอยต่อบนและรอยต่อล่าง',
          latexMath: 'n_g (1.50) < n_f (1.60) < n_p (1.70) \\implies \\text{กลับเฟส } \\pi \\text{ ทั้ง 2 ผิว } \\implies \\Delta\\phi_{\\text{rel, reflect}} = 0',
          explanationTh: 'ต่างจากวงแหวนนิวตันในอากาศที่จุดกลางมืด ในกรณีนี้จุดกลาง ($r=0$) เป็น **จุดสว่าง**!',
        },
        {
          stepNumber: 2,
          stepTitleTh: 'ตั้งเงื่อนไขแทรกสอดเสริมและแก้หารัศมี $r_m$',
          latexMath: '2 n_f t(r_m) = m\\lambda \\implies n_f \\frac{r_m^2}{R} = m\\lambda \\implies r_m = \\sqrt{\\frac{m\\lambda R}{n_f}}',
          explanationTh: 'ความยาวคลื่นในของเหลวหดลงเหลือ $\\lambda/n_f$ วงแหวนจึงหดแคบลง $1/\\sqrt{n_f}$ เท่า',
        },
        {
          stepNumber: 3,
          stepTitleTh: 'แทนตัวเลขสำหรับ $m = 5$',
          latexMath: 'r_5 = \\sqrt{\\frac{5 \\times 6.0\\times 10^{-7} \\times 4.0}{1.60}} = \\sqrt{7.5\\times 10^{-6}}\\text{ m} \\approx 2.74\\text{ mm}',
          explanationTh: 'ในแล็บ TPhO นักเรียนจะพล็อตกราฟ $r_m^2$ กับ $m$ เพื่อหาความชัน $\\lambda R / n_f$ แทนการวัดวงเดียว!',
        },
      ],
      finalAnswerLatex: '\\text{จุดกลางสว่าง}, \\qquad r_5 = \\sqrt{\\frac{5\\lambda R}{n_f}} \\approx 2.74\\text{ mm}',
      examTrapWarningTh: 'อย่าจำแบบท่องว่า "วงแหวนนิวตันตรงกลางมืดเสมอ"! ต้องเช็กความสัมพันธ์ $n_1, n_f, n_2$ ทุกครั้ง!',
    },
    selfCheck: {
      id: 'check-tpho-newton',
      promptTh: 'หากยกเลนส์นูนขึ้นในแนวดิ่งจากแผ่นกระจกเป็นระยะเล็กๆ $\\Delta h$ วงแหวนนิวตันจะเคลื่อนที่อย่างไร?',
      optionsTh: [
        'วงแหวนหดยุบเข้าหาจุดศูนย์กลาง',
        'วงแหวนขยายตัวออกจากจุดศูนย์กลาง',
        'วงแหวนหยุดนิ่งไม่เปลี่ยนรัศมี',
        'วงแหวนหายไปทันที',
      ],
      correctOptionIndex: 0,
      explanationTh: 'ถูกต้อง! เพราะความหนาใหม่คือ $t = \\Delta h + r^2/(2R)$ เพื่อให้ $t$ คงที่สำหรับลำดับ $m$ เดิม ค่า $r$ จึงต้องลดลง (วงแหวนหดเข้าศูนย์กลาง)!',
    },
  },
  {
    id: 'prob-tpho-michelson-gas-index',
    code: 'TPhO-OPT-02',
    sourceExam: 'แนวข้อสอบ สอวน. ค่าย 2 / TPhO (Michelson Interferometer)',
    topicId: 'tpho-wave-optics',
    difficulty: 'Camp2_Core',
    titleTh: 'การวัดดัชนีหักเหของแก๊สด้วยไมเคิลสันอินเทอร์เฟอโรมิเตอร์',
    statementTh:
      'วางหลอดแก้วสุญญากาศยาว $L = 10.0\\,\\text{cm}$ ในแขนหนึ่งของไมเคิลสันอินเทอร์เฟอโรมิเตอร์ที่ใช้แสงเลเซอร์ $\\lambda_0 = 632.8\\,\\text{nm}$ เมื่อค่อยๆ ปล่อยแก๊สชนิดหนึ่งเข้าไปจนเต็มหลอดที่ความดันบรรยากาศ สังเกตเห็นแถบแทรกสอดเลื่อนผ่านจุดอ้างอิงไปทั้งหมด $\\Delta m = 92$ แถบ จงหาดัชนีหักเห $n$ ของแก๊สนี้และประเมินความคลาดเคลื่อน $\\sigma_n$ หากการนับแถบคลาดเคลื่อน $\\sigma_m = \\pm 1$ แถบ',
    statementLatex: '2(n - 1)L = \\Delta m \\cdot \\lambda_0',
    hints: [
      {
        tier: 1,
        type: 'physical_model',
        titleTh: 'Hint 1: แสงวิ่งผ่านหลอดแก๊ส **ไปและกลับ** รวมระยะทาง $2L$',
        contentTh: 'ผลต่างความยาวเส้นทางเชิงแสงที่เพิ่มขึ้นคือ $\\Delta(\\text{OPL}) = 2(n - 1)L$',
        latexSnippets: ['n - 1 = \\frac{\\Delta m \\cdot \\lambda_0}{2L}'],
      },
      {
        tier: 2,
        type: 'governing_equations',
        titleTh: 'Hint 2: แทนค่าตัวเลขอย่างระมัดระวังหน่วยเมตร',
        contentTh: '$n - 1 = \\frac{92 \\times 632.8\\times 10^{-9}}{2 \\times 0.100} = 2.911\\times 10^{-4}$',
        latexSnippets: ['n = 1.000291'],
      },
      {
        tier: 3,
        type: 'mathematical_trick',
        titleTh: 'Hint 3: หาความคลาดเคลื่อน $\\sigma_n = \\frac{\\lambda_0}{2L}\\sigma_m$',
        contentTh: 'ได้ $\\sigma_n = \\frac{632.8\\times 10^{-9}}{0.200}(1) \\approx 3.2\\times 10^{-6}$ จึงรายงานได้แม่นยำถึงทศนิยมตำแหน่งที่ 6!',
        latexSnippets: ['n = 1.000291 \\pm 0.000003'],
      },
    ],
    fullSolution: {
      approachOverviewTh: 'เทียบการเปลี่ยนความยาวเส้นทางเชิงแสงไป–กลับกับจำนวนแถบแทรกสอดที่เลื่อนผ่าน',
      coordinateSystemSetupTh: 'แสงเดินทางผ่านหลอดยาว $L$ สองเที่ยว (ไปและกลับ)',
      steps: [
        {
          stepNumber: 1,
          stepTitleTh: 'ตั้งสมการผลต่างเส้นทางเชิงแสง',
          latexMath: '\\Delta(\\text{OPL}) = 2(nL - 1\\cdot L) = \\Delta m\\,\\lambda_0 \\implies n = 1 + \\frac{\\Delta m\\,\\lambda_0}{2L}',
          explanationTh: 'การเลื่อนผ่าน 1 แถบสอดคล้องกับ $\\Delta(\\text{OPL})$ เปลี่ยนไป $1\\lambda_0$',
        },
        {
          stepNumber: 2,
          stepTitleTh: 'คำนวณค่า $n$ และความคลาดเคลื่อน $\\sigma_n$',
          latexMath: 'n = 1 + \\frac{92 \\times 6.328\\times 10^{-7}}{0.200} = 1.0002911, \\qquad \\sigma_n = \\frac{\\lambda_0}{2L}\\sigma_m = 3.16\\times 10^{-6}',
          explanationTh: 'ปัด $\\sigma_n$ เป็น 1 เลขนัยสำคัญ ($0.000003$) แล้วปัด $n$ ให้ตรงตำแหน่งทศนิยม',
        },
      ],
      finalAnswerLatex: 'n = 1.000291 \\pm 0.000003',
      examTrapWarningTh: 'ข้อผิดพลาดยอดฮิต: ลืมตัวคูณ $2$ (ลืมว่าแสงวิ่งผ่านหลอดทั้งขาไปและขากลับ) ทำให้ได้ค่า $n - 1$ สูงเกินจริงเป็น 2 เท่า!',
    },
    selfCheck: {
      id: 'check-tpho-michelson',
      promptTh: 'หากต้องการให้ไมเคิลสันอินเทอร์เฟอโรมิเตอร์วัด $n$ ได้ละเอียดขึ้น (ลด $\\sigma_n$ ลงครึ่งหนึ่ง) ควรปรับความยาวหลอดแก๊ส $L$ เป็นกี่เท่า?',
      optionsTh: [
        'เพิ่มความยาวหลอดเป็น $2L$',
        'ลดความยาวหลอดเหลือ $L/2$',
        'เพิ่มความยาวหลอดเป็น $4L$',
        'เปลี่ยนความยาวหลอดไม่มีผลต่อ $\\sigma_n$',
      ],
      correctOptionIndex: 0,
      explanationTh: 'ถูกต้อง! เพราะ $\\sigma_n = \\frac{\\lambda_0}{2L}\\sigma_m \\propto 1/L$ การเพิ่มหลอดเป็น $2L$ ทำให้วัดได้ละเอียดขึ้น 2 เท่า!',
    },
  },
  {
    id: 'prob-tpho-grating-missing-orders',
    code: 'TPhO-OPT-03',
    sourceExam: 'แนวข้อสอบ TPhO (เกรตติงเลี้ยวเบนและ Missing Orders)',
    topicId: 'tpho-wave-optics',
    difficulty: 'TPhO_National',
    titleTh: 'แถบสว่างหาย (Missing Orders) และกำลังแยกชัดของเกรตติงเลี้ยวเบน',
    statementTh:
      'เกรตติงเลี้ยวเบนกว้างรวม $W = 2.0\\,\\text{cm}$ มีระยะห่างระหว่างศูนย์กลางร่อง $d = 4.0\\,\\mu\\text{m}$ และความกว้างแต่ละร่อง $a = 1.0\\,\\mu\\text{m}$ ส่องด้วยแสงตั้งฉากความยาวคลื่น $\\lambda = 500\\,\\text{nm}$ จงหา (ก) ลำดับแถบสว่าง $m$ ทั้งหมดที่ **มองเห็นได้จริง** (รวมทั้งตัดลำดับที่หายไปจาก Diffraction Envelope และลำดับที่เกิน $\\sin\\theta = 1$) และ (ข) ความต่างความยาวคลื่นเล็กที่สุด $\\Delta\\lambda$ ที่เกรตติงนี้แยกออกได้ในลำดับที่ $m = 2$',
    statementLatex: 'd\\sin\\theta = m\\lambda, \\quad a\\sin\\theta = p\\lambda, \\quad R = \\frac{\\lambda}{\\Delta\\lambda} = mN',
    hints: [
      {
        tier: 1,
        type: 'physical_model',
        titleTh: 'Hint 1: หาลำดับสูงสุดที่เป็นไปได้จาก $\\sin\\theta < 1$ และลำดับที่หายไปจาก $d/a$',
        contentTh: '$m_{\\max} < d/\\lambda = 4000/500 = 8$ (ดังนั้น $|m| \\le 7$) และอัตราส่วน $d/a = 4$ ทำให้ลำดับที่เป็นพหุคูณของ 4 ($m = \\pm 4, \\pm 8, \\dots$) หายไปทั้งหมด!',
        latexSnippets: ['m = 0, \\pm 1, \\pm 2, \\pm 3, \\pm 5, \\pm 6, \\pm 7'],
      },
      {
        tier: 2,
        type: 'governing_equations',
        titleTh: 'Hint 2: คำนวณจำนวนร่องทั้งหมด $N = W / d$',
        contentTh: '$N = \\frac{2.0\\times 10^{-2}}{4.0\\times 10^{-6}} = 5000$ ร่อง',
        latexSnippets: ['R = mN = 2 \\times 5000 = 10000'],
      },
      {
        tier: 3,
        type: 'mathematical_trick',
        titleTh: 'Hint 3: หา $\\Delta\\lambda = \\lambda / R$',
        contentTh: 'ได้ $\\Delta\\lambda = 500\\,\\text{nm} / 10000 = 0.050\\,\\text{nm}$ (สามารถแยกเส้นคู่โซเดียม $589.0$ กับ $589.6\\,\\text{nm}$ ได้สบายมาก!)',
        latexSnippets: ['\\Delta\\lambda = 0.050\\,\\text{nm}'],
      },
    ],
    fullSolution: {
      approachOverviewTh: 'ตรวจสอบทั้งเงื่อนไขขอบมุม $\\sin\\theta < 1$ เงื่อนไขแถบมืดสลิตเดี่ยว $a\\sin\\theta = p\\lambda$ และสูตรกำลังแยกชัดเกรตติง',
      coordinateSystemSetupTh: 'แสงตกกระทบตั้งฉากกับเกรตติง ($\\theta_i = 0$)',
      steps: [
        {
          stepNumber: 1,
          stepTitleTh: 'หาขอบเขตลำดับ $m$ และตัด Missing Orders',
          latexMath: '|m| < \\frac{d}{\\lambda} = \\frac{4.0\\,\\mu\\text{m}}{0.50\\,\\mu\\text{m}} = 8 \\implies |m| \\le 7, \\qquad \\text{Missing: } m = \\pm\\frac{d}{a}p = \\pm 4, \\pm 8',
          explanationTh: 'ลำดับ $m = \\pm 8$ อยู่พอดี $\\sin\\theta = 1$ (ขนานเกรตติงไม่ตกบนฉาก) และ $m = \\pm 4$ ถูกหักล้างหายไปโดยแถบมืดแรกของสลิตเดี่ยว เหลือทั้งหมด $1 + 2(6) = 13$ แถบสว่าง!',
        },
        {
          stepNumber: 2,
          stepTitleTh: 'คำนวณกำลังแยกชัดและ $\\Delta\\lambda$ ในลำดับที่ $m = 2$',
          latexMath: 'N = \\frac{W}{d} = 5000 \\implies R = mN = 10^4 \\implies \\Delta\\lambda = \\frac{\\lambda}{R} = \\frac{500\\,\\text{nm}}{10^4} = 0.050\\,\\text{nm}',
          explanationTh: 'ความกว้างรวม $W$ ของลำแสงที่ส่องโดนเกรตติงเป็นตัวกำหนดกำลังแยกชัด',
        },
      ],
      finalAnswerLatex: 'm \\in \\{0, \\pm 1, \\pm 2, \\pm 3, \\pm 5, \\pm 6, \\pm 7\\} \\; (13\\text{ แถบ}), \\qquad \\Delta\\lambda = 0.050\\,\\text{nm}',
      examTrapWarningTh: 'หากโจทย์กำหนดลำแสงเลเซอร์แคบกว่าตัวเกรตติง ต้องใช้จำนวนร่อง $N$ เฉพาะส่วนที่ **แสงส่องถึงจริง** เท่านั้น ไม่ใช่จำนวนร่องทั้งแผ่น!',
    },
    selfCheck: {
      id: 'check-tpho-grating',
      promptTh: 'หากขยายความกว้างร่อง $a$ จาก $1.0\\,\\mu\\text{m}$ เป็น $2.0\\,\\mu\\text{m}$ โดยคง $d = 4.0\\,\\mu\\text{m}$ เท่าเดิม ลำดับแถบสว่างใดบ้างที่จะหายไป?',
      optionsTh: [
        'ลำดับคู่ทั้งหมด ($m = \\pm 2, \\pm 4, \\pm 6, \\dots$)',
        'ลำดับคี่ทั้งหมด ($m = \\pm 1, \\pm 3, \\pm 5, \\dots$)',
        'เฉพาะ $m = \\pm 4$ เท่านั้น',
        'ไม่มีลำดับใดหายไป',
      ],
      correctOptionIndex: 0,
      explanationTh: 'ถูกต้อง! เพราะ $d/a = 4.0/2.0 = 2$ ทำให้พหุคูณของ 2 ทั้งหมด ($m = \\pm 2, \\pm 4, \\pm 6$) ตกตรงแถบมืดของสลิตเดี่ยวและหายไป!',
    },
  },

  // =========================================================================
  // 5. SPECIAL RELATIVITY & QUANTUM PHYSICS
  // =========================================================================
  {
    id: 'prob-tpho-relativity-doppler-mirror',
    code: 'TPhO-REL-01',
    sourceExam: 'David Morin Ch. 11 & แนวข้อสอบ TPhO สัมพัทธภาพพิเศษ',
    topicId: 'tpho-relativity-quantum',
    difficulty: 'TPhO_National',
    titleTh: 'แสงสะท้อนจากกระจกที่เคลื่อนที่ด้วยอัตราเร็วสัมพัทธภาพ (Relativistic Moving Mirror)',
    statementTh:
      'ลำแสงเลเซอร์ความถี่ $f_0$ พุ่งตั้งฉากเข้าชนกระจกเงาที่กำลังเคลื่อนที่พุ่งเข้าหาแหล่งกำเนิดแสงด้วยอัตราเร็ว $v = \\beta c$ จงหาความถี่ของแสงสะท้อน $f_r$ ที่วัดได้ในกรอบห้องแล็บ และพลังงานของโฟตอนที่เพิ่มขึ้นเมื่อ $v = 0.6c$',
    statementLatex: 'f_{\\text{doppler}} = f_0\\sqrt{\\frac{1+\\beta}{1-\\beta}}, \\quad \\beta = 0.6',
    hints: [
      {
        tier: 1,
        type: 'physical_model',
        titleTh: 'Hint 1: ก้าวเข้าสู่กรอบพักของกระจกแล้วค่อยแปลงกลับ!',
        contentTh: 'ในกรอบพักของกระจก แสงตกกระทบมีความถี่ $f\' = f_0\\sqrt{\\frac{1+\\beta}{1-\\beta}}$ และกระจกอยู่นิ่งจึงสะท้อนแสงด้วยความถี่ $f\'$ เท่าเดิม!',
        latexSnippets: ['f\' = f_0\\sqrt{\\frac{1+\\beta}{1-\\beta}}'],
      },
      {
        tier: 2,
        type: 'governing_equations',
        titleTh: 'Hint 2: แปลงกลับสู่กรอบห้องแล็บด้วยดอปเพลอร์อีกรอบ!',
        contentTh: 'กระจกทำหน้าที่เสมือนแหล่งกำเนิดความถี่ $f\'$ ที่พุ่งเข้าหาผู้สังเกตด้วยอัตราเร็ว $\\beta c$ ความถี่จึงถูกคูณด้วย $\\sqrt{\\frac{1+\\beta}{1-\\beta}}$ เป็นครั้งที่สอง!',
        latexSnippets: ['f_r = f\'\\sqrt{\\frac{1+\\beta}{1-\\beta}} = f_0\\left(\\frac{1+\\beta}{1-\\beta}\\right)'],
      },
      {
        tier: 3,
        type: 'mathematical_trick',
        titleTh: 'Hint 3: แทน $\\beta = 0.6$ จะได้ $f_r = 4f_0$!',
        contentTh: 'เมื่อ $\\beta = 0.6$: $\\frac{1 + 0.6}{1 - 0.6} = \\frac{1.6}{0.4} = 4$ พลังงานโฟตอนพุ่งขึ้นถึง 4 เท่า (กระจกที่กำลังเคลื่อนที่ทำงานใส่โฟตอน)!',
        latexSnippets: ['f_r = 4 f_0'],
      },
    ],
    fullSolution: {
      approachOverviewTh: 'ใช้กรอบพักของกระจกเพื่อประยุกต์สูตรดอปเพลอร์สัมพัทธภาพสองครั้งติดต่อกัน (Double Doppler Shift)',
      coordinateSystemSetupTh: 'กรอบห้องแล็บ $S$ และกรอบพักกระจก $S\'$ ที่เคลื่อนที่ด้วย $-v\\hat{x}$',
      steps: [
        {
          stepNumber: 1,
          stepTitleTh: 'หาความถี่แสงในกรอบพักของกระจก $S\'$',
          latexMath: 'f\' = f_0\\sqrt{\\frac{1+\\beta}{1-\\beta}}',
          explanationTh: 'ในกรอบ $S\'$ กระจกหยุดนิ่งจึงไม่ถ่ายเทพลังงาน ความถี่สะท้อนจึงเท่ากับ $f\'$',
        },
        {
          stepNumber: 2,
          stepTitleTh: 'แปลงความถี่แสงสะท้อนกลับสู่กรอบห้องแล็บ $S$',
          latexMath: 'f_r = f\'\\sqrt{\\frac{1+\\beta}{1-\\beta}} = f_0\\frac{1+\\beta}{1-\\beta}',
          explanationTh: 'รากที่สองหายไปอย่างหมดจด! เช็กลิมิต $v \\ll c$: $f_r \\approx f_0(1 + 2v/c)$ ตรงกับเรดาร์ตรวจจับความเร็วคลาสสิก!',
        },
        {
          stepNumber: 3,
          stepTitleTh: 'แทนค่า $\\beta = 0.6$',
          latexMath: 'f_r = f_0\\frac{1 + 0.6}{1 - 0.6} = 4 f_0 \\implies \\frac{E_r}{E_0} = 4',
          explanationTh: 'สอดคล้องกับการชนแบบยืดหยุ่นของโฟตอนกับกระจกมวลอนันต์ในกรอบสัมพัทธภาพ',
        },
      ],
      finalAnswerLatex: 'f_r = f_0\\frac{1+\\beta}{1-\\beta}, \\qquad f_r(0.6c) = 4 f_0',
      examTrapWarningTh: 'หากกระจก **วิ่งหนี** แหล่งกำเนิดแสง เพียงแทน $\\beta \\to -\\beta$ จะได้ $f_r = f_0\\frac{1-\\beta}{1+\\beta}$ (พลังงานโฟตอนลดลงเพราะโฟตอนทำงานผลักกระจก — นี่คือกลไกของใบเรือสุริยะ)!',
    },
    selfCheck: {
      id: 'check-tpho-mirror',
      promptTh: 'หากกระจกเคลื่อนที่ **หนี** ออกจากแหล่งกำเนิดแสงด้วยอัตราเร็ว $v = 0.6c$ ความถี่แสงสะท้อน $f_r$ จะเป็นกี่เท่าของ $f_0$?',
      optionsTh: [
        '$\\frac{1}{4}f_0$',
        '$\\frac{1}{2}f_0$',
        '$\\frac{2}{5}f_0$',
        '$\\frac{3}{5}f_0$',
      ],
      correctOptionIndex: 0,
      explanationTh: 'ถูกต้อง! $f_r = f_0\\frac{1 - 0.6}{1 + 0.6} = \\frac{0.4}{1.6}f_0 = \\frac{1}{4}f_0$!',
    },
  },
  {
    id: 'prob-tpho-antiproton-threshold',
    code: 'TPhO-REL-02',
    sourceExam: 'David Morin Ch. 12–13 / K&K Ch. 14 & แนวข้อสอบ TPhO (โฟร์เวกเตอร์)',
    topicId: 'tpho-relativity-quantum',
    difficulty: 'TPhO_National',
    titleTh: 'พลังงานจลน์ขีดเริ่มในการยิงโปรตอนชนเป้านิ่งเพื่อสร้างคู่โปรตอน–แอนติโปรตอน',
    statementTh:
      'ยิงโปรตอนมวลนิ่ง $m$ เข้าชนโปรตอนอีกตัวที่อยู่นิ่งในห้องทดลองเพื่อเกิดปฏิกิริยา $p + p \\to p + p + p + \\bar{p}$ (สร้างคู่โปรตอน–แอนติโปรตอนที่ต่างมีมวลนิ่ง $m$) จงใช้อินแวเรียนต์ของโฟร์เวกเตอร์พลังงาน–โมเมนตัม $P^2 = E^2/c^2 - p^2$ หาพลังงานจลน์ต่ำสุด (Threshold Kinetic Energy) $K_{\\text{th}}$ ของโปรตอนที่ยิงเข้าไป',
    statementLatex: 'p + p \\to p + p + p + \\bar{p}, \\quad (P_{\\text{init}})^2_{\\text{Lab}} = (P_{\\text{final}})^2_{\\text{CM}}',
    hints: [
      {
        tier: 1,
        type: 'physical_model',
        titleTh: 'Hint 1: ที่พลังงานขีดเริ่ม อนุภาคหลังชนทั้ง 4 ตัวต้องอยู่นิ่งพร้อมกันในกรอบ CM!',
        contentTh: 'ในกรอบ CM ที่ขีดเริ่ม โมเมนตัมรวมเป็นศูนย์และพลังงานรวมคือ $E_{\\text{CM}} = 4mc^2$ ดังนั้น $P_{\\text{final}}^2 c^2 = (4mc^2)^2 = 16 m^2 c^4$',
        latexSnippets: ['(P_{\\text{final}})^2 c^2 = (4mc^2)^2 = 16 m^2 c^4'],
      },
      {
        tier: 2,
        type: 'governing_equations',
        titleTh: 'Hint 2: คำนวณ $(P_1 + P_2)^2 c^2$ ในกรอบ Lab',
        contentTh: '$P_1 = (E/c, \\vec{p})$, $P_2 = (mc, \\vec{0})$ จึงได้ $(P_1 + P_2)^2 c^2 = P_1^2 c^2 + P_2^2 c^2 + 2(P_1\\cdot P_2)c^2 = m^2c^4 + m^2c^4 + 2E mc^2$',
        latexSnippets: ['2m^2 c^4 + 2Emc^2 = 16m^2 c^4'],
      },
      {
        tier: 3,
        type: 'mathematical_trick',
        titleTh: 'Hint 3: แยกพลังงานจลน์ $K = E - mc^2$ ออกจากพลังงานรวม $E$!',
        contentTh: 'ได้ $E = 7mc^2$ ดังนั้นพลังงานจลน์ขีดเริ่มคือ $K_{\\text{th}} = E - mc^2 = 6mc^2$ (ไม่ใช่ $2mc^2$ อย่างที่เดาผิดกันบ่อย!)',
        latexSnippets: ['K_{\\text{th}} = 6 m c^2'],
      },
    ],
    fullSolution: {
      approachOverviewTh: 'จับอินแวเรียนต์ $(P_{\\text{total}})^2$ ในกรอบห้องแล็บก่อนชนเท่ากับในกรอบจุดศูนย์กลางมวลหลังชน',
      coordinateSystemSetupTh: 'ใช้โฟร์เวกเตอร์ $P^\\mu = (E/c, \\vec{p})$ ที่มีอินแวเรียนต์ $P^2 = m^2 c^2$',
      steps: [
        {
          stepNumber: 1,
          stepTitleTh: 'คำนวณ $(P_{\\text{init}})^2 c^2$ ในกรอบ Lab',
          latexMath: '(P_1 + P_2)^2 c^2 = m^2c^4 + m^2c^4 + 2(E\\cdot mc^2 - \\vec{p}\\cdot\\vec{0}) = 2m^2c^4 + 2Emc^2',
          explanationTh: 'เพราะโปรตอนเป้าอยู่นิ่ง $\\vec{p}_2 = \\vec{0}$ พจน์ผลคูณดอตจึงหายไปทั้งหมด',
        },
        {
          stepNumber: 2,
          stepTitleTh: 'คำนวณ $(P_{\\text{final}})^2 c^2$ ในกรอบ CM ณ พลังงานขีดเริ่ม',
          latexMath: '(P_{\\text{final}})^2 c^2 = (4mc^2)^2 - 0 = 16 m^2 c^4',
          explanationTh: 'หลังชนมีอนุภาคมวล $m$ ทั้งหมด 4 ตัว อยู่นิ่งในกรอบ CM',
        },
        {
          stepNumber: 3,
          stepTitleTh: 'จับเท่ากันแล้วหา $E$ และพลังงานจลน์ขีดเริ่ม $K_{\\text{th}}$',
          latexMath: '2m^2c^4 + 2Emc^2 = 16m^2c^4 \\implies E = 7mc^2 \\implies K_{\\text{th}} = E - mc^2 = 6mc^2',
          explanationTh: 'ต้องใช้พลังงานจลน์ถึง $6mc^2$ (มากกว่ามวลที่สร้างใหม่ $2mc^2$ ถึง 3 เท่า!) เพราะต้องอนุรักษ์โมเมนตัมไปข้างหน้า นี่คือเหตุผลที่ CERN สร้างเครื่องชนลำอนุภาคสวนทางกัน (Collider) ซึ่งใช้พลังงานจลน์แค่ $1mc^2$ ต่อโปรตอน!',
        },
      ],
      finalAnswerLatex: 'E_{\\text{th}} = 7mc^2, \\qquad K_{\\text{th}} = 6mc^2 \\approx 5.63\\text{ GeV}',
      examTrapWarningTh: 'ระวังคำถามว่าถามหา **พลังงานรวม ($7mc^2$)** หรือ **พลังงานจลน์ ($6mc^2$)** — นักเรียน TPhO เสียคะแนนจุดนี้ประจำเพราะลืมลบ $mc^2$!',
    },
    selfCheck: {
      id: 'check-tpho-threshold',
      promptTh: 'หากยิงโปรตอน 2 ตัว **พุ่งสวนทางเข้าชนกันด้วยอัตราเร็วเท่ากัน** (Collider) เพื่อเกิดปฏิกิริยา $p+p \\to p+p+p+\\bar{p}$ โปรตอนแต่ละตัวต้องมีพลังงานจลน์อย่างน้อยเท่าใด?',
      optionsTh: [
        '$1\\,mc^2$ (รวม 2 ตัวคือ $2mc^2$)',
        '$3\\,mc^2$',
        '$6\\,mc^2$',
        '$2\\,mc^2$',
      ],
      correctOptionIndex: 0,
      explanationTh: 'ถูกต้อง! ในเครื่อง Collider กรอบห้องแล็บคือกรอบ CM อยู่แล้ว จึงต้องการ $2E = 4mc^2 \\implies E = 2mc^2 \\implies K = 1mc^2$ ต่อตัวเท่านั้น!',
    },
  },
  {
    id: 'prob-tpho-compton-recoil-electron',
    code: 'TPhO-REL-03',
    sourceExam: 'David Morin Ch. 13 & แนวข้อสอบ TPhO (Compton Scattering)',
    topicId: 'tpho-relativity-quantum',
    difficulty: 'Camp2_Core',
    titleTh: 'พลังงานจลน์สูงสุดของอิเล็กตรอนกระเด็นในการกระเจิงคอมป์ตัน (Compton Edge)',
    statementTh:
      'โฟตอนรังสีแกมมาพลังงานเริ่มต้น $E_0 = m_e c^2$ ($0.511\\,\\text{MeV}$) พุ่งชนอิเล็กตรอนอิสระที่อยู่นิ่ง จงหา (ก) พลังงานต่ำสุด $E\'_{\\min}$ ของโฟตอนหลังกระเจิง (ข) พลังงานจลน์สูงสุด $K_{e,\\max}$ ของอิเล็กตรอนที่กระเด็นออกไป (Compton Edge) และ (ค) อัตราเร็วของอิเล็กตรอนในกรณีนั้นในรูปของ $c$',
    statementLatex: '\\frac{1}{E\'} - \\frac{1}{E_0} = \\frac{1 - \\cos\\theta}{m_e c^2}, \\quad E_0 = m_e c^2',
    hints: [
      {
        tier: 1,
        type: 'physical_model',
        titleTh: 'Hint 1: พลังงานถ่ายเทให้อิเล็กตรอนสูงสุดเมื่อโฟตอนสะท้อนกลับ $180^\\circ$ ($\\cos\\theta = -1$)',
        contentTh: 'แทน $\\theta = 180^\\circ$ ลงในสมการคอมป์ตันจะได้ $\\frac{1}{E\'_{\\min}} = \\frac{1}{E_0} + \\frac{2}{m_e c^2}$',
        latexSnippets: ['E\'_{\\min} = \\frac{E_0}{1 + 2E_0/(m_e c^2)} = \\frac{1}{3}m_e c^2'],
      },
      {
        tier: 2,
        type: 'governing_equations',
        titleTh: 'Hint 2: หา $K_{e,\\max} = E_0 - E\'_{\\min}$ จากการอนุรักษ์พลังงาน',
        contentTh: '$K_{e,\\max} = m_e c^2 - \\frac{1}{3}m_e c^2 = \\frac{2}{3}m_e c^2$',
        latexSnippets: ['\\gamma = 1 + \\frac{K_{e,\\max}}{m_e c^2} = \\frac{5}{3}'],
      },
      {
        tier: 3,
        type: 'mathematical_trick',
        titleTh: 'Hint 3: หาอัตราเร็ว $v/c = \\sqrt{1 - 1/\\gamma^2}$ จาก $\\gamma = 5/3$',
        contentTh: 'สามเหลี่ยมพีทาโกรัส $3-4-5$! $\\beta = \\sqrt{1 - (3/5)^2} = \\frac{4}{5} = 0.8c$!',
        latexSnippets: ['v = 0.8c'],
      },
    ],
    fullSolution: {
      approachOverviewTh: 'ใช้สมการคอมป์ตันที่มุมกระเจิงกลับ $180^\\circ$ ร่วมกับสมการพลังงานจลน์สัมพัทธภาพ $K = (\\gamma - 1)m_e c^2$',
      coordinateSystemSetupTh: 'การชน 1 มิติเมื่อโฟตอนสะท้อนกลับมุม $\\theta = \\pi$',
      steps: [
        {
          stepNumber: 1,
          stepTitleTh: 'หาพลังงานโฟตอนหลังชนที่ $\\theta = 180^\\circ$',
          latexMath: '\\frac{1}{E\'_{\\min}} = \\frac{1}{m_e c^2} + \\frac{2}{m_e c^2} = \\frac{3}{m_e c^2} \\implies E\'_{\\min} = \\frac{1}{3}m_e c^2',
          explanationTh: 'โฟตอนสูญเสียพลังงานมากที่สุดเมื่อกระเด็นย้อนกลับทางเดิม',
        },
        {
          stepNumber: 2,
          stepTitleTh: 'คำนวณพลังงานจลน์สูงสุดของอิเล็กตรอนและตัวประกอบลอเรนตซ์ $\\gamma$',
          latexMath: 'K_{e,\\max} = E_0 - E\'_{\\min} = \\frac{2}{3}m_e c^2 \\implies \\gamma = 1 + \\frac{2}{3} = \\frac{5}{3}',
          explanationTh: 'พลังงานจลน์มีขนาดใกล้เคียงพลังงานนิ่ง จึงต้องใช้สูตรสัมพัทธภาพเท่านั้น',
        },
        {
          stepNumber: 3,
          stepTitleTh: 'คำนวณอัตราเร็วของอิเล็กตรอน',
          latexMath: '\\frac{v}{c} = \\sqrt{1 - \\frac{1}{\\gamma^2}} = \\sqrt{1 - \\frac{9}{25}} = \\frac{4}{5} \\implies v = 0.80c',
          explanationTh: 'ตรวจสอบโมเมนตัม: $p_e = \\gamma m_e v = \\frac{5}{3}m_e(0.8c) = \\frac{4}{3}m_e c$ ซึ่งเท่ากับ $p_0 - (-p\') = m_e c + \\frac{1}{3}m_e c = \\frac{4}{3}m_e c$ พอดีเป๊ะ!',
        },
      ],
      finalAnswerLatex: 'E\'_{\\min} = \\frac{1}{3}m_e c^2, \\qquad K_{e,\\max} = \\frac{2}{3}m_e c^2, \\qquad v = 0.80c',
      examTrapWarningTh: 'หากใช้สูตรพลังงานจลน์คลาสสิก $\\frac{1}{2}m_e v^2 = \\frac{2}{3}m_e c^2$ จะได้ $v = 1.15c > c$ ซึ่งผิดกฎหมายฟิสิกส์ทันที!',
    },
    selfCheck: {
      id: 'check-tpho-compton',
      promptTh: 'หากโฟตอนเริ่มต้นมีพลังงานสูงมาก ($E_0 \\gg m_e c^2$) พลังงานของโฟตอนที่กระเจิงกลับมุม $180^\\circ$ จะลู่เข้าหาค่าคงที่ใด?',
      optionsTh: [
        '$\\frac{1}{2}m_e c^2$ ($255.5\\,\\text{keV}$)',
        '$m_e c^2$ ($511\\,\\text{keV}$)',
        '$0$',
        '$E_0 / 2$',
      ],
      correctOptionIndex: 0,
      explanationTh: 'ถูกต้อง! จาก $E\'_{\\min} = \\frac{E_0}{1 + 2E_0/(m_e c^2)} \\xrightarrow{E_0 \\to \\infty} \\frac{1}{2}m_e c^2$ — ไม่ว่ารังสีแกมมาจะแรงแค่ไหน โฟตอนที่สะท้อนกลับ $180^\\circ$ ไม่มีวันเกิน $255.5\\,\\text{keV}$!',
    },
  },
  {
    id: 'prob-tpho-positronium-recoil-photon',
    code: 'TPhO-QM-01',
    sourceExam: 'แนวข้อสอบ TPhO ฟิสิกส์ควอนตัม (อะตอมโพซิโทรเนียม & การถอยกลับ)',
    topicId: 'tpho-relativity-quantum',
    difficulty: 'TPhO_National',
    titleTh: 'ระดับพลังงานของโพซิโทรเนียม (Positronium) และพลังงานถอยกลับของอะตอมเมื่อปล่อยโฟตอน',
    statementTh:
      'โพซิโทรเนียม (Positronium) คืออะตอมที่ประกอบด้วยอิเล็กตรอน $e^-$ และโพซิตรอน $e^+$ (มวลเท่ากัน $m_e$) โคจรรอบจุดศูนย์กลางมวลร่วมกัน (ก) จงหาพลังงานสถานะพื้น $E_1$ และความยาวคลื่นของโฟตอนที่ปล่อยเมื่อลดระดับจาก $n = 2 \\to n = 1$ เทียบกับไฮโดรเจน ($E_{1,H} = -13.6\\,\\text{eV}$) และ (ข) หากอะตอมมวล $M$ ที่อยู่นิ่งลดระดับพลังงาน $\\Delta E$ โดยปล่อยโฟตอน 1 ตัว จงหาพลังงานโฟตอนจริง $E_\\gamma$ เมื่อคิดพลังงานถอยกลับของอะตอม (Recoil Correction)',
    statementLatex: '\\mu = \\frac{m_e \\cdot m_e}{m_e + m_e} = \\frac{m_e}{2}, \\quad \\Delta E = E_\\gamma + \\frac{p_\\gamma^2}{2M}',
    hints: [
      {
        tier: 1,
        type: 'physical_model',
        titleTh: 'Hint 1: ใช้มวลลดทอน $\\mu = m_e/2$ ในแบบจำลองบอร์',
        contentTh: 'เพราะ $E_n \\propto \\mu$ และ $\\mu_{\\text{Ps}} = \\frac{1}{2}m_e$ พลังงานทุกระดับของโพซิโทรเนียมจึงเป็น **ครึ่งหนึ่ง** ของไฮโดรเจน (และ $\\lambda$ ยาวเป็น **2 เท่า**)!',
        latexSnippets: ['E_{1,\\text{Ps}} = -6.8\\,\\text{eV}, \\qquad E_{2\\to 1} = 5.1\\,\\text{eV}'],
      },
      {
        tier: 2,
        type: 'governing_equations',
        titleTh: 'Hint 2: อนุรักษ์โมเมนตัม $p_{\\text{atom}} = p_\\gamma = E_\\gamma/c$ ในการปล่อยโฟตอน',
        contentTh: 'จากอนุรักษ์พลังงาน $\\Delta E = E_\\gamma + \\frac{E_\\gamma^2}{2Mc^2}$ เมื่อ $\\Delta E \\ll Mc^2$ ประมาณ $E_\\gamma \\approx \\Delta E$ ในพจน์ถอยกลับ',
        latexSnippets: ['E_\\gamma \\approx \\Delta E - \\frac{(\\Delta E)^2}{2Mc^2}'],
      },
      {
        tier: 3,
        type: 'mathematical_trick',
        titleTh: 'Hint 3: สามารถคิดคำตอบแม่นยำแบบสัมพัทธภาพด้วยโฟร์เวกเตอร์ได้เช่นกัน!',
        contentTh: 'หากใช้โฟร์เวกเตอร์กับมวลเริ่มต้น $M^* = M + \\Delta E/c^2$ จะได้ผลเฉลยแม่นยำ $E_\\gamma = \\Delta E\\left(1 - \\frac{\\Delta E}{2M^*c^2}\\right)$!',
        latexSnippets: ['E_\\gamma = \\Delta E\\left(1 - \\frac{\\Delta E}{2Mc^2}\\right)'],
      },
    ],
    fullSolution: {
      approachOverviewTh: 'ใช้ระบบพิกัดมวลลดทอนสำหรับปัญหาสองวัตถุควอนตัม แล้วใช้กฎอนุรักษ์พลังงาน–โมเมนตัมคำนวณการถอยกลับของอะตอม',
      coordinateSystemSetupTh: 'กรอบจุดศูนย์กลางมวลของโพซิโทรเนียม',
      steps: [
        {
          stepNumber: 1,
          stepTitleTh: 'คำนวณระดับพลังงานและความยาวคลื่นของโพซิโทรเนียม',
          latexMath: 'E_n = \\frac{\\mu}{m_e} E_{n,H} = -\\frac{6.8\\,\\text{eV}}{n^2} \\implies \\Delta E_{2\\to 1} = 6.8\\left(1 - \\frac{1}{4}\\right) = 5.10\\,\\text{eV}',
          explanationTh: 'ความยาวคลื่นคือ $\\lambda_{\\text{Ps}} = 2\\lambda_{\\text{Lyman-}\\alpha} \\approx 243\\,\\text{nm}$ (อยู่ในย่านอัลตราไวโอเลต)',
        },
        {
          stepNumber: 2,
          stepTitleTh: 'คำนวณพลังงานโฟตอนจริงเมื่อคิดพลังงานถอยกลับ (Recoil)',
          latexMath: '\\Delta E = E_\\gamma + \\frac{(E_\\gamma/c)^2}{2M} \\implies E_\\gamma \\approx \\Delta E - \\frac{(\\Delta E)^2}{2Mc^2}',
          explanationTh: 'ปรากฏการณ์นี้ทำให้โฟตอนที่ปล่อยจากนิวเคลียสอิสระไม่สามารถถูกนิวเคลียสอีกตัวดูดกลืนกลับแบบเรโซแนนซ์ได้ เว้นแต่ตรึงนิวเคลียสในผลึกแข็ง (Mössbauer Effect)!',
        },
      ],
      finalAnswerLatex: 'E_{1,\\text{Ps}} = -6.8\\,\\text{eV}, \\quad \\Delta E_{2\\to 1} = 5.1\\,\\text{eV}, \\quad E_\\gamma \\approx \\Delta E - \\frac{(\\Delta E)^2}{2Mc^2}',
      examTrapWarningTh: 'ในโจทย์ TPhO ที่ถามการสลายตัวของโพซิโทรเนียม $e^- + e^+ \\to 2\\gamma$ จะได้โฟตอน 2 ตัววิ่งสวนทางกันพลังงานตัวละ $E_\\gamma = m_e c^2 - |E_1|/2 \\approx 0.511\\,\\text{MeV}$!',
    },
    selfCheck: {
      id: 'check-tpho-positronium',
      promptTh: 'ระยะห่างเฉลี่ยระหว่าง $e^-$ กับ $e^+$ ในสถานะพื้นของโพซิโทรเนียมมีค่าเป็นกี่เท่าของรัศมีบอร์ $a_0$?',
      optionsTh: [
        '$2 a_0$',
        '$a_0 / 2$',
        '$a_0$',
        '$4 a_0$',
      ],
      correctOptionIndex: 0,
      explanationTh: 'ถูกต้อง! เพราะ $r_n \\propto 1/\\mu$ และ $\\mu = m_e/2$ ระยะห่างระหว่างอนุภาคจึงขยายเป็น $2a_0$ (แต่ละตัวโคจรที่รัศมี $a_0$ รอบจุด CM)!',
    },
  },

  // =========================================================================
  // 6. EXAM CRAFT & EXPERIMENTAL LAB ANALYSIS
  // =========================================================================
  {
    id: 'prob-tpho-scaling-dimensional-blast',
    code: 'TPhO-EXAM-01',
    sourceExam: 'David Morin Ch. 1 & แนวข้อสอบ TPhO (Scaling / G.I. Taylor Blast Wave)',
    topicId: 'tpho-experimental-exam-craft',
    difficulty: 'TPhO_National',
    titleTh: 'การวิเคราะห์มิติและกราฟ Log–Log ของรัศมีคลื่นกระแทกระเบิดนิวเคลียร์ (G.I. Taylor)',
    statementTh:
      'เมื่อเกิดการระเบิดที่ปลดปล่อยพลังงานมหาศาล $E$ อย่างฉับพลันในอากาศความหนาแน่น $\\rho_0$ รัศมีของลูกไฟคลื่นกระแทก $R(t)$ ในช่วงแรกขึ้นกับเพียง $E$, $\\rho_0$, และเวลา $t$ เท่านั้น (ละความดันบรรยากาศ $P_0$ เมื่อ $P_{\\text{shock}} \\gg P_0$) จงใช้การวิเคราะห์มิติ (ก) หารูปแบบสมการ $R(t) = C\\, E^a \\rho_0^b t^c$ และ (ข) ระบุความชันของกราฟ $\\log R$ เทียบกับ $\\log t$ พร้อมวิธีคำนวณพลังงาน $E$ จากจุดตัดแกนของกราฟ',
    statementLatex: 'R(t) = C\\, E^a \\rho_0^b t^c',
    hints: [
      {
        tier: 1,
        type: 'physical_model',
        titleTh: 'Hint 1: เขียนมิติมูลฐาน $[M], [L], [T]$ ของแต่ละปริมาณ',
        contentTh: '$[R] = [L]$, $[E] = [ML^2T^{-2}]$, $[\\rho_0] = [ML^{-3}]$, $[t] = [T]$',
        latexSnippets: ['[L] = [M]^{a+b} [L]^{2a - 3b} [T]^{-2a + c}'],
      },
      {
        tier: 2,
        type: 'governing_equations',
        titleTh: 'Hint 2: แก้ระบบสมการเลขชี้กำลังทั้ง 3 มิติ',
        contentTh: 'มิติมวล: $a + b = 0 \\Rightarrow b = -a$; มิติความยาว: $2a - 3(-a) = 5a = 1 \\Rightarrow a = 1/5$; มิติเวลา: $-2a + c = 0 \\Rightarrow c = 2/5$',
        latexSnippets: ['R(t) = C \\left(\\frac{E t^2}{\\rho_0}\\right)^{1/5}'],
      },
      {
        tier: 3,
        type: 'mathematical_trick',
        titleTh: 'Hint 3: ใส่ลอการิทึมเพื่อแปลงเป็นเส้นตรง Log–Log',
        contentTh: 'ได้ $\\log R = \\frac{2}{5}\\log t + \\frac{1}{5}\\log\\left(\\frac{E}{\\rho_0}\\right) + \\log C$ ความชันคือ $2/5 = 0.40$ พอดี!',
        latexSnippets: ['\\log R = 0.40\\,\\log t + \\text{intercept}'],
      },
    ],
    fullSolution: {
      approachOverviewTh: 'ใช้หลักความสม่ำเสมอของมิติ (Buckingham Pi Theorem) หาเลขชี้กำลังของกฎสเกลลิงแล้วแปลงเป็นกราฟ Log–Log',
      coordinateSystemSetupTh: 'ระบบมิติพื้นฐาน $[M, L, T]$',
      steps: [
        {
          stepNumber: 1,
          stepTitleTh: 'ตั้งสมการมิติและแก้หา $a, b, c$',
          latexMath: 'a + b = 0, \\quad 2a - 3b = 1, \\quad -2a + c = 0 \\implies a = \\frac{1}{5}, \\; b = -\\frac{1}{5}, \\; c = \\frac{2}{5}',
          explanationTh: 'ได้กฎ Sedov–Taylor: $R(t) = C(E/\\rho_0)^{1/5} t^{2/5}$ (โดย $C \\approx 1$)',
        },
        {
          stepNumber: 2,
          stepTitleTh: 'แปลงเป็นสมการกราฟ Log–Log เพื่อสกัดค่าพลังงาน $E$ จากภาพถ่ายทดลอง',
          latexMath: '\\log_{10} R = \\frac{2}{5}\\log_{10} t + \\log_{10}\\left[C\\left(\\frac{E}{\\rho_0}\\right)^{1/5}\\right] \\implies E = \\rho_0\\left(\\frac{10^{\\text{intercept}}}{C}\\right)^5',
          explanationTh: 'G.I. Taylor ใช้เพียงภาพถ่ายในนิตยสาร Life พล็อต $\\log R$ กับ $\\log t$ ได้ความชัน $0.40$ เป๊ะ และคำนวณพลังงานระเบิดปรมาณู Trinity (ความลับสุดยอดของสหรัฐฯ) ได้แม่นยำภายในไม่กี่เปอร์เซ็นต์!',
        },
      ],
      finalAnswerLatex: 'R(t) = C\\left(\\frac{E t^2}{\\rho_0}\\right)^{1/5}, \\qquad \\text{Slope} = \\frac{2}{5} = 0.40',
      examTrapWarningTh: 'เนื่องจาก $E \\propto R^5$ ความคลาดเคลื่อนสัมพัทธ์ของพลังงานจะถูกขยายเป็น **5 เท่า** ของความคลาดเคลื่อนรัศมี ($\\sigma_E/E = 5\\sigma_R/R$)!',
    },
    selfCheck: {
      id: 'check-tpho-blast',
      promptTh: 'หากรัศมีคลื่นกระแทก $R$ วัดคลาดเคลื่อน $\\pm 2\\%$ (ที่เวลา $t$ และ $\\rho_0$ แม่นยำมาก) พลังงานระเบิด $E$ ที่คำนวณได้จะมีความคลาดเคลื่อนสัมพัทธ์ประมาณกี่เปอร์เซ็นต์?',
      optionsTh: [
        '$10\\%$',
        '$2\\%$',
        '$0.4\\%$',
        '$4\\%$',
      ],
      correctOptionIndex: 0,
      explanationTh: 'ถูกต้อง! เพราะ $E \\propto R^5$ ดังนั้น $\\frac{\\sigma_E}{E} = 5\\frac{\\sigma_R}{R} = 5(2\\%) = 10\\%$!',
    },
  },
  {
    id: 'prob-tpho-lab-linearization-pendulum',
    code: 'TPhO-LAB-01',
    sourceExam: 'แนวข้อสอบภาคปฏิบัติ TPhO & แล็บแห้งปลายค่าย 2 (Tonsonphysics Archive)',
    topicId: 'tpho-experimental-exam-craft',
    difficulty: 'TPhO_National',
    titleTh: 'แล็บแห้ง TPhO: การวิเคราะห์กราฟเส้นตรงของลูกตุ้มกายภาพ $T^2 d$ กับ $d^2$ และการรายงานความคลาดเคลื่อน',
    statementTh:
      'จากการทดลองวัดคาบการแกว่งมุมเล็ก $T$ ของแท่งโลหะสม่ำเสมอที่ระยะแขวน $d$ จากจุดศูนย์กลางมวล นักเรียนพล็อตกราฟเส้นตรงระหว่างแกนตั้ง $Y = T^2 d$ กับแกนนอน $X = d^2$ ได้ผลจากการถดถอยเชิงเส้น: ความชัน $m_{\\text{slope}} = 4.028 \\pm 0.032\\,\\text{s}^2/\\text{m}$ และจุดตัดแกน $c = 0.336 \\pm 0.014\\,\\text{s}^2\\cdot\\text{m}$ จงคำนวณค่าความเร่งโน้มถ่วง $g \\pm \\sigma_g$ และความยาวของแท่งโลหะ $L \\pm \\sigma_L$ พร้อมรายงานตามกฎเลขนัยสำคัญมาตรฐาน TPhO',
    statementLatex: 'T^2 d = \\left(\\frac{4\\pi^2}{g}\\right) d^2 + \\frac{4\\pi^2 (L^2/12)}{g}',
    hints: [
      {
        tier: 1,
        type: 'physical_model',
        titleTh: 'Hint 1: เชื่อมโยง $m_{\\text{slope}}$ กับ $g$ และอัตราส่วน $c/m_{\\text{slope}}$ กับ $L$',
        contentTh: 'สำหรับแท่งสม่ำเสมอยาว $L$: $I_{\\text{cm}} = \\frac{1}{12}mL^2 \\implies k^2 = \\frac{L^2}{12} = \\frac{c}{m_{\\text{slope}}}$',
        latexSnippets: ['g = \\frac{4\\pi^2}{m_{\\text{slope}}}, \\qquad L = \\sqrt{\\frac{12c}{m_{\\text{slope}}}}'],
      },
      {
        tier: 2,
        type: 'governing_equations',
        titleTh: 'Hint 2: ใช้การแพร่กระจายความคลาดเคลื่อนแบบ Quadrature Sum',
        contentTh: 'สำหรับ $g$: $\\frac{\\sigma_g}{g} = \\frac{\\sigma_m}{m_{\\text{slope}}}$ และสำหรับ $L = \\sqrt{12c/m}$: $\\frac{\\sigma_L}{L} = \\frac{1}{2}\\sqrt{\\left(\\frac{\\sigma_c}{c}\\right)^2 + \\left(\\frac{\\sigma_m}{m_{\\text{slope}}}\\right)^2}$',
        latexSnippets: ['\\frac{\\sigma_L}{L} = \\frac{1}{2}\\sqrt{\\left(\\frac{0.014}{0.336}\\right)^2 + \\left(\\frac{0.032}{4.028}\\right)^2}'],
      },
      {
        tier: 3,
        type: 'mathematical_trick',
        titleTh: 'Hint 3: แทนตัวเลขและปัดทศนิยมให้ตรงกับเลขนัยสำคัญของ $\\sigma$',
        contentTh: '$g = 39.4784 / 4.028 = 9.801 \\pm 0.078 \\implies 9.80 \\pm 0.08\\,\\text{m/s}^2$ และ $L = \\sqrt{12(0.336)/4.028} = 1.0005 \\pm 0.021 \\implies 1.00 \\pm 0.02\\,\\text{m}$!',
        latexSnippets: ['g = 9.80 \\pm 0.08\\,\\text{m/s}^2, \\qquad L = 1.00 \\pm 0.02\\,\\text{m}'],
      },
    ],
    fullSolution: {
      approachOverviewTh: 'สกัดพารามิเตอร์ $g$ และ $L$ จากความชันและจุดตัดแกนของกราฟเส้นตรง พร้อมคำนวณความคลาดเคลื่อนมาตรฐานแบบ Quadrature',
      coordinateSystemSetupTh: 'แกนเส้นตรง $Y = T^2 d$ เทียบ $X = d^2$',
      steps: [
        {
          stepNumber: 1,
          stepTitleTh: 'คำนวณค่า $g$ และความคลาดเคลื่อน $\\sigma_g$',
          latexMath: 'g = \\frac{4\\pi^2}{4.028} = 9.801\\,\\text{m/s}^2, \\qquad \\sigma_g = g\\frac{\\sigma_m}{m_{\\text{slope}}} = 9.801\\left(\\frac{0.032}{4.028}\\right) = 0.078\\,\\text{m/s}^2',
          explanationTh: 'ปัด $\\sigma_g = 0.08\\,\\text{m/s}^2$ (1 เลขนัยสำคัญ) จึงรายงาน $g = 9.80 \\pm 0.08\\,\\text{m/s}^2$',
        },
        {
          stepNumber: 2,
          stepTitleTh: 'คำนวณความยาวแท่ง $L$ และความคลาดเคลื่อน $\\sigma_L$',
          latexMath: 'L = \\sqrt{\\frac{12 c}{m_{\\text{slope}}}} = \\sqrt{\\frac{12(0.336)}{4.028}} = 1.0005\\,\\text{m}',
          explanationTh: 'อัตราส่วน $c/m_{\\text{slope}}$ ช่วยตัดความคลาดเคลื่อนของ $\\pi$ ออกไปและวัดโมเมนต์ความเฉื่อยได้โดยตรง',
        },
        {
          stepNumber: 3,
          stepTitleTh: 'แพร่กระจายความคลาดเคลื่อนสำหรับ $L$',
          latexMath: '\\frac{\\sigma_L}{L} = \\frac{1}{2}\\sqrt{\\left(\\frac{0.014}{0.336}\\right)^2 + \\left(\\frac{0.032}{4.028}\\right)^2} = \\frac{1}{2}\\sqrt{(0.0417)^2 + (0.0079)^2} = 0.0212 \\implies \\sigma_L = 0.021\\,\\text{m}',
          explanationTh: 'รายงานผลเป็น $L = 1.00 \\pm 0.02\\,\\text{m}$ (หรือ $1.000 \\pm 0.021\\,\\text{m}$ กรณีเก็บ 2 เลขนัยสำคัญเมื่อขึ้นต้นด้วยเลข 2)',
        },
      ],
      finalAnswerLatex: 'g = 9.80 \\pm 0.08\\,\\text{m/s}^2, \\qquad L = 1.00 \\pm 0.02\\,\\text{m}',
      examTrapWarningTh: 'ในห้องสอบ TPhO ภาคปฏิบัติ ห้ามเขียนหน่วยหาย ห้ามเว้นไม่ระบุหัวตารางพร้อมความคลาดเคลื่อนเครื่องมือวัด และห้ามรายงาน $g = 9.80123 \\pm 0.08$ (ทศนิยมไม่ตรงกับ $\\sigma$ จะโดนหักคะแนนทันที)!',
    },
    selfCheck: {
      id: 'check-tpho-lab',
      promptTh: 'จากผลการทดลองข้างต้น พจน์ใดเป็นแหล่งความคลาดเคลื่อนหลักที่ทำให้เกิด $\\sigma_L$?',
      optionsTh: [
        'ความคลาดเคลื่อนของจุดตัดแกน $\\sigma_c / c \\approx 4.2\\%$ (ใหญ่กว่า $\\sigma_m/m$ กว่า 5 เท่า!)',
        'ความคลาดเคลื่อนของความชัน $\\sigma_m / m \\approx 0.8\\%$',
        'ทั้งสองพจน์มีขนาดเท่ากันพอดี',
        'ความคลาดเคลื่อนของค่า $\\pi$',
      ],
      correctOptionIndex: 0,
      explanationTh: 'ถูกต้อง! เมื่อรวมแบบ Quadrature $\\sqrt{4.17^2 + 0.79^2} \\approx 4.24\\%$ เห็นได้ชัดว่าจุดตัดแกน $c$ เป็นตัวคุมความคลาดเคลื่อนหลัก — ข้อสอบ TPhO ชอบถามวิเคราะห์แหล่งความคลาดเคลื่อนหลักแบบนี้มาก!',
    },
  },
];

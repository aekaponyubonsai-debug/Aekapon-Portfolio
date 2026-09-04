// All 20 portfolio projects — text is verbatim from the client's detail PDFs.
// Only genuine typos were corrected; wording is preserved as provided.
// `title` is the display name; folder ids (for images) stay unchanged.
// `sortIndex` controls the order shown on the Work page.
//
// `hero` (optional) controls the detail-page hero:
//   gradient / gradientAngle / ink / images[] / links[] / sponsors
//
// `detailLayout` (optional) controls images inside the detail body sections:
//   production: { images:[...ชื่อไฟล์], perRow: จำนวนต่อแถว, position:"before"|"after" }
//   outcome:    { images:[...ชื่อไฟล์], perRow, position }
//   (position = วางก่อน "before" หรือ หลัง "after" ข้อความ/การ์ดในหัวข้อนั้น)
// group: "uxui" | "media"

export const projects = [
  {
    "id": "dine",
    "index": 1,
    "group": "uxui",
    "title": "DINE",
    "subtitle": "Diabetic Food Service Platform",
    "tagline": "Redesigning Complex Interface Features into an Intuitive Mobile Navigation System within 1 Week",
    "year": "2024",
    "role": "Sole UX/UI Designer",
    "award": "Freelance / Client Project (International Client) UX/UI Design Case Study",
    "featured": true,
    "featuredCaption": "Mobile App · แก้ไขปัญหา User Journey",
    "blurb": "แอปสั่งอาหารสุขภาพเฉพาะบุคคลคุมระดับน้ำตาลและจัดการมื้ออาหาร โดยปรับปรุง User Journey และ Navigation",
    "thumb": "",
    "skills": [
      "Product Design",
      "Mobile Application",
      "User Experience"
    ],
    "meta": {
      "Duration": "1 Week",
      "Client": "International Client (English Brief)"
    },
    "challenge": "ลูกค้าต่างประเทศต้องการพัฒนา Prototype Mobile Application ในรูปแบบ Diabetic Food Service Platform ซึ่งความท้าทายหลัก คือภาพแนวคิดเดิมเน้นเฉพาะตัว Key Feature แต่ยังขาดความเชื่อมโยงของหน้าต่าง เมนู และโครงสร้างการนำทาง (Navigation) ทำให้ผู้ใช้อาจเกิดความสับสน โดยผมต้องดำเนินการสื่อสารและรับบรีฟภาษาอังกฤษทั้งหมดเพื่อนำข้อมูลมาจัดทำโครงสร้างใหม่",
    "role_detail": "Cross-Border Communication: สื่อสารภาษาอังกฤษและรับบรีฟข้อมูลตรงจากลูกค้าต่างชาติ · Information Architecture (IA): ออกแบบระบบความสัมพันธ์การเชื่อมต่อหน้าจอ (Screen Relations) · Interaction Design & Prototyping: วางผังโครงสร้างเพื่อส่งมอบ High-Fidelity UI บนโปรแกรม Figma",
    "research": [
      {
        "h": "From Journey Map to Insights",
        "t": "จากการวิเคราะห์ User Journey Map ของกลุ่มผู้ใช้ควบคุมน้ำตาล พบจุดวิกฤต (Critical Pain Points) ในช่วงขั้นตอนการตัดสินใจ (Decision) และการรับบริการ (Service) เนื่องจากระบบนำทางเดิมมีความซับซ้อนเกินไป ส่งผลให้เกิดความกังวลด้านคุณค่าโภชนาการและความโปร่งใสของวัตถุดิบ ผมจึงถอดรหัสและดึงเอา Core Value ของผลิตภัณฑ์มาเป็นตัวตั้งต้นในการดีไซน์ระบบนำทางใหม่ ดังนี้",
        "items": [
          "Ingredient Customization: ปรับแต่งวัตถุดิบได้ตามใจชอบ โดยค่าโภชนาการจะคำนวณเปลี่ยนตามสัดส่วนจริงอัตโนมัติ",
          "AI Sugar Prediction Graph: แดชบอร์ดแสดงกราฟประมวลผลล่วงหน้า คาดการณ์ทิศทางระดับน้ำตาลในกระแสเลือด",
          "Specific Restaurant Delivery: ระบบสั่งซื้อและส่งตรงอาหารสุขภาพเฉพาะทางถึงบ้าน"
        ]
      }
    ],
    "solution": [
      {
        "h": "Navigation Overhaul (User Flow Chart)",
        "t": "แผนผังระบบนำทางใหม่ที่ถูกจัดเรียงบน Figma เพื่อแก้ไขแนวคิดเดิมของลูกค้าที่ขาดโครงสร้างเชื่อมโยง โดยฉันได้ปรับเปลี่ยนจากระบบเมนูที่ซับซ้อนให้กลายเป็น Linear Navigation Flow ที่มีความสัมพันธ์ระหว่างหน้าต่างอย่างเป็นระบบ ช่วยให้ผู้ใช้เข้าถึงฟังก์ชันสำคัญได้ภายในระยะการคลิก (Click-Depth) ที่สั้นที่สุด ดังนี้:"
      },
      {
        "h": "Seamless Informational Flow",
        "t": "ปรับระบบนำทางให้สอดรับกับพฤติกรรมผู้ป่วย โดยเมื่อเลือกเมนูอาหารสุขภาพ ข้อมูลโภชนาการที่จำเป็นอย่างน้ำตาล สารอาหาร และค่า GI (Glycemic Index) จะถูกดันขึ้นมาแสดงผลทันทีอย่างโปร่งใสในหน้าแรก ไม่จมลึกอยู่ด้านหลังระบบ"
      },
      {
        "h": "Dynamic Ingredient Customization",
        "t": "ยกระดับเส้นทางการใช้งาน (User Journey) ในส่วนการปรับเปลี่ยนตัวเลือกวัตถุดิบ โดยค่าพลังงานและปริมาณกรัมจะแปรผันและคำนวณใหม่แบบเรียลไทม์ตามสัดส่วนที่ผู้ใช้กดเลือกจริง"
      },
      {
        "h": "AI-Driven Blood Glucose Prediction Dashboard",
        "t": "พัฒนาหน้าจอแสดงผลลัพธ์ขั้นสุดท้ายก่อนยืนยันคำสั่งซื้อ โดยเชื่อมต่อโครงสร้างระบบนำทางเข้ากับ กราฟจำลองการตอบสนองของระดับน้ำตาลในเลือด (Blood Sugar Impact) เพื่อให้ผู้ป่วยเบาหวานมั่นใจในความปลอดภัยและคุณค่าทางสุขภาพ 100% ก่อนส่งต่อเข้าสู่ระบบจัดการจัดส่งสินค้า"
      }
    ],
    "outcomes": [
      {
        "big": "2 Rounds",
        "label": "Iterative Feedback Loop",
        "t": "ปรับปรุงงานร่วมกับลูกค้าต่างประเทศจำนวน 2 รอบ เพื่อเก็บรายละเอียดฟังก์ชันและสร้างความ Visual Refinement เพื่อให้ตรงตามความต้องการเชิงธุรกิจของลูกค้าให้มากที่สุด"
      },
      {
        "big": "100%",
        "label": "Project On-Time Delivery Rate",
        "t": "อัตราความสำเร็จในการส่งมอบผลิตภัณฑ์สร้างระบบนำทาง (Navigation Flow) และ High-Fidelity UI บน Figma ที่ตรงตามขอบเขตงาน (Scope) และครบตามกรอบเวลา 7 วันที่ตกลงกับลูกค้าไว้"
      }
    ],
    "challengeList": [
      {
        "h": "",
        "t": "ลูกค้าต่างประเทศต้องการพัฒนา Prototype Mobile Application ในรูปแบบ Diabetic Food Service Platform ซึ่งความท้าทายหลัก คือภาพแนวคิดเดิมเน้นเฉพาะตัว Key Feature แต่ยังขาดความเชื่อมโยงของหน้าต่าง เมนู และโครงสร้างการนำทาง (Navigation) ทำให้ผู้ใช้อาจเกิดความสับสน โดยผมต้องดำเนินการสื่อสารและรับบรีฟภาษาอังกฤษทั้งหมดเพื่อนำข้อมูลมาจัดทำโครงสร้างใหม่"
      }
    ],
    "roleList": [
      {
        "h": "Cross-Border Communication",
        "t": "สื่อสารภาษาอังกฤษและรับบรีฟข้อมูลตรงจากลูกค้าต่างชาติ"
      },
      {
        "h": "Information Architecture (IA)",
        "t": "ออกแบบระบบความสัมพันธ์การเชื่อมต่อหน้าจอ (Screen Relations)"
      },
      {
        "h": "Interaction Design & Prototyping",
        "t": "วางผังโครงสร้างเพื่อส่งมอบ High-Fidelity UI บนโปรแกรม Figma"
      }
    ],
    "sortIndex": 0,
    "hero": {
      "gradient": [
        "#7BEE80",
        "#E3F2D9"
      ],
      "gradientAngle": "90deg",
      "ink": "dark",
      "images": [
        {
          "file": "01-hero.png",
          "bare": true
        }
      ],
      "sponsors": false,
      "imagePosition": "side"
    },
    "hideMeta": true,
    "researchTitle": "RESEARCH & ANALYSIS: Data-Driven Behavioral Insights",
    "detailLayout": {
      "research": {
        "images": [
          "02.png"
        ],
        "layout": "text-left-image-right",
        "caption": "ภาพ User Journey Map ของลูกค้า"
      },
      "solutionTop": {
        "images": [
          "flowchart.png"
        ],
        "perRow": 1,
        "caption": "แผนผัง Flowchart ที่ออกแบบขึ้นใหม่",
        "full": true,
        "maxHeight": "fit"
      },
      "production": {
        "images": [
          "03.png",
          "04.png",
          "05.png",
          "06.png",
          "07.png"
        ],
        "perRow": 5,
        "position": "after",
        "full": true,
        "imgHeight": 400
      }
    }
  },
  {
    "id": "stardust-startup",
    "index": 2,
    "group": "uxui",
    "title": "STARDUST",
    "subtitle": "Text-Based Expressive Writing Platform for Youth Self-Healing",
    "tagline": "Developing a Text-Based Expressive Writing Platform to Facilitate Youth Self-Healing Mechanics within 3 Days",
    "year": "2024",
    "role": "Team Lead & Lead UX/UI Designer",
    "award": "รางวัลชมเชย (Honorable Mention) — SUT Startup Camp #23",
    "featured": true,
    "featuredCaption": "Mental Health App · รางวัล SUT Startup Camp",
    "blurb": "รางวัลชมเชย SUT Startup Camp #23 หัวหน้าทีมพัฒนาระบบดูแลสุขภาพจิตด้วยการพิมพ์ความรู้สึกของผู้ใช้",
    "thumb": "",
    "skills": [
      "Team Lead",
      "Mobile Product Design",
      "Low-Code Prototyping",
      "Database Logic"
    ],
    "meta": {
      "Duration": "3 Days (SUT Startup Camp #23)",
      "Target Audience": "กลุ่มเยาวชนวัยรุ่น นักศึกษาช่วงอายุ 19–22 ปี"
    },
    "challenge": "จากสถิติผู้ป่วยจิตเวชที่มีแนวโน้มเพิ่มสูงขึ้นอย่างต่อเนื่อง สวนทางกับจำนวนบุคลากรทางการแพทย์ที่มีอยู่อย่างจำกัด จึงเกิดภาวะคอขวดที่จำนวนผู้ป่วยหนาแน่นกว่าบุคลากร ความท้าทายคือการออกแบบเครื่องมือในขั้นแรกสุดของการรักษา คือความสามารถในการเยียวยาจิตใจด้วยตนเอง (Self-Healing) ผ่านการเขียนบำบัด (Expressive Writing) เพื่อลดภาระงานของบุคลากรในระบบสาธารณสุข",
    "role_detail": "Agile Team Management: บริหารจัดการทีม 4 คน ระดมสมองและสปรินต์พัฒนาผลิตภัณฑ์ (Product Development) ให้เสร็จสมบูรณ์ภายในกรอบเวลาเพียง 3 วัน 2 คืน ท่ามกลาง 10 ทีมทั่วแคมป์ · Technical Prototyping: ออกแบบและพัฒนา Mobile Prototype ผ่านแพลตฟอร์ม GuildApp โดยเชื่อมต่อฐานข้อมูลจริงกับ Google Sheets เพื่อจำลองการทำงานของระบบจริง",
    "research": [
      {
        "h": "From Data to Insights",
        "t": "เพื่อความแม่นยำทางข้อมูล (Data-Driven UX) ทีมงานได้อ้างอิงข้อมูลสถิติเชิงพฤติกรรม ร่วมกับการลงพื้นที่สัมภาษณ์กลุ่มตัวอย่างนักศึกษาจริงจำนวน 14 คน เพื่อค้นหา Insights ปัญหาความเครียดสะสม และนำข้อมูลเหล่านั้นมาแปรเปลี่ยนเป็น Information Architecture เพื่อตอบโจทย์พฤติกรรมของผู้ใช้ที่ไม่ต้องการถูกตัดสินจากคนรอบข้าง"
      },
      {
        "h": "Target Audience",
        "t": "กลุ่มเป้าหมายหลัก (Primary Target) คือกลุ่มนักศึกษาและวัยรุ่นช่วงอายุ 19-22 ปี ที่เผชิญความเครียดสะสม"
      }
    ],
    "solution": [
      {
        "h": "Mental Health Support Navigation (User Flow)",
        "t": "การจัดระเบียบโครงสร้างระบบนำทางและ Information Architecture โดยมุ่งเน้นการสร้าง Gamified Self-Healing Journey ที่มีความลื่นไหลและเข้าใจง่ายที่สุด สอดคล้องกับพฤติกรรมของวัยรุ่นที่ต้องการพื้นที่ปลอดภัยในการระบายความรู้สึกโดยไม่ถูกตัดสินจากสังคมรอบข้าง โดยระบบนำทางหลักถูกพัฒนาขึ้นผ่านโครงสร้างเครื่องมือ Low-Code Platform (GuildApp) และผูกระบบฐานข้อมูลหลังบ้านร่วมกับ Google Sheets เพื่อจัดการเก็บค่าตัวแปรอารมณ์จริงของผู้ใช้งาน"
      },
      {
        "h": "Key Interface Implementation",
        "t": "",
        "subs": [
          {
            "t": "Expressive Input Screen: หน้าจอเริ่มต้นที่ถูกออกแบบให้มีความผ่อนคลายด้วยลูกเล่น คำอวยพรและภาพโปสเตอร์สร้างแรงบันดาลใจในหน้าแรก เมื่อผู้ใช้กดปุ่มระบบนำทางจะนำพาเข้าสู่หน้าต่างกล่องข้อความอัจฉริยะ (Add Feeling Screen) รองรับการพิมพ์สะท้อนอารมณ์ความรู้สึกได้อย่างอิสระโดยไม่มีการยัดเยียดกรอบคำถาม",
            "imagesBefore": [
              "04.png",
              "05.png"
            ]
          },
          {
            "t": "Dual Interaction Paths: เมื่อผู้ใช้เสร็จสิ้นกระบวนการเขียนบำบัด (Expressive Writing) ระบบนำทางจะมอบทางเลือกในการจัดการอารมณ์ออกเป็น 2 เส้นทางปฏิสัมพันธ์ (Interaction Paths) ได้แก่:\n- NABULA FLAGON / Nebula Pathway: เส้นทางสำหรับส่งต่อเรื่องราวดีๆ และความรู้สึกเชิงบวก โดยข้อความจะถูกเปลี่ยนสภาพ (Transform) ให้กลายเป็นดวงดาวลอยล่องขึ้นสู่ระบบนำทางบนท้องฟ้าและกาแล็กซี\n- VOID VIDE / Destruction Pathway: เส้นทางสำหรับอารมณ์เชิงลบหรือความเครียดสะสม โดยข้อความระบายจะถูกส่งดิ่งลงสู่หลุมดำเพื่อทำลายทิ้ง (Destruction Mechanic) เพื่อสร้างความรู้สึกปลดปล่อยและสบายใจแก่ผู้ใช้งาน",
            "imagesBefore": [
              "06.png",
              "07.png",
              "08.png"
            ]
          },
          {
            "t": "Data-Driven Lunarmeter Dashboard: ระบบแดชบอร์ดจำลองสภาวะจิตใจขั้นสูง (Database Dashboard) ที่ทำการดึงข้อมูลค่าตัวแปรสถิติจำนวนข้อความจาก Google Sheets มาประมวลผลเป็นรูปร่างของดวงจันทร์ (Lunarmeter) โดยหากผู้ใช้มีสถิติการส่งดาวขึ้นฟ้าพาร์ท Nebula เยอะ ดวงจันทร์บนหน้าจอจะสว่างไสวเต็มดวง แต่หากส่งเข้าหลุมดำ Void Vide เยอะ ดวงจันทร์จะค่อยๆ มืดดับลง เพื่อสะท้อนภาพรวมสุขภาพจิตให้ผู้ใช้ประเมินตนเองได้อย่างเป็นรูปธรรม",
            "imagesBefore": [
              "09.png"
            ]
          },
          {
            "t": "Engagement Retention Mechanisms: ระบบนำทางส่วนท้ายที่ช่วยตรึงความผูกพันของผู้ใช้งาน (User Retention) ประกอบด้วย ระบบเนื้อเรื่องและภารกิจกลุ่มดาว (Galictic Story) ซึ่งจะทำการล็อกเนื้อหาเอาไว้ และจะทยอยปลดล็อกเนื้อเรื่องบทถัดไปตามสัดส่วนจำนวนข้อความที่ผู้ใช้พิมพ์สะสมเข้ามาในระบบ ควบคู่ไปกับฟังก์ชัน ระบบจำลองห้องแชทกลุ่มสาธารณะ (Messages / Global Chat Simulation) สำหรับการสร้าง Community ที่ปลอดภัย และหน้าต่างแบบทดสอบประเมินสุขภาพจิตเบื้องต้นอ้างอิงเกณฑ์จากกรมสุขภาพจิต เพื่อเป็นเส้นทางเชื่อมโยงส่งต่อผู้ป่วยในกรณีที่ต้องการการรักษาขั้นถัดไป",
            "imagesBefore": [
              "10.png",
              "11.png"
            ]
          }
        ]
      }
    ],
    "outcomes": [
      {
        "big": "Honorable Mention",
        "label": "SUT Startup Camp #23",
        "t": "ชิ้นงาน Prototype ได้รับการคัดเลือกจากคณะกรรมการผู้เชี่ยวชาญให้ได้รับรางวัลชมเชยจากทั้งหมด 10 ทีมทั่วแคมป์"
      },
      {
        "big": "60 Hours",
        "label": "Agile Prototype Turnaround",
        "t": "บริหารทีมและส่งมอบระบบ Interactive Mobile Prototype ที่ผูกฐานข้อมูล Google Sheets ได้สำเร็จภายใน 3 วัน 2 คืน"
      },
      {
        "big": "100%",
        "label": "Qualitative Research Sample",
        "t": "ข้อมูลการออกแบบทั้งหมดอ้างอิงจากการทำ User Research และสัมภาษณ์ผู้ใช้จริง 14 คน"
      }
    ],
    "challengeList": [
      {
        "h": "",
        "t": "จากสถิติผู้ป่วยจิตเวชที่มีแนวโน้มเพิ่มสูงขึ้นอย่างต่อเนื่อง สวนทางกับจำนวนบุคลากรทางการแพทย์ที่มีอยู่อย่างจำกัด จึงเกิดภาวะคอขวดที่จำนวนผู้ป่วยหนาแน่นกว่าบุคลากร ความท้าทายคือการออกแบบเครื่องมือในขั้นแรกสุดของการรักษา คือความสามารถในการเยียวยาจิตใจด้วยตนเอง (Self-Healing) ผ่านการเขียนบำบัด (Expressive Writing) เพื่อลดภาระงานของบุคลากรในระบบสาธารณสุข"
      }
    ],
    "roleList": [
      {
        "h": "Agile Team Management",
        "t": "บริหารจัดการทีม 4 คน ระดมสมองและสปรินต์พัฒนาผลิตภัณฑ์ (Product Development) ให้เสร็จสมบูรณ์ภายในกรอบเวลาเพียง 3 วัน 2 คืน ท่ามกลาง 10 ทีมทั่วแคมป์"
      },
      {
        "h": "Technical Prototyping",
        "t": "ออกแบบและพัฒนา Mobile Prototype ผ่านแพลตฟอร์ม GuildApp โดยเชื่อมต่อฐานข้อมูลจริงกับ Google Sheets เพื่อจำลองการทำงานของระบบจริง"
      }
    ],
    "sortIndex": 1,
    "hideMeta": true,
    "hero": {
      "gradient": [
        "#0A014D",
        "#642F6C",
        "#AC7A74"
      ],
      "gradientType": "linear",
      "gradientAngle": "160deg",
      "ink": "light",
      "images": [
        {
          "file": "01-hero.png",
          "bare": true
        }
      ],
      "imagePosition": "side",
      "sponsors": false
    },
    "researchTitle": "RESEARCH & ANALYSIS: Pain Points via Journey Map",
    "detailLayout": {
      "research": {
        "images": [
          "02.png"
        ],
        "position": "before",
        "caption": "ภาพกราฟสถิติสัดส่วนความเครียดของเยาวชน"
      },
      "solutionTop": {
        "images": [
          "03.png"
        ],
        "perRow": 1,
        "caption": "ภาพ User Journey Map",
        "full": true,
        "maxHeight": 200
      },
      "outcome": {
        "images": [
          "12.png"
        ],
        "perRow": 1,
        "position": "before",
        "caption": "ภาพเกียรติบัตรรางวัลชมเชย (Honorable Mention Award) จาก SUT Startup Camp #23"
      }
    },
    "solutionLabelOverride": "DESIGN SOLUTION"
  },
  {
    "id": "lostory",
    "index": 3,
    "group": "uxui",
    "title": "LOSTORY",
    "subtitle": "User Research-Driven Interactive Media Web Prototype",
    "tagline": "What We Forget May Not Have Forgotten Us: Translating Campus Lost & Found into an Interactive Storytelling Experience",
    "year": "2024",
    "role": "Sole UX/UI Designer & Visual Artist",
    "award": "ผลงานระดับเกรด A — โครงงานนิเทศศาสตร์ดิจิทัล 1 (มหาวิทยาลัยเทคโนโลยีสุรนารี)",
    "featured": true,
    "featuredCaption": "Interactive Web · ทำ User Research",
    "blurb": "Interactive Media Website ดีไซน์จากข้อมูล User Research เพื่อเล่าเรื่องราวสิ่งของที่ถูกลืมใน มทส.",
    "thumb": "",
    "skills": [
      "Sole UX/UI Designer",
      "Interactive Storytelling",
      "Design Thinking",
      "User Research"
    ],
    "meta": {
      "Duration": "3 เดือน (Full Semester Project)",
      "Target Audience": "กลุ่มนักศึกษาช่วงอายุ 19–22 ปี"
    },
    "challenge": "จากการลงพื้นที่สำรวจจริงพบปัญหาว่า สิ่งของตกหล่นภายในอาคารเรียน มทส. มักถูกทิ้งลืมไว้ที่โต๊ะ รปภ. เป็นเวลานับปี และนักศึกษาเกินกว่า 42.9% รู้สึกไม่มั่นใจ ไม่กล้ายุ่ง หรือกลัวถูกเข้าใจผิดเวลาพบของหาย แม้ปัจจุบันจะมีกลุ่ม Facebook “มทส.คนดี” ของหายต้องได้คืน เป็นศูนย์กลางแจ้งของหายอยู่แล้ว แต่ยังขาดสื่อกลางที่ช่วยสร้างแรงจูงใจเชิงบวกและความตระหนักรู้ทางความรู้สึก ผมจึงเปลี่ยนแนวคิดจากการสร้างระบบเว็บฐานข้อมูลทั่วไปให้กลายเป็นสื่อ Interactive Media ในรูปแบบเกมเล่าเรื่อง",
    "role_detail": "Design Thinking Framework: ประยุกต์ใช้กระบวนการคิดเชิงออกแบบครบทั้งลูป ตั้งแต่การทำความเข้าใจปัญหา (Empathize), กำหนดโจทย์ (Define), ระดมความคิดพลิกแพลงระบบ (Ideate), สร้างชิ้นงานต้นแบบ (Prototype) ไปจนถึงการทดสอบประสิทธิภาพกับกลุ่มเป้าหมายจริง (Test) · User Research & Strategy: วางแผนและเก็บข้อมูลวิจัยเชิงคุณภาพผ่านแบบสำรวจออนไลน์ พร้อมลงพื้นที่ภาคสนามเพื่อสัมภาษณ์เชิงลึกร่วมกับกลุ่มนักศึกษา แม่บ้าน และเจ้าหน้าที่ รปภ. ประจำอาคารเรียน มทส. · Interaction & Navigation Architecture: จัดทำ Information Architecture และเขียนแผนผังระบบนำทางตรรกะแตกแขนง (Branching User Flow) รองรับปลายทางเนื้อเรื่องที่แตกต่างกันถึง 27 รูปแบบ · Visual Assets & UI Design: ออกแบบระบบ Visual Design, โทนสีคอนเซปต์, รูปเล่ม Interface และวาดภาพประกอบตัวละครกราฟิก 2D “น้องเอลโร” (Elro) ทั้งหมดด้วยตนเองผ่าน Adobe Photoshop และ Figma",
    "research": [
      {
        "h": "Phase 1: Context Survey & Interview",
        "t": "ส่งแบบฟอร์มสำรวจออนไลน์ประเมินพฤติกรรมความถี่การทำของหายร่วมกับนักศึกษา มทส. ควบคู่กับการลงพื้นที่สัมภาษณ์แม่บ้านและเจ้าหน้าที่รักษาความปลอดภัย (รปภ.) ประจำอาคารเรียนรวม 1, 2 และอาคารรัฐสีมาคุณากรเพื่อหาจุดคอขวดที่ของถูกทิ้งลืมบ่อยที่สุด"
      },
      {
        "h": "Phase 2: Usability Testing รอบที่ 1 (Prototype V.1)",
        "t": "ทดสอบการใช้งานกับกลุ่มตัวอย่างนักศึกษาจำนวน 14 คน ค้นพบจุดบกพร่องที่ต้องแก้ไขปรับปรุง คือ ตัวละครเอกดูเป็นก้อนฝุ่นมากเกินไป, โครงสร้างเนื้อเรื่องสั้นเกินไป, ขนาดปุ่มกดยาก และระบบเปลี่ยนหน้าข้อความมีความหน่วง (Interaction Latency) บน iOS"
      },
      {
        "h": "Phase 3: Final Usability Validation (Prototype V.2)",
        "t": "นำชิ้นงานเวอร์ชันอัปเดตไปทดสอบซ้ำกับกลุ่มผู้ใช้จริงจำนวน 8 คน เพื่อประเมินผลลัพธ์การปรับโฉมสีน้องเอลโร (Elro) การขยายขนาดปุ่มกด และความลื่นไหลของการปรากฏข้อความสติกเกอร์เอฟเฟกต์"
      }
    ],
    "solution": [
      {
        "h": "Key Interface Implementation",
        "t": "",
        "subsLR": [
          {
            "t": "หน้าต่างเกริ่นนำที่เน้นการปรับ Mood & Tone ให้อบอุ่น สงบ และปลอดภัย พร้อมปุ่มนำทางเชิงรุก \"แตะเพื่อเริ่ม\" เพื่อดึงผู้ใช้เข้าสู่โลกมุมมองของสิ่งของที่ถูกลืมผ่านตัวละคร \"น้องเอลโร\" (Elro) พลังงานลึกลับที่มีชีวิตจิตใจ",
            "imagesLeft": [
              "04.png",
              "05.png"
            ],
            "h": "Introductory Experience"
          },
          {
            "t": "ออกแบบระบบนำทางประเภททางเลือก (Branching Logic) ในเนื้อเรื่อง โดยทุกการตัดสินใจและการคลิกเลือกคำตอบของผู้ใช้จะส่งผลต่อการคำนวณและนำพาไปสู่เส้นทางย่อยที่แตกแขนงแตกต่างกันออกไป โดยโครงสร้างระบบสามารถรองรับปลายทางบทสรุปที่ต่างกันได้ถึง 27 แบบ",
            "imagesLeft": [
              "06.png"
            ],
            "h": "Branching Decision System"
          },
          {
            "t": "เมื่อผู้ใช้เดินทางไปจนสุดเส้นทาง ระบบนำทางจะแสดงผลหน้าสรุปความสำเร็จ 3 มิติในหน้าต่างเดียว คือ เฉลยประเภทวัตถุจริง (เช่น บัตรนักศึกษา) บอกเล่าสถานการณ์ปลายทางว่าได้กลับคืนสู่มือเจ้าของอย่างปลอดภัยหรือไม่ และเชื่อมโยงสู่ระบบประเมินจิตวิทยาความรู้สึกสะท้อนตัวตนผู้เล่น",
            "imagesLeft": [
              "07.png"
            ],
            "h": "Multidimensional Outcome Screen"
          },
          {
            "t": "ที่ปุ่มท้ายสุดของบทสรุป ระบบนำทางจะแบ่งปลายทางการจัดการออกเป็น 2 ทิศทางหลัก: ตามรอยต่อในกลุ่มนี้ (External Link) พากระโดดเข้าสู่กลุ่ม Facebook ชุมชน “มทส.คนดี”; สำรวจของตกหล่น หน้าต่างคลังข้อมูลดิจิทัลภายในระบบ จัดเรียงสไตล์ Grid Layout แสดงรูปภาพและข้อมูลสถิติของหายจริงที่ยังรอคอยเจ้าของ แยกหมวดหมู่ตามรายอาคาร",
            "imagesLeft": [
              "08.png",
              "09.png"
            ],
            "h": "Real-World Connectivity & Inventory Database"
          }
        ]
      }
    ],
    "outcomes": [
      {
        "big": "A Grade",
        "label": "Academic Excellence Validation",
        "t": "ชิ้นงานโครงงานและผลลัพธ์การออกแบบสื่อปฏิสัมพันธ์ (Interactive Media Website) ได้รับการประเมินและคัดเลือกให้ได้รับผลการเรียนระดับเกรด A ในรายวิชาโครงงานนิเทศศาสตร์ดิจิทัล 1 จากคณาจารย์ผู้ทรงคุณวุฒิ"
      },
      {
        "big": "4.67/5.00",
        "label": "User Advocacy & Shareability Rate",
        "t": "คะแนนเฉลี่ยความพึงพอใจสูงสุดจากกลุ่มผู้ทดสอบใช้งานจริง ยืนยันว่าผู้ใช้งานยินดีที่จะแชร์เว็บไซต์นี้ให้แก่เพื่อนหรือคนรอบข้าง บรรลุตามวัตถุประสงค์หลักในการสร้าง Social Engagement"
      },
      {
        "big": "4.50/5.00",
        "label": "Value Realization Index",
        "t": "ดัชนีชี้วัดผลลัพธ์ด้านการเปลี่ยนพฤติกรรมและความรู้สึกของผู้ใช้งาน โดยยอมรับว่าโครงสร้างการเล่าเรื่องของ LOSTORY ช่วยให้กลับมาตระหนักถึงคุณค่าของสิ่งของเล็กๆ ที่ถูกหลงลืมไว้ในชีวิตประจำวันได้เป็นอย่างดี"
      },
      {
        "big": "27 Endings",
        "label": "Branching Architecture Density",
        "t": "ความซับซ้อนสมบูรณ์ของโครงสร้างทางเลือกของเรื่องราว (Branching Logic) ที่ถูกออกแบบและร้อยเรียงบนโปรแกรม Figma โดยรองรับฉากจบที่เป็นไปได้ถึง 27 รูปแบบตามการตัดสินใจของผู้ใช้"
      }
    ],
    "challengeList": [
      {
        "h": "",
        "t": "จากการลงพื้นที่สำรวจจริงพบปัญหาว่า สิ่งของตกหล่นภายในอาคารเรียน มทส. มักถูกทิ้งลืมไว้ที่โต๊ะ รปภ. เป็นเวลานับปี และนักศึกษาเกินกว่า 42.9% รู้สึกไม่มั่นใจ ไม่กล้ายุ่ง หรือกลัวถูกเข้าใจผิดเวลาพบของหาย แม้ปัจจุบันจะมีกลุ่ม Facebook “มทส.คนดี” ของหายต้องได้คืน เป็นศูนย์กลางแจ้งของหายอยู่แล้ว แต่ยังขาดสื่อกลางที่ช่วยสร้างแรงจูงใจเชิงบวกและความตระหนักรู้ทางความรู้สึก ผมจึงเปลี่ยนแนวคิดจากการสร้างระบบเว็บฐานข้อมูลทั่วไปให้กลายเป็นสื่อ Interactive Media ในรูปแบบเกมเล่าเรื่อง"
      }
    ],
    "roleList": [
      {
        "h": "Design Thinking Framework",
        "t": "ประยุกต์ใช้กระบวนการคิดเชิงออกแบบครบทั้งลูป ตั้งแต่การทำความเข้าใจปัญหา (Empathize), กำหนดโจทย์ (Define), ระดมความคิดพลิกแพลงระบบ (Ideate), สร้างชิ้นงานต้นแบบ (Prototype) ไปจนถึงการทดสอบประสิทธิภาพกับกลุ่มเป้าหมายจริง (Test)"
      },
      {
        "h": "User Research & Strategy",
        "t": "วางแผนและเก็บข้อมูลวิจัยเชิงคุณภาพผ่านแบบสำรวจออนไลน์ พร้อมลงพื้นที่ภาคสนามเพื่อสัมภาษณ์เชิงลึกร่วมกับกลุ่มนักศึกษา แม่บ้าน และเจ้าหน้าที่ รปภ. ประจำอาคารเรียน มทส."
      },
      {
        "h": "Interaction & Navigation Architecture",
        "t": "จัดทำ Information Architecture และเขียนแผนผังระบบนำทางตรรกะแตกแขนง (Branching User Flow) รองรับปลายทางเนื้อเรื่องที่แตกต่างกันถึง 27 รูปแบบ"
      },
      {
        "h": "Visual Assets & UI Design",
        "t": "ออกแบบระบบ Visual Design, โทนสีคอนเซปต์, รูปเล่ม Interface และวาดภาพประกอบตัวละครกราฟิก 2D “น้องเอลโร” (Elro) ทั้งหมดด้วยตนเองผ่าน Adobe Photoshop และ Figma"
      }
    ],
    "sortIndex": 2,
    "hero": {
      "gradient": [
        "#7B7264",
        "#0C0801"
      ],
      "gradientType": "radial",
      "gradientCenter": "50% 100%",
      "ink": "light",
      "images": [
        {
          "file": "01-hero.png",
          "bare": true
        }
      ],
      "imagePosition": "side",
      "sponsors": false
    },
    "researchTitle": "RESEARCH & ANALYSIS: Triple-Phase User Insights",
    "solutionLabelOverride": "DESIGN SOLUTION",
    "detailLayout": {
      "research": {
        "images": [
          "02.png"
        ],
        "position": "before",
        "caption": "ภาพภาพถ่ายสิ่งของตกหล่นจริงที่กองอยู่ที่โต๊ะเจ้าหน้าที่รักษาความปลอดภัย มทส.",
        "maxHeight": 360
      },
      "solutionTop": {
        "images": [
          "03.png"
        ],
        "perRow": 1,
        "caption": "ภาพ User Journey Map",
        "full": true,
        "maxHeight": 280
      }
    }
  },
  {
    "id": "korat-future-life",
    "index": 4,
    "group": "uxui",
    "title": "KORAT FUTURE LIFE",
    "subtitle": "Omnichannel Exhibition & Interactive Media Platform",
    "tagline": "Omnichannel Creative Direction: Leading a Cross-functional Team to Architect an Interactive Phygital Exhibition and Web Platform for Urban Awareness",
    "year": "2024",
    "role": "Sole UX/UI Designer & Visual Artist",
    "award": "ผลงานระดับเกรด A — โครงงานนิเทศศาสตร์ดิจิทัล 2 (มหาวิทยาลัยเทคโนโลยีสุรนารี)",
    "featured": true,
    "featuredCaption": "Interactive Web · สื่อสำหรับนิทรรศการ",
    "blurb": "หัวหน้าทีมจัดทำสื่อ Interactive Website, นิทรรศการ และคอนเทนต์โซเชียลมีเดีย",
    "thumb": "",
    "skills": [
      "Phygital Product Management",
      "Interactive Web Design",
      "Spatial UX & Projection Mapping",
      "SEO Optimization"
    ],
    "meta": {
      "Duration": "3 Months (Full Term Project)",
      "Team Structure": "5 Core Members (2 Exhibition Designers | 2 Content Creators | 1 Lead Interactive Dev)",
      "Core Conceptual Architecture": "เมือง (City Hub) → คน (People) → เศรษฐกิจ (Economy)",
      "Physical Space Location": "อาคารรัฐสีมาคุณากร ชั้น 1 และ ชั้น 3 (ห้อง Projection Mapping) มหาวิทยาลัยเทคโนโลยีสุรนารี"
    },
    "challenge": "The Infrastructure vs Quality of Life Gap: ทิศทางการพัฒนาเมืองในปัจจุบันมักมุ่งเน้นไปที่สิ่งก่อสร้างทางกายภาพและการคมนาคม ทำให้ประชาชนส่วนใหญ่ขาดการตระหนักรู้ในมิติด้านสิ่งแวดล้อม ความเป็นอยู่ หรือพื้นที่สร้างสรรค์ของชุมชน ท้าทายกระบวนการของทีมงานขนาด 5 คนที่ต้องแปรผันข้อมูลผังเมืองที่เข้าใจยาก ให้กลายเป็น Journey สื่อผสมผสานที่สามารถเปิดพื้นที่ให้ผู้คนเข้ามามีส่วนร่วมออกแบบเมืองในฝันได้อย่างสมบูรณ์",
    "role_detail": "Team Leader & Creative Director (หัวหน้าทีม): ควบคุมทิศทาง Mood & Tone บริหารวิสัยทัศน์ผลิตภัณฑ์ภาพรวม สับรางกระจายคิวงานข้ามแผนก (Exhibition, Content, Web) และจัดทำรูปเล่มสรุปผลสัมฤทธิ์ฉบับสมบูรณ์ (Final Documentation Ledger) · Lead UX/UI Designer (Interactive Web): วางโครงสร้าง Information Architecture ออกแบบระบบนำทางและอินเตอร์เฟสตัวเว็บไซต์ปฏิสัมพันธ์ทั้งหมดผ่านโปรแกรม Figma · Motion Graphic Artist: ออกแบบกลไกและสร้างสรรค์งานแอนิเมชันมัลติมีเดียเคลื่อนไหว (Motion Graphics Animation) เพื่อใช้ฉายบูรณาการระบบห้อง Mapping หน้างานนิทรรศการ",
    "research": [
      {
        "h": "3-Tier Conceptual IA Mapping",
        "t": "วางโครงสร้างระบบจัดหมวดหมู่ข้อมูลนิทรรศการและแพลตฟอร์มอย่างเป็นลำดับขั้น (Information Architecture Hierarchy) โดยชูเรื่อง \"เมืองโคราช\" เป็นแกนหลักแกนกลาง แล้วแตกย่อยข้อมูลเชื่อมโยงเข้าสู่มิติของ \"คน\" และ \"เศรษฐกิจ\" ตามลำดับเพื่อลดอุปสรรคการทำความเข้าใจของผู้ใช้งาน"
      },
      {
        "h": "Two-Phase Interactive Web Evaluation Loop",
        "t": "ดำเนินกระบวนการทดสอบและรวบรวมประเมินผลจากผู้ใช้งานจริง (User Evaluation) แยกย่อยออกเป็น 2 ระยะสำคัญเพื่อควบคุมคุณภาพประสบการณ์:\n- Phase 1: Pre-Exhibition Usability Assessment (ก่อนจัดนิทรรศการ): เปิดระบบทดสอบเวอร์ชันเบต้าเพื่อเช็กความเสถียรของลอจิกปุ่มกด หน้าต่างแผนที่ คลังแกลอรี AI และความลื่นไหลในการเล่นเกมแมทซ์เมือง เพื่อลดอุปสรรคในการเข้าถึงระบบ (Reducing Cognitive Friction)\n- Phase 2: Live-Exhibition Contextual Validation (ระหว่างจัดนิทรรศการ): จัดเก็บข้อมูล Feedback และประเมินพฤติกรรมการใช้งานจริงหน้างานนิทรรศการ ณ อาคารรัฐสีมาคุณากร เพื่อวิเคราะห์ปฏิสัมพันธ์ของยูสเซอร์ในสภาพแวดล้อมจริง (On-site Environment) นำ Insights มาสรุปผลสัมฤทธิ์อย่างเป็นรูปธรรม"
      },
      {
        "h": "Data-Driven Figma Interactive Web Solution",
        "t": "ออกแบบหน้าต่างและระบบนำทางเว็บไซต์ปฏิสัมพันธ์ (Interactive Application) ใน Figma ประกอบด้วย:\n- แผนที่ (Interactive Map Landing): แผนผังเมืองดิจิทัลแสดงโครงการพัฒนาปัจจุบัน สามารถคลิกสถานที่สำคัญเพื่อเรียกดูฐานข้อมูลชุดโครงการได้ทันที\n- แมตช์เมือง (AI Future Gallery): คลังภาพแกลอรีแสดงไอเดียทัศนียภาพเมืองโคราชในอนาคตที่คราฟต์ร่วมกับระบบ Generative AI\n- แกลเลอรี City Matcher Gamification: มินิเกมตอบคำถามทายใจจับคู่เมืองที่เหมาะสมกับไลฟ์สไตล์และนิสัยของผู้ใช้ต้นทาง",
        "imagesAfter": [
          "02.png"
        ],
        "imagesAfterRow": [
          "03.png",
          "04.png",
          "05.png",
          "06.png",
          "07.png"
        ]
      }
    ],
    "solution": [
      {
        "h": "Floor 3: Immersive Projection Mapping Chamber (ห้องนิทรรศการแสงสี ชั้น 3)",
        "t": "The Time-Travel Interactive Narrative: พัฒนาและควบคุมเทคนิค Motion Graphics ชั้นสูงฉายในห้องโปรเจกชัน ประกอบด้วย:",
        "items": [
          "นิทานเรื่องการหนีเที่ยวของมณี: สื่ออนิเมชันเล่าเรื่อง (Storytelling Medium) พาทะลุมิติตามกาลเวลาเพื่อถ่ายทอดประวัติศาสตร์การสร้างเมืองโคราชตั้งแต่อดีตสมัยท่านท้าวสุรนารี (ย่าโม) จนถึงยุคปัจจุบัน โดยผมทำหน้าที่บริหารสั่งการคุมเครื่องมือ Generative AI คราฟต์สร้างสรรค์งานภาพประกอบด้วยตนเองทั้งหมด",
          "The Participant Drawing Loop: วิดีโอวนลูปเมืองอนาคต ดึง Asset ภาพระบายสีของผู้ชมจากชั้น 1 ขึ้นมาขยับเคลื่อนไหวบนผนังชั้น 3",
          "The Physical Map Overlay: ผังเมืองจำลองสิ่งของขยับได้ พร้อมจัดวาง QR Code เพื่อลดอุปสรรคการใช้งาน (Reducing Friction) นำพาทราฟฟิกผู้ชมหน้างานนิทรรศการกระโดดเข้าใช้งานแอปพลิเคชัน Interactive Media Website (Figma Web) ได้สำเร็จอย่างลื่นไหล"
        ],
        "imagesAfter": [
          "08.png"
        ],
        "imagesAfterCaption": "ภาพบรรยากาศนิทรรศการ ณ อาคารรัฐสีมาคุณากร ชั้น 3 มหาวิทยาลัยเทคโนโลยีสุรนารี"
      },
      {
        "h": "Floor 1: Co-Creation Activity Yard (ลานกิจกรรมร่วมสร้างสรรค์ ชั้น 1)",
        "t": "",
        "items": [
          "Mural by Numbers & Postcard Giveaway: ออกแบบจุดสะดุดสายตา (User Attraction Touchpoint) ดึงดูดความสนใจให้ผู้คนเข้ามามีส่วนร่วมระบายสีแชร์ไอเดียบนเฟรมผ้าใบได้สำเร็จรวมถึง 8,000 ช่อง ควบคู่กับการแจก AR Postcard เพื่อเชื่อมประสบการณ์ข้ามมิติจำนวน 200 แผ่น",
          "Dan Kwian Clay Keychains: บูรณาการภูมิปัญญาท้องถิ่นเข้ากับงานศิลปะร่วมสมัยผ่านกิจกรรมเพ้นท์สีและทำพวงกุญแจลูกปัดดินจาก \"ดินด่านเกวียน\" เอกลักษณ์ของโคราช ซึ่งเป็นจุดกิจกรรมที่ได้รับดัชนีความสนใจจากผู้เข้าร่วมงานสูงสุด",
          "Photo x AI Live Voting Tool: ระบบบอร์ดโหวตเพื่อจัดเก็บข้อมูลทัศนียภาพเมืองในฝัน พบ Insights เชิงสถิติที่สำคัญจากกลุ่มตัวอย่าง:\n- ผู้เข้าชมต้องการ \"เมืองอากาศดีและน่าอยู่\" สูงถึง ร้อยละ 58.26 (67/115 โหวต) และ ร้อยละ 58.62 (68/116 โหวต)\n- ผู้เข้าชมต้องการโครงสร้างพื้นฐาน \"รถไฟฟ้าความเร็วสูง\" สูงถึง ร้อยละ 60.87 (70/115 โหวต)",
          "Qualitative Board Comments Analysis: รูปแบบการวิจัยวิเคราะห์ข้อความรวบรวมความคิดเห็นตลอด 5 วันจัดแสดง เพื่อจัดหมวดหมู่โครงสร้างความต้องการพัฒนาคุณภาพชีวิต (User Requirement Categories) พบว่าผู้ใช้งานให้ความสนใจด้านการคมนาคมสูงสุดถึง 38.4% (โดยในกลุ่มนี้พุ่งเป้าไปที่การทำรถไฟฟ้าความเร็วสูงถึง 47.5%) ตามมาด้วยด้านเศรษฐกิจ (19.2%), ความบันเทิง (12.3%), สังคม (8.2%), เทคโนโลยี (6.8%), การท่องเที่ยว (6.8%), สิ่งแวดล้อม (5.5%) และการศึกษา (2.7%) ตามลำดับ"
        ],
        "imagesAfter": [
          "09.png"
        ],
        "imagesAfterCaption": "ภาพบรรยากาศนิทรรศการ ณ อาคารรัฐสีมาคุณากร ชั้น 1 มหาวิทยาลัยเทคโนโลยีสุรนารี"
      },
      {
        "h": "High-Conversion SEO Content Engine",
        "t": "บริหารคุมแผนกทำคอนเทนต์ออนไลน์ร่วมกับฝ่ายการตลาด วางระบบโครงสร้าง Content Pillars และฝังระบบคีย์เวิร์ดเสิร์ชเอนจินเชิงรุก (Organic SEO Integration) จนเมื่อพิมพ์ค้นหาคำว่า \"korat future life\" บน Google จะเจอชุดคอนเทนต์และโครงการของทีมขึ้นแท่นบนหน้าแรกทันที (100% SEO Dominance Success)",
        "imagesAfter": [
          "10.png",
          "11.png"
        ],
        "imagesAfterCaption": "ภาพการจัดทำคลิปคอนเทนต์เกี่ยวกับโครงการ",
        "imagesAfterHeight": 250
      }
    ],
    "outcomes": [
      {
        "big": "A Grade",
        "label": "Academic Achievement",
        "t": "การันตีคุณภาพความเป๊ะของกระบวนการคิดแก้ปัญหาและการผสานสื่อครบวงจร (Omnichannel Experience) ผ่านเกณฑ์มาตรฐานสูงสุดด้วยผลการเรียนระดับเกรด A"
      },
      {
        "big": "2 Phase",
        "label": "Iterative UX Evaluation Loop",
        "t": "ผ่านลูปกระบวนการทดสอบประสิทธิภาพชิ้นงานอย่างเข้มงวดถึง 2 ครั้ง (ก่อนและระหว่างจัดงานนิทรรศการจริง) เพื่อการันตีว่าตัวระบบ Interactive Website สามารถตอบสนองผู้ใช้ได้อย่างสมบูรณ์แบบ"
      },
      {
        "big": "100+",
        "label": "Quantitative Feedback Curation",
        "t": "ชุดข้อมูลสถิติและคะแนนประเมินความพึงพอใจอย่างเป็นระบบจากกลุ่มตัวอย่างผู้ใช้งานจริงกว่า 100 เคส ที่ถูกรวบรวมนำมาวิเคราะห์และจัดทำชุดเล่มรายงานสรุปผลสัมฤทธิ์ส่งสถาบัน"
      }
    ],
    "challengeList": [
      {
        "h": "The Infrastructure vs Quality of Life Gap",
        "t": "ทิศทางการพัฒนาเมืองในปัจจุบันมักมุ่งเน้นไปที่สิ่งก่อสร้างทางกายภาพและการคมนาคม ทำให้ประชาชนส่วนใหญ่ขาดการตระหนักรู้ในมิติด้านสิ่งแวดล้อม ความเป็นอยู่ หรือพื้นที่สร้างสรรค์ของชุมชน ท้าทายกระบวนการของทีมงานขนาด 5 คนที่ต้องแปรผันข้อมูลผังเมืองที่เข้าใจยาก ให้กลายเป็น Journey สื่อผสมผสานที่สามารถเปิดพื้นที่ให้ผู้คนเข้ามามีส่วนร่วมออกแบบเมืองในฝันได้อย่างสมบูรณ์"
      }
    ],
    "roleList": [
      {
        "h": "Team Leader & Creative Director (หัวหน้าทีม)",
        "t": "ควบคุมทิศทาง Mood & Tone บริหารวิสัยทัศน์ผลิตภัณฑ์ภาพรวม สับรางกระจายคิวงานข้ามแผนก (Exhibition, Content, Web) และจัดทำรูปเล่มสรุปผลสัมฤทธิ์ฉบับสมบูรณ์ (Final Documentation Ledger)"
      },
      {
        "h": "Lead UX/UI Designer (Interactive Web)",
        "t": "วางโครงสร้าง Information Architecture ออกแบบระบบนำทางและอินเตอร์เฟสตัวเว็บไซต์ปฏิสัมพันธ์ทั้งหมดผ่านโปรแกรม Figma"
      },
      {
        "h": "Motion Graphic Artist",
        "t": "ออกแบบกลไกและสร้างสรรค์งานแอนิเมชันมัลติมีเดียเคลื่อนไหว (Motion Graphics Animation) เพื่อใช้ฉายบูรณาการระบบห้อง Mapping หน้างานนิทรรศการ"
      }
    ],
    "sortIndex": 3,
    "hero": {
      "gradient": [
        "#34A8FF",
        "#D1F9FF",
        "#F2A05F"
      ],
      "gradientType": "linear",
      "gradientAngle": "180deg",
      "ink": "dark",
      "images": [
        {
          "file": "01-hero.png",
          "bare": true
        }
      ],
      "imagePosition": "side",
      "sponsors": false
    },
    "researchTitle": "PRODUCTION PIPELINE & SOLUTIONS",
    "solutionLabelOverride": "Exhibition Activity Breakdown & Spatial UX",
    "detailLayout": {}
  },
  {
    "id": "zaowaste",
    "index": 5,
    "group": "uxui",
    "title": "ZAOWASTE",
    "subtitle": "Household Surplus Food Management Application",
    "tagline": "Rapid UX/UI Design Sprint: Implementing Design Thinking to Prototype an SDG 13-Driven Mobile Solution to Combat Climate Change via Food Waste Mitigation",
    "year": "2024",
    "role": "Co-UX/UI Designer & User Researcher",
    "award": "ผลงานระดับเกรด A — มหาวิทยาลัยเทคโนโลยีสุรนารี",
    "featured": false,
    "featuredCaption": "",
    "blurb": "Prototype Application การจัดการอาหารส่วนเกินในครัวเรือน เพื่อช่วยลดปริมาณขยะอาหารที่เพิ่มขึ้น",
    "thumb": "",
    "skills": [
      "Mobile App Prototype",
      "7-Day Design Sprint",
      "SDG 13: Climate Action"
    ],
    "meta": {
      "Duration": "7 Days High-Pressure Design Sprint",
      "Team Scope": "8-Member Collaborative Team (Generalist Shared Framework)",
      "Core Framework": "Design Thinking & United Nations SDG 13 Compliance",
      "Target Audience": "นักศึกษา บุคลากรภายในมหาวิทยาลัย และกลุ่มคนทำงานรุ่นใหม่"
    },
    "challenge": "The Invisible Food Waste Crisis: ปริมาณขยะอาหารส่วนเกินในที่พักอาศัยเพิ่มขึ้นอย่างต่อเนื่องเนื่องจากพฤติกรรมการอุปโภคบริโภคที่ขาดการวางแผน ท้าทายกระบวนการสปรินต์เร่งด่วนของทีมงานขนาด 8 คนที่ต้องแปรผันข้อมูลสถิติและ Insights ภาคสนาม ให้กลายมาเป็นฟังก์ชันแอปพลิเคชันที่ใช้งานง่ายภายในช่วงเวลาเพียง 7 วัน",
    "role_detail": "Co-UX/UI Designer & User Researcher: ร่วมมือกับสมาชิกในทีมรวม 8 คน ขับเคลื่อนกระบวนการคิดและออกแบบอย่างคู่ขนาน ซึ่งครอบคลุมพื้นที่รับผิดชอบตั้งแต่การลงพื้นที่เก็บข้อมูลภาคสนาม (Empathize), สังเคราะห์วิเคราะห์ Insights, ร่วมออกแบบโครงสร้างข้อมูล (Information Architecture) ไปจนถึงการสร้างสรรค์ Interactive Prototype บนโปรแกรม Figma",
    "research": [
      {
        "h": "Mixed-Method Data Sourcing",
        "t": "ดำเนินการศึกษาข้อมูลผ่าน 2 ขาหลักเพื่อความแม่นยำเชิงลึก ขาแรกคือการรวบรวมข้อมูลสถิติสถานการณ์ขยะอาหารจากแหล่งข้อมูลทางอินเทอร์เน็ตที่น่าเชื่อถือ (Secondary Research) ขาที่สองคือการลงพื้นที่ทำ Empathize สัมภาษณ์เชิงลึก (Primary User Interview) กับกลุ่มเป้าหมายนักศึกษาและบุคลากรจริงในสถาบัน"
      },
      {
        "h": "Insight Extraction & Synthesis",
        "t": "นำชุดข้อมูลดิบมาจากทุกภาคผลการจัดเก็บข้อมูลมาย่อยการจัดหมวดหมู่ข้อมูลและจัดหมวดหมู่ (Data Synthesis) เพื่อค้นหาจุดเจ็บปวดที่แท้จริง (Core Pain Points) ของผู้ใช้งานในเรื่องการจัดการวัตถุดิบที่เหลือจากการบริโภค และความยากในการควบคุมวันหมดอายุ"
      },
      {
        "h": "Translation to Features",
        "t": "เปลี่ยนข้อมูลความต้องการของผู้ใช้ (User Requirements) ให้กลายเป็น Information Architecture Blueprint เพื่อเป็นแนวทางตั้งต้นในการวางระบบนำทาง (Navigation Bar Layout) ของแอปพลิเคชัน"
      }
    ],
    "solution": [
      {
        "h": "Application (ZaoWaste)",
        "t": "แอปพลิเคชันต้นแบบบริหารจัดการอาหารส่วนเกินในครัวเรือน ออกแบบระบบนำทางและฟังก์ชันให้ใช้งานง่าย"
      },
      {
        "h": "Alert System",
        "t": "ระบบแจ้งเตือนวันหมดอายุของวัตถุดิบ ช่วยลดปัญหาอาหารเหลือทิ้งในครัวเรือน"
      },
      {
        "h": "Recipes & Family Location Sharing",
        "t": "ฟังก์ชันคลังวัตถุดิบและเมนูแนะนำจากของที่เหลือ พร้อมระบบแชร์ข้อมูลวัตถุดิบภายในครอบครัวเพื่อลดการซื้อซ้ำซ้อน"
      }
    ],
    "outcomes": [
      {
        "big": "A Grade",
        "label": "Academic Achievement",
        "t": "โครงงานแอปพลิเคชันต้นแบบผ่านเกณฑ์การประเมินมาตรฐานสูงสุดจากคณาจารย์ผู้ทรงคุณวุฒิ คว้าผลการเรียนระดับเกรด A มาครองได้อย่างยอดเยี่ยมเป็นเอกฉันท์"
      },
      {
        "big": "7 Days Sprint",
        "label": "Agile Framework Compliance",
        "t": "พิสูจน์ขีดความสามารถการบริหารจัดการและการสปรินต์งานร่วมกันเป็นทีมขนาด 8 คน (Cross-functional Teamwork) ภายใต้กรอบเวลาอันจำกัดเพียง 7 วันอย่างมีประสิทธิภาพ"
      }
    ],
    "challengeList": [
      {
        "h": "The Invisible Food Waste Crisis",
        "t": "ปริมาณขยะอาหารส่วนเกินในที่พักอาศัยเพิ่มขึ้นอย่างต่อเนื่องเนื่องจากพฤติกรรมการอุปโภคบริโภคที่ขาดการวางแผน ท้าทายกระบวนการสปรินต์เร่งด่วนของทีมงานขนาด 8 คนที่ต้องแปรผันข้อมูลสถิติและ Insights ภาคสนาม ให้กลายมาเป็นฟังก์ชันแอปพลิเคชันที่ใช้งานง่ายภายในช่วงเวลาเพียง 7 วัน"
      }
    ],
    "roleList": [
      {
        "h": "Co-UX/UI Designer & User Researcher",
        "t": "ร่วมมือกับสมาชิกในทีมรวม 8 คน ขับเคลื่อนกระบวนการคิดและออกแบบอย่างคู่ขนาน ซึ่งครอบคลุมพื้นที่รับผิดชอบตั้งแต่การลงพื้นที่เก็บข้อมูลภาคสนาม (Empathize), สังเคราะห์วิเคราะห์ Insights, ร่วมออกแบบโครงสร้างข้อมูล (Information Architecture) ไปจนถึงการสร้างสรรค์ Interactive Prototype บนโปรแกรม Figma"
      }
    ],
    "sortIndex": 4,
    "hero": {
      "gradient": [
        "#DDFFE1",
        "#96FFB2",
        "#4EFD74"
      ],
      "gradientType": "radial",
      "gradientCenter": "50% 100%",
      "ink": "dark",
      "images": [
        {
          "file": "01-hero.png",
          "bare": true
        }
      ],
      "imagePosition": "side",
      "sponsors": false
    },
    "solutionLabelOverride": "DESIGN SOLUTION & IMAGE GRID",
    "detailLayout": {
      "solutionImages": [
        {
          "file": "02.png",
          "caption": "ภาพบรรยากาศการลงพื้นที่เก็บข้อมูลและประชุมเพื่อแลกเปลี่ยนข้อมูล",
          "height": 300
        },
        {
          "file": "03.png",
          "caption": "ภาพผลสรุปจากการรวบรวมข้อมูล",
          "height": 360
        },
        {
          "file": "04.png",
          "caption": "Key Feature",
          "height": 360
        }
      ]
    }
  },
  {
    "id": "nong-inn",
    "index": 6,
    "group": "uxui",
    "title": "น้องอินทร์ ผ้าไหมโคราช",
    "subtitle": "Human-Centered Digital Media Production Project",
    "tagline": "Data-Driven Visual UX: Implementing Participatory Design to Extract User Requirements for a Cultural Mascot and 24-Piece Sticker Set",
    "year": "2024",
    "role": "UX Lead & Data Analyst / Visual Coordinator",
    "award": "ผลงานระดับเกรด A — มหาวิทยาลัยเทคโนโลยีสุรนารี",
    "featured": false,
    "featuredCaption": "",
    "blurb": "ออกแบบชุดสติกเกอร์ไลน์จากความต้องการและประเมินผลจากผู้ใช้ (Human-Centered Digital Media)",
    "thumb": "",
    "skills": [
      "Human-Centered Design",
      "User Research & Analysis",
      "Participatory Design (PD)"
    ],
    "meta": {
      "Duration": "6 Weeks Fast-track Design Sprint",
      "Team Size": "2 Cross-functional Members (1 Researcher/Analyst + 1 Illustrator)",
      "Core Methodologies": "Participatory Design (PD), Quantitative Survey via Google Forms",
      "Target Audience": "กลุ่มวัยรุ่น นักศึกษา"
    },
    "challenge": "Cultural Asset Modernization: ผ้าไหมโคราชและลวดลายหางกระรอกเป็นเอกลักษณ์ทางวัฒนธรรมที่มีคุณค่าสูงและทอขึ้นอย่างประณีต แต่ยังขาดการประยุกต์ใช้บนพื้นที่ดิจิทัลเพื่อเข้าถึงคนรุ่นใหม่ ท้าทายกระบวนการวิจัยเพื่อเปลี่ยนภูมิปัญญาท้องถิ่นที่ซับซ้อนให้กลายเป็นคาแรคเตอร์ที่น่ารักและใช้งานได้จริง ภายในกรอบเวลา 6 สัปดาห์",
    "role_detail": "UX Lead & Data Analyst: วางระบบเก็บรวบรวมข้อมูลเชิงพฤติกรรมผู้ใช้ผ่าน Google Forms รับผิดชอบการวิเคราะห์ความต้องการผู้ใช้ (User Requirements Analysis) สรุป Insights ทางสถิติ และจัดทำรูปเล่มรายงานผลสัมฤทธิ์ฉบับสมบูรณ์ · Visual Coordinator: ทำหน้าที่เป็นตัวกลางแปลความหมายข้อมูลสถิติ (Data Interpretation) ส่งต่อเป็นสเปคอารมณ์และองค์ประกอบภาพให้แก่เพื่อนร่วมทีมฝั่งดีไซเนอร์ผู้วาด เพื่อคุมมาตรฐานความประณีตของชิ้นงาน",
    "research": [
      {
        "h": "5-Dimensional Data Collection",
        "t": "ออกแบบสเปคชุดคำถามบน Google Forms เพื่อสำรวจและรวบรวมข้อมูลความต้องการใน 5 มิติหลัก ได้แก่ รูปแบบตัวละคร, ช่วงวัย, ลักษณะทางกายภาพ, ลายผ้าไหมโคราชเด่น และเป้าหมายการสื่อสารแชท"
      },
      {
        "h": "The User Insights Discovery",
        "t": "จากผลการวิจัยพบข้อค้นพบว่ากลุ่มผู้ใช้ต้องการตัวละครที่มีคาแรคเตอร์แนว \"วัยรุ่น น่ารัก มีชีวิตชีวา\" มีการสวมใส่ชุดผ้าไหมหางกระรอก และต้องการใช้สติกเกอร์เพื่อสื่อสารแทนอารมณ์คำพูดในบทสนทนาประจำวัน (Daily Conversations)"
      },
      {
        "h": "Visual Specification Translation",
        "t": "นำ Insights ถอดจัดหมวดหมู่และแปลความเป็นเอกสารกำหนดสเปคคุมมาตรฐาน สร้างเป็นตารางเมทริกซ์ชุดอารมณ์ (Expression Matrix) ทั้ง 24 รูปแบบ เพื่อคุมมาตรฐาน Design Specifications ให้เพื่อนดีไซเนอร์ผู้วาดสามารถวาดงานตามได้แม่นยำ"
      }
    ],
    "solution": [
      {
        "h": "Data-Driven Character Design",
        "t": "คาแรคเตอร์ \"น้องอินทร์\" 2D ในชุดผ้าไหมหางกระรอก สกัดองค์ประกอบตามความต้องการผู้ใช้จริงจากงานวิจัย"
      },
      {
        "h": "24-Piece High-Fidelity Sticker Set",
        "t": "แผงรวมชิ้นงานสติกเกอร์ไลน์ระดับ High-Fidelity ครบทั้ง 24 ลาย จัดเรียงโครงสร้างข้อมูลตอบสนองชุดอารมณ์และการพูดคุยในชีวิตประจำวัน"
      }
    ],
    "outcomes": [
      {
        "big": "A Grade",
        "label": "Academic Achievement",
        "t": "การันตีคุณภาพกระบวนการคิดแก้ปัญหาเชิงลอจิกและการวิเคราะห์ข้อมูล (UX Research Protocol) ผ่านเกณฑ์มาตรฐานสูงสุดด้วยผลการเรียนระดับเกรด A"
      },
      {
        "big": "3.80/5.00",
        "label": "Cultural Uniqueness Validation Score",
        "t": "คะแนนเฉลี่ยความพึงพอใจสูงสุด ยืนยันจากผู้ใช้งานว่าชิ้นงานสามารถสะท้อนอัตลักษณ์และความเป็น \"ของขวัญ\" ทางวัฒนธรรมของลวดลายผ้าไหมโคราชได้อย่างเด่นชัด"
      },
      {
        "big": "24 Expressions",
        "label": "High-Fidelity Sticker Deliverables",
        "t": "ส่งมอบคอลเลกชันสติกเกอร์ไลน์จำนวน 24 ภาพที่ครอบคลุมทุกไดนามิกชุดอารมณ์และการสนทนาในโลกโซเชียลครอบคลุมทุกพฤติกรรม"
      }
    ],
    "challengeList": [
      {
        "h": "Cultural Asset Modernization",
        "t": "ผ้าไหมโคราชและลวดลายหางกระรอกเป็นเอกลักษณ์ทางวัฒนธรรมที่มีคุณค่าสูงและทอขึ้นอย่างประณีต แต่ยังขาดการประยุกต์ใช้บนพื้นที่ดิจิทัลเพื่อเข้าถึงคนรุ่นใหม่ ท้าทายกระบวนการวิจัยเพื่อเปลี่ยนภูมิปัญญาท้องถิ่นที่ซับซ้อนให้กลายเป็นคาแรคเตอร์ที่น่ารักและใช้งานได้จริง ภายในกรอบเวลา 6 สัปดาห์"
      }
    ],
    "roleList": [
      {
        "h": "UX Lead & Data Analyst",
        "t": "วางระบบเก็บรวบรวมข้อมูลเชิงพฤติกรรมผู้ใช้ผ่าน Google Forms รับผิดชอบการวิเคราะห์ความต้องการผู้ใช้ (User Requirements Analysis) สรุป Insights ทางสถิติ และจัดทำรูปเล่มรายงานผลสัมฤทธิ์ฉบับสมบูรณ์"
      },
      {
        "h": "Visual Coordinator",
        "t": "ทำหน้าที่เป็นตัวกลางแปลความหมายข้อมูลสถิติ (Data Interpretation) ส่งต่อเป็นสเปคอารมณ์และองค์ประกอบภาพให้แก่เพื่อนร่วมทีมฝั่งดีไซเนอร์ผู้วาด เพื่อคุมมาตรฐานความประณีตของชิ้นงาน"
      }
    ],
    "sortIndex": 5,
    "hero": {
      "gradient": [
        "#FCF8FF",
        "#DCA2EE",
        "#74069B"
      ],
      "gradientType": "radial",
      "gradientCenter": "50% 100%",
      "ink": "dark",
      "images": [
        {
          "file": "01-hero.png",
          "bare": true
        }
      ],
      "imagePosition": "side",
      "sponsors": false
    },
    "solutionLabelOverride": "DESIGN SOLUTION: Multi-Dimensional Execution",
    "detailLayout": {
      "solutionImages": [
        {
          "file": "02.png",
          "caption": "กราฟสรุปผลสถิติความต้องการผู้ใช้ 5 มิติหลัก จากระบบ Google Forms ที่นำมาใช้ตั้งต้นข้อกำหนดงานดีไซน์วิชวล",
          "height": 340
        },
        {
          "file": "03.png",
          "caption": "ภาพจำลองคาแรคเตอร์ดีไซน์ 2D ต้นแบบของน้องอินทร์ในชุดผ้าไหมหางกระรอก ที่ผ่านการสกัดองค์ประกอบตามความต้องการผู้ใช้",
          "height": 340
        },
        {
          "file": "04.png",
          "caption": "แผงรวมชิ้นงานสติกเกอร์ไลน์ระดับ High-Fidelity ทั้ง 24 ลาย",
          "height": 340
        }
      ],
      "outcome": {
        "images": [
          "05.png"
        ],
        "position": "before",
        "caption": "ภาพสัมฤทธิบัตรการผลิตสื่อดิจิทัลที่มีผู้ใช้เป็นศูนย์กลาง ระดับเหรียญทอง",
        "imgHeight": 440
      }
    }
  },
  {
    "id": "dc-hackathon",
    "index": 7,
    "group": "media",
    "title": "Digital Communication Hackathon",
    "subtitle": "ขั่วหมี่โคราชกรอบ",
    "tagline": "Hackathon Leadership: Spearheading a 5-Member Team to Architect a Comprehensive TikTok Marketing Strategy & Packaging Redesign for an OTOP Brand",
    "year": "2024",
    "role": "Team Leader & Growth Strategist / Key Pitcher",
    "award": "Creative Challenger Award (รางวัลนวัตกรรมสื่อสารสร้างสรรค์)",
    "featured": false,
    "featuredCaption": "",
    "blurb": "รางวัล Creative Challenger หัวหน้าทีม พัฒนาการตลาดออนไลน์แบรนด์สินค้า OTOP",
    "thumb": "",
    "skills": [
      "Agile Growth Marketing",
      "Brand Identity Mockup",
      "3P Production Framework"
    ],
    "meta": {
      "Core Honors": "Creative Challenger Award (รางวัลนวัตกรรมสื่อสารสร้างสรรค์)",
      "Duration": "3 Days 2 Nights (72-Hour High-Pressure Hackathon Sprint)",
      "Team Structure": "5-Member Cross-functional Unit (1 Team Lead | 3 Content Creators | 1 Marketer)",
      "Core Target": "แบรนด์สินค้าท้องถิ่น \"ขั้วหมูโคราชกรอบ (OTOP)\""
    },
    "challenge": "Stagnant Offline-Dependent Sales: แบรนด์ขั้วหมูโคราชกรอบมีฐานลูกค้าเดิมจากการออกบูธงานอีเวนต์ทางกายภาพเท่านั้น บรรจุภัณฑ์เดิมยังไม่สามารถสื่อสารคุณค่าของแบรนด์ (Value Proposition) ได้ดีพอ และขาดไร้แผนการตลาดออนไลน์ที่แข็งแกร่งในการเข้าถึงกลุ่มผู้บริโภคยุคใหม่ · 72-Hour Comprehensive Funnel Execution: ข้อจำกัดด้านเวลาที่บีบคั้นในกรอบ 3 วัน 2 คืน ท้าทายกระบวนการสกัดไอเดียเพื่อแปลงวิชวลอัตลักษณ์เดิม สู่โครงร่างแผนการตลาดดิจิทัล (Digital Marketing Funnel Blueprint) ที่ต้องมีความสมบูรณ์ สมจริง และมีหลักการรองรับอย่างเป็นรูปธรรม",
    "role_detail": "Team Leader & Growth Strategist: ควบคุมทิศทางและวิสัยทัศน์ของแผนงานทั้งหมด บริหารจัดการสับรางเวลาและกระจายหน้าที่ให้แก่ฝ่ายผลิตสื่อ 3 คน และฝ่ายการตลาด 1 คน · Primary Researcher & Key Pitcher: ติดต่อและสัมภาษณ์เก็บข้อมูลชุด Insights จากเจ้าของแบรนด์ตัวจริงเชิงรุก เพื่อนำเสนอแผนกลยุทธ์หลัก (Main Pitcher) บนเวทีต่อหน้าคณะกรรมการผู้ทรงคุณวุฒิ",
    "research": [],
    "solution": [
      {
        "h": "3P Production Framework Deployment",
        "t": "ประยุกต์ใช้กรอบการทำงานโปรดักชันสากลมาแฮกกรอบเวลาจัดแบ่งระบบการทำงานออกเป็น 3 ระยะ: Pre-production (สัมภาษณ์แบรนด์เจาะ Pain Point และทำ User Persona), Production (ระดมสมองออกแบบภาพจำลองบรรจุภัณฑ์ใหม่ + ขึ้นโครงร่าง TikTok Content Strategy), Post-production (ร้อยเรียงสไลด์พิทช์ ซักซ้อมเวลา สรุปแผนงบประมาณ Actionable Execution Roadmap)"
      },
      {
        "h": "High-Communicative Packaging Mockup",
        "t": "วางลอจิกปรับปรุงบรรจุภัณฑ์ใหม่เพื่อแก้ปัญหาการสื่อสารที่อ่อนแอ โดยเน้นการจัดวางองค์ประกอบให้โดดเด่นสะดุดตา ดึงความน่าสนใจของอาหารท้องถิ่นมาปรับมู้ดแอนด์โทนให้ทันสมัย"
      },
      {
        "h": "End-to-End Digital Marketing Funnel",
        "t": "พัฒนากลยุทธ์สร้างสรรค์เนื้อหาวิดีโอสั้นบนช่องทาง TikTok เพื่อเปลี่ยนจากแบรนด์ที่พึ่งพาเฉพาะบูธ ขยับสู่ระบบ Social Commerce เต็มรูปแบบ วางแผนโครงสร้างเนื้อหาตั้งแต่การสร้างการรับรู้ (Awareness) ไปจนถึงการปิดยอดขาย (Conversion)"
      },
      {
        "h": "Strategic Roadmap Differentiation",
        "t": "ในวันประกวด แผนงานของทีมถูกคราฟต์ให้อุดรอยรั่วและสร้างความต่างจากคู่แข่งอย่างชัดเจน ด้วยการนำเสนอโครงสร้างแผนการตลาดที่ครอบคลุมทุกมิติ (End-to-End Operational Clarity) ทำให้กรรมการให้คะแนนอย่างเป็นเอกฉันท์"
      }
    ],
    "outcomes": [
      {
        "big": "Creative Challenger",
        "label": "Award Winner",
        "t": "ประสบความสำเร็จอย่างสูงส่งบนเวทีแข่งขัน คว้ารางวัลสายสร้างสรรค์นวัตกรรมมาครอง ยืนยันความโดดเด่นด้านโครงสร้างแผนการตลาดและบรรจุภัณฑ์ที่เหนือกว่ามาตรฐานทั่วไป"
      },
      {
        "big": "Unanimous",
        "label": "Comprehensive Pitch Validation",
        "t": "ได้รับเอกฉันท์จากคณะกรรมการว่าเป็นทีมที่ส่งมอบการนำเสนอที่สมบูรณ์และตอบโจทย์เชิงธุรกิจได้จริง (High Actionability) สามารถนำแผนไปประยุกต์ใช้งานในอุตสาหกรรม OTOP ได้อย่างยั่งยืน"
      }
    ],
    "challengeList": [
      {
        "h": "Stagnant Offline-Dependent Sales",
        "t": "แบรนด์ขั้วหมูโคราชกรอบมีฐานลูกค้าเดิมจากการออกบูธงานอีเวนต์ทางกายภาพเท่านั้น บรรจุภัณฑ์เดิมยังไม่สามารถสื่อสารคุณค่าของแบรนด์ (Value Proposition) ได้ดีพอ และขาดไร้แผนการตลาดออนไลน์ที่แข็งแกร่งในการเข้าถึงกลุ่มผู้บริโภคยุคใหม่"
      },
      {
        "h": "72-Hour Comprehensive Funnel Execution",
        "t": "ข้อจำกัดด้านเวลาที่บีบคั้นในกรอบ 3 วัน 2 คืน ท้าทายกระบวนการสกัดไอเดียเพื่อแปลงวิชวลอัตลักษณ์เดิม สู่โครงร่างแผนการตลาดดิจิทัล (Digital Marketing Funnel Blueprint) ที่ต้องมีความสมบูรณ์ สมจริง และมีหลักการรองรับอย่างเป็นรูปธรรม"
      }
    ],
    "roleList": [
      {
        "h": "Team Leader & Growth Strategist",
        "t": "ควบคุมทิศทางและวิสัยทัศน์ของแผนงานทั้งหมด บริหารจัดการสับรางเวลาและกระจายหน้าที่ให้แก่ฝ่ายผลิตสื่อ 3 คน และฝ่ายการตลาด 1 คน"
      },
      {
        "h": "Primary Researcher & Key Pitcher",
        "t": "ติดต่อและสัมภาษณ์เก็บข้อมูลชุด Insights จากเจ้าของแบรนด์ตัวจริงเชิงรุก เพื่อนำเสนอแผนกลยุทธ์หลัก (Main Pitcher) บนเวทีต่อหน้าคณะกรรมการผู้ทรงคุณวุฒิ"
      }
    ],
    "sortIndex": 6,
    "hero": {
      "gradient": [
        "#FFEFB5",
        "#FF9A4E",
        "#FD4E65"
      ],
      "gradientType": "radial",
      "gradientCenter": "50% 100%",
      "ink": "dark",
      "images": [
        {
          "file": "01-hero.png",
          "bare": true
        }
      ],
      "imagePosition": "side",
      "sponsors": false
    },
    "detailLayout": {
      "solutionImages": [
        {
          "files": [
            "02.png"
          ],
          "caption": "ภาพ Pitching และการรับรางวัล Creative Challenger",
          "height": 360
        },
        {
          "files": [
            "03.png",
            "04.png"
          ],
          "caption": "ภาพการนำเสนอไอเดียคอนเทนต์",
          "height": 250
        },
        {
          "files": [
            "05.png",
            "06.png",
            "07.png",
            "08.png"
          ],
          "caption": "ภาพไอเดียการพัฒนาบรรจุภัณฑ์",
          "height": 250
        }
      ]
    }
  },
  {
    "id": "stardust-game",
    "index": 8,
    "group": "media",
    "title": "Stardust Visual Novel Game",
    "subtitle": "Visual Novel Game — 1st Place Winner",
    "tagline": "Team Leadership & Technical Direction: Winning 1st Place & Popular Vote by Managing the Full Development Cycle of a Visual Novel Game",
    "year": "2024",
    "role": "Team Lead & Programmer/Script Integrator",
    "award": "รางวัลชนะเลิศ ระดับอุดมศึกษา & รางวัล Popular Vote — โครงการ OFOSGAME",
    "featured": false,
    "featuredCaption": "",
    "blurb": "รางวัลชนะเลิศระดับอุดมศึกษา และรางวัล Popular Vote หัวหน้าทีม วางแผนพัฒนาโปรเจกต์และตรวจสอบ Code",
    "thumb": "",
    "skills": [
      "Team Leadership",
      "Visual Novel Development",
      "Script & Code Integration"
    ],
    "meta": {
      "Team Size": "หัวหน้าทีม (Team Lead) บริหารทีมพัฒนาเกม",
      "Role Focus": "วางแผนพัฒนาโปรเจกต์, เขียน/ตรวจสอบ Script Code, ทดสอบระบบ",
      "Award": "รางวัลชนะเลิศ & Popular Vote (โครงการ OFOSGAME)"
    },
    "challenge": "ความท้าทายในการนำแนวคิดและเนื้อเรื่องของโปรเจกต์ STARDUST (ระบบดูแลสุขภาพจิต) มาต่อยอดพัฒนาเป็นเกมแนว Visual Novel เต็มรูปแบบ ภายใต้การแข่งขันโครงการ OFOSGAME โดยต้องบริหารทีม วางแผนกระบวนการพัฒนา ตรวจสอบความถูกต้องของโค้ด (Script Code) และควบคุมคุณภาพให้เกมสามารถ Compile และเล่นได้จริงโดยไม่มีข้อผิดพลาด (Bug-Free)",
    "role_detail": "Team Leader: บริหารจัดการทีม วางแผนขั้นตอนการพัฒนาโปรเจกต์ (Project Planning) และควบคุมทิศทางภาพรวมของเกม · Script & Code Integration: รับหน้าที่นำเนื้อเรื่องมาแปลงเป็นโค้ด เขียนและตรวจสอบ Script Code รวมถึงทดสอบการแสดงผลและแก้ไขจุดบกพร่องของระบบเพื่อให้เกมสมบูรณ์",
    "research": [],
    "solution": [
      {
        "h": "3P Production Framework Deployment",
        "t": "วางรากฐานพิมพ์เขียวควบคุมโครงการ (Project Roadmap Blueprint) ผ่าน 3 ระยะหลักอย่างเป็นระบบ:",
        "items": [
          "Pre-production: ดีไซน์ Flowchart แผนผังต้นไม้การตัดสินใจ (User Decision Tree), สัดส่วนทางเลือกบทสรุป และแบ่งหน้าที่การทำงาน",
          "Production: รันคิวเขียนแกนข้อมูลบทสนทนาใน Google Sheets และแปลงวิชวล Asset ภาพประกอบเข้าสู่ Buzzdee Platform",
          "Post-production: ตรวจสอบความถูกต้องของโค้ด แก้ไขบัคที่เกิดขึ้น"
        ]
      },
      {
        "h": "Spreadsheet-to-Code Pipeline & Debugging",
        "t": "พัฒนาสถาปัตยกรรมจัดระเบียบตารางคำสั่งบน Google Sheets ให้มี Name Convention ที่ชัดเจน และทำหน้าที่เป็น Code Reviewer ตรวจจับระงับบัคการเชื่อมต่อเฟรมข้อความจำลองอย่างเข้มงวด ช่วยเพิ่มประสิทธิภาพลดอาการเกมค้าง (Crash Reduction) ได้อย่างสมบูรณ์"
      },
      {
        "h": "Triple-tier Choice Node Architecture",
        "t": "วางระบบโครงสร้างจัดหมวดหมู่ข้อมูลคลังช้อยส์ตัวเลือกแชท (Choice Nodes) เชื่อมต่อลอจิกความพึงพอใจและคะแนนของตัวละคร เพื่อส่งสัญญาณให้กล้องและฉากปรับเปลี่ยนฉากจบแนว Good, Normal, Bad ตามพฤติกรรมการตัดสินใจของผู้ใช้งานได้อย่างถูกต้องแม่นยำร้อยเปอร์เซ็นต์"
      }
    ],
    "outcomes": [
      {
        "big": "1st Place",
        "label": "Winner — ระดับอุดมศึกษา",
        "t": "คว้ารางวัลชนะเลิศระดับอุดมศึกษา จากการประกวดออกแบบเกมแนว Visual Novel โครงการ OFOSGAME"
      },
      {
        "big": "Popular Vote",
        "label": "Audience Choice Award",
        "t": "ได้รับรางวัล Popular Vote จากคะแนนความนิยมสูงสุด ยืนยันเสน่ห์ของเนื้อเรื่องและงานออกแบบที่เข้าถึงผู้เล่น"
      },
      {
        "big": "Bug-Free",
        "label": "Stable Compilation",
        "t": "ควบคุมคุณภาพการเขียนและตรวจสอบ Script Code จนเกมสามารถ Compile และแสดงผลได้สมบูรณ์โดยไม่มีข้อผิดพลาด"
      }
    ],
    "challengeList": [
      {
        "h": "",
        "t": "ความท้าทายในการนำแนวคิดและเนื้อเรื่องของโปรเจกต์ STARDUST (ระบบดูแลสุขภาพจิต) มาต่อยอดพัฒนาเป็นเกมแนว Visual Novel เต็มรูปแบบ ภายใต้การแข่งขันโครงการ OFOSGAME โดยต้องบริหารทีม วางแผนกระบวนการพัฒนา ตรวจสอบความถูกต้องของโค้ด (Script Code) และควบคุมคุณภาพให้เกมสามารถ Compile และเล่นได้จริงโดยไม่มีข้อผิดพลาด (Bug-Free)"
      }
    ],
    "roleList": [
      {
        "h": "Team Leader",
        "t": "บริหารจัดการทีม วางแผนขั้นตอนการพัฒนาโปรเจกต์ (Project Planning) และควบคุมทิศทางภาพรวมของเกม"
      },
      {
        "h": "Script & Code Integration",
        "t": "รับหน้าที่นำเนื้อเรื่องมาแปลงเป็นโค้ด เขียนและตรวจสอบ Script Code รวมถึงทดสอบการแสดงผลและแก้ไขจุดบกพร่องของระบบเพื่อให้เกมสมบูรณ์"
      }
    ],
    "sortIndex": 7,
    "hero": {
      "gradient": [
        "#9425E9",
        "#1A1472",
        "#0B051A"
      ],
      "gradientType": "radial",
      "gradientCenter": "50% 100%",
      "ink": "light",
      "images": [
        {
          "file": "01-hero.png",
          "bare": true
        }
      ],
      "imagePosition": "side",
      "sponsors": false
    },
    "solutionLabelOverride": "DEVELOPMENT PIPELINE & SOLUTIONS",
    "detailLayout": {
      "solutionImages": [
        {
          "files": [
            "02.png",
            "03.png"
          ],
          "caption": "ภาพการรับรางวัลชนะเลิศ และ Popular Vote",
          "height": 340
        },
        {
          "files": [
            "04.png"
          ],
          "caption": "ภาพตัวอย่างการเขียนเนื้อเรื่อง เพื่อเตรียมนำไปแปลงเป็นโค้ด",
          "height": 360
        },
        {
          "files": [
            "05.png"
          ],
          "caption": "ภาพตัวอย่างการแสดงผลและหน้าต่างโปรแกรมเขียน Script code",
          "height": 360
        }
      ],
      "outcome": {
        "images": [
          "06.png"
        ],
        "position": "before",
        "caption": "ภาพเกียรติบัตรรางวัลชนะเลิศ การประกวดออกแบบเกมแนว Visual Novel ระดับอุดมศึกษา",
        "imgHeight": 440
      }
    }
  },
  {
    "id": "punrak",
    "index": 9,
    "group": "media",
    "title": "โครงการปันรักน้องจร",
    "subtitle": "Public Welfare Initiative",
    "tagline": "Operations Management: Leading Documentation, Event Logistics, and Vendor Operations for a 40+ Member Public Welfare Initiative",
    "year": "2025",
    "role": "Head of Documentation / Event Operations & Logistics Lead",
    "award": "ผลงานระดับเกรด A — มหาวิทยาลัยเทคโนโลยีสุรนารี",
    "featured": false,
    "featuredCaption": "",
    "blurb": "โมเดลแก้ปัญหาสุนัขและแมวจรจัดใน มทส. จัดกิจกรรมระดมทุนและสร้างเครือข่ายเพื่อการอยู่ร่วมกันอย่างปลอดภัย",
    "thumb": "",
    "skills": [
      "Social Impact Design",
      "Project Operations",
      "Logistics & Vendor Management",
      "Data Analysis"
    ],
    "meta": {
      "Duration": "3 Months (Full Term Project)",
      "Team Scope": "5 Core Executive Committee Members & 40+ Campaign Volunteers",
      "Core Stakeholders": "สำนักวิชาศาสตร์และศิลป์ดิจิทัล มทส., กลุ่มอาสาสมัคร FurEver Friends, กลุ่มพ่อค้าแม่ค้า และพันธมิตรผู้สนับสนุน (Sponsors)",
      "Financial Scope": "Total Sponsoring Budget: 40,000 THB | Actual Procurement Expense: ~37,000+ THB",
      "Management Suites": "Google Sheets Ecosystem (Central Command Tracker)"
    },
    "challenge": "Unmanaged Stray Animal Crisis: วิกฤตปัญหาสัตว์จรจัดในพื้นที่รั้วสถาบันขาดการจัดหมวดหมู่ข้อมูลและข้อมูลทะเบียนประวัติอย่างเป็นระบบ เสี่ยงต่อความปลอดภัยและสุขอนามัยชุมชน ท้าทายกระบวนการจัดกิจกรรมเทศกาลระดมทุนสร้างเครือข่ายดูแลเพื่อให้คนและสัตว์อยู่ร่วมกันได้อย่างยั่งยืน · Complex Crowd & Vendor Logistics: ความท้าทายในการบริหารจัดการระบบหน้างานเทศกาลที่มีคณะทำงานและจิตอาสาข้ามสายงานรวมกว่า 40 คน พร้อมทั้งต้องควบคุมพื้นที่ร้านค้าของพ่อค้าแม่ค้าหน้างาน จัดสรรแหล่งจ่ายไฟฟ้าควบคุม และระบบลงทะเบียนผู้เข้าร่วมเทศกาลจำนวนมากให้เกิดความเป็นระเบียบและปลอดภัยสูงสุด ภายใต้งบประมาณจำกัด",
    "role_detail": "Head of Documentation & Information Curation (ฝ่ายเอกสาร): รับผิดชอบการจัดทำเอกสารและรูปเล่มรายงานโครงการฉบับสมบูรณ์ (Final Project Deliverable PDF) พร้อมทั้งออกแบบระบบรวบรวมข้อมูลเพื่อวิเคราะห์สรุปผลตอบรับ (Feedback Analysis) หลังจบโครงการอย่างเป็นระบบ · Event Operations & Logistics Lead (คณะผู้บริหารหน้างานเทศกาล): ควบคุมระบบลอจิสติกส์ในวันจัดกิจกรรมเทศกาลระดมทุน รับผิดชอบระบบลงทะเบียนผู้เข้าร่วมงาน และบริหารจัดการพื้นที่ตลาดนัด (Vendor Layout Planning) จัดสรรทำเลร้านค้าและจัดเตรียมระบบแหล่งจ่ายไฟพัสดุหน้างาน",
    "research": [],
    "solution": [
      {
        "h": "User-Centric Narrative Adaptation",
        "t": "แปลงข้อมูลดิบที่เป็นทางการของหน่วยงาน ย่อยเนื้อหา (Information Chunking) และจัดทำระบบฐานข้อมูลภายในเพื่อนำมาเรียบเรียงใหม่ผ่านกลยุทธ์สื่อสร้างสรรค์ เพื่อรักษาอัตราความน่าติดตาม (Engagement Rate) และสร้างแรงกระเพื่อมเชิงบวกให้แก่กลุ่มเป้าหมายนักศึกษา"
      },
      {
        "h": "Rigorous Vendor & Infrastructure Layout",
        "t": "ออกแบบผังลอจิสติกส์พื้นที่ตลาดนัดหน้างาน (Infrastructure Mapping) คำนวณขีดความสามารถการจัดสรรพื้นที่บูธให้พ่อค้าแม่ค้า และควบคุมการเตรียมระบบแหล่งจ่ายไฟพัสดุหน้างานอย่างมีประสิทธิภาพ เพื่อป้องกันปัญหาระบบไฟฟ้าขัดข้อง"
      },
      {
        "h": "Frictionless Registrations & Attendance",
        "t": "วางระบบโครงสร้างจุดลงทะเบียนผู้เข้าร่วมงานเทศกาลหน้าเซต เพื่อบริหารจัดการปริมาณผู้เข้าร่วมงาน จัดแถว และลดอุปสรรคในการเข้าถึงกิจกรรม (Reducing Cognitive Friction) ช่วยให้การรันคิววันงานเทศกาลเป็นไปได้อย่างลื่นไหล"
      },
      {
        "h": "Quantitative & Qualitative Post-Evaluation",
        "t": "ดำเนินกระบวนการประเมินและรวบรวมข้อมูล Feedback ของผู้ร่วมงานหลังจบโครงการ เพื่อนำมาสรุปสถิติตัวเลขและตัวชี้วัดความพึงพอใจอย่างเป็นระบบ เพื่อใช้จัดทำตัวรูปเล่มสรุปผลสัมฤทธิ์ของโครงงานส่งสถาบัน"
      }
    ],
    "outcomes": [
      {
        "big": "A Grade",
        "label": "Academic Achievement",
        "t": "ตัวโครงการและเล่มรายงานสรุปผลสัมฤทธิ์ผ่านเกณฑ์การประเมินระดับสูงสุดจากสถาบันการศึกษา คว้าเกรด A มาครองได้อย่างยอดเยี่ยม ยืนยันมาตรฐานความเป็นมืออาชีพของทีม"
      },
      {
        "big": "Financial & Vendor",
        "label": "Efficiency",
        "t": "บริหารจัดการพื้นที่ตลาดนัดและระบบแหล่งจ่ายไฟพัสดุหน้างานได้อย่างสมบูรณ์ ปิดยอดค่าใช้จ่ายจริงภายในงบประมาณสนับสนุนของกลุ่มสปอนเซอร์ได้อย่างโปร่งใสตรวจสอบได้ และสร้างเครือข่ายความปลอดภัยบรรลุวัตถุประสงค์โครงการอย่างราบรื่น"
      }
    ],
    "challengeList": [
      {
        "h": "Unmanaged Stray Animal Crisis",
        "t": "วิกฤตปัญหาสัตว์จรจัดในพื้นที่รั้วสถาบันขาดการจัดหมวดหมู่ข้อมูลและข้อมูลทะเบียนประวัติอย่างเป็นระบบ เสี่ยงต่อความปลอดภัยและสุขอนามัยชุมชน ท้าทายกระบวนการจัดกิจกรรมเทศกาลระดมทุนสร้างเครือข่ายดูแลเพื่อให้คนและสัตว์อยู่ร่วมกันได้อย่างยั่งยืน"
      },
      {
        "h": "Complex Crowd & Vendor Logistics",
        "t": "ความท้าทายในการบริหารจัดการระบบหน้างานเทศกาลที่มีคณะทำงานและจิตอาสาข้ามสายงานรวมกว่า 40 คน พร้อมทั้งต้องควบคุมพื้นที่ร้านค้าของพ่อค้าแม่ค้าหน้างาน จัดสรรแหล่งจ่ายไฟฟ้าควบคุม และระบบลงทะเบียนผู้เข้าร่วมเทศกาลจำนวนมากให้เกิดความเป็นระเบียบและปลอดภัยสูงสุด ภายใต้งบประมาณจำกัด"
      }
    ],
    "roleList": [
      {
        "h": "Head of Documentation & Information Curation (ฝ่ายเอกสาร)",
        "t": "รับผิดชอบการจัดทำเอกสารและรูปเล่มรายงานโครงการฉบับสมบูรณ์ (Final Project Deliverable PDF) พร้อมทั้งออกแบบระบบรวบรวมข้อมูลเพื่อวิเคราะห์สรุปผลตอบรับ (Feedback Analysis) หลังจบโครงการอย่างเป็นระบบ"
      },
      {
        "h": "Event Operations & Logistics Lead (คณะผู้บริหารหน้างานเทศกาล)",
        "t": "ควบคุมระบบลอจิสติกส์ในวันจัดกิจกรรมเทศกาลระดมทุน รับผิดชอบระบบลงทะเบียนผู้เข้าร่วมงาน และบริหารจัดการพื้นที่ตลาดนัด (Vendor Layout Planning) จัดสรรทำเลร้านค้าและจัดเตรียมระบบแหล่งจ่ายไฟพัสดุหน้างาน"
      }
    ],
    "sortIndex": 8,
    "hero": {
      "gradient": [
        "#FFA9FC",
        "#FFCDA9",
        "#FFFFFF"
      ],
      "ink": "dark",
      "images": [
        {
          "file": "01-hero.png",
          "ratio": "4/3",
          "fit": "cover"
        },
        {
          "file": "02-hero.png",
          "ratio": "4/3",
          "fit": "cover"
        }
      ],
      "links": [
        {
          "label": "ปันรักน้องจร",
          "url": "https://www.facebook.com/profile.php?id=61573581968450",
          "type": "facebook"
        },
        {
          "label": "Link to Full PDF",
          "url": "https://drive.google.com/file/d/1nYnVuHS_quP3q6_EJGv_WLEP9GZ_0Dfa/view?usp=sharing",
          "type": "pdf"
        }
      ],
      "sponsors": true,
      "gradientAngle": "180deg"
    },
    "detailLayout": {
      "production": {
        "images": [
          "03.png",
          "04.png",
          "05.png",
          "06.png",
          "07.png",
          "08.png",
          "09.png",
          "10.png",
          "11.png"
        ],
        "perRow": 3,
        "position": "before",
        "caption": "ภาพบรรยากาศเทศกาลปันรักน้องจร"
      },
      "outcome": {
        "images": [
          "12.png"
        ],
        "perRow": 1,
        "position": "before",
        "caption": "ภาพสัมฤทธิบัตรการจัดการสื่อเพื่อพันธกิจทางสังคม ระดับเหรียญทอง"
      }
    }
  },
  {
    "id": "35th-stage-play",
    "index": 10,
    "group": "media",
    "title": "Fruitopia The Musical",
    "subtitle": "35th SUT Anniversary Stage Play",
    "tagline": "Executive Committee & Creative Operations: Serving on the 130,000 THB Budget Review Committee and Directing Cross-Club Media Operations",
    "year": "2024",
    "role": "Executive Committee & Head of Photography",
    "award": "ชมรมศิลปะการแสดง มหาวิทยาลัยเทคโนโลยีสุรนารี",
    "featured": false,
    "featuredCaption": "",
    "blurb": "ละครเวที 35 ปี มทส. ชมรมศิลปะการแสดง มหาวิทยาลัยเทคโนโลยีสุรนารี",
    "thumb": "",
    "skills": [
      "Creative Operations",
      "Cross-Club Alliance",
      "Budget Evaluation",
      "Live Production"
    ],
    "meta": {
      "Duration": "7 Months Preparation & Campaign Roadmap",
      "Team Scope": "50+ Total Cast & Crew (7 Executive Committee Members)",
      "Financial Capital": "130,000 THB (Budget Review Committee) + External Sponsors",
      "Core Stakeholders": "ชมรมศิลปะการแสดง มทส. (Host), SUT Cheerleader Club, ชมรมศิลปะการถ่ายภาพ มทส., องค์การ/สภานักศึกษา มทส., และกลุ่มผู้สนับสนุนแบรนด์ภายนอก (Sponsors)"
    },
    "challenge": "Resource & Coalition Downscaling (วิกฤตเครือข่ายและคนขาด): เครือข่ายชมรมพันธมิตรที่มาร่วมน้อยลงกว่าปีก่อน (เหลือเพียงชมรมถ่ายภาพและเชียร์ลีดเดอร์) ซ้ำร้ายทีมงานภายในบางส่วนผันตัวไปเป็นนักแสดง เกิดภาวะข้อจำกัดกำลังพลในแผนกช่างภาพและทีมพร็อพฉากอย่างรุนแรง · Budget Limits vs Scale Expansion: วงเงินงบประมาณสถาบัน 130,000 บาทมีจำกัดเมื่อเทียบกับสเกลฉากแฟนตาซีระดับซับซ้อน ท้าทายกระบวนการบริหารจัดการคุมงบและเร่งระดมทุนสปอนเซอร์ภายนอกให้ทันเดดไลน์ประชาสัมพันธ์",
    "role_detail": "Club Executive Committee (Budget Review): ขับเคลื่อนนโยบายภาพรวม ตรวจสอบปัญหาแต่ละฝ่าย และรับหน้าที่บอร์ดร่วมประชุมพิจารณาโครงสร้างจัดสรรงบประมาณโครงการ (Budget Allocation Review) · Head of Photography & Graphic Advisor: ผู้นำหน่วยผลิตสื่อช่างภาพร่วมกับสมาพันธ์เครือข่าย ควบคุมมาตรฐานวิชวลระบบแบรนด์ (Design System Advisor) และอนิเมทวิดีโอ Motion Graphics โปรโมทหลัก",
    "research": [],
    "solution": [
      {
        "h": "Cross-Club Photography Alliance",
        "t": "แก้ไขปัญหาวิกฤตช่างภาพขาดแคลนโดยเปิดฉากเจรจาขอกำลังพลสนับสนุนร่วมกับ \"ชมรมศิลปะการถ่ายภาพ มทส.\" ในวันแสดงสด โดยคุมระบบคัดกรองเลเยอร์ภาพ คัดเลือก และรีทัชปรับแต่งภาพดิบ (Visual Curation) เพื่อจัดส่งให้ฝ่ายประชาสัมพันธ์โพสต์ลงเพจได้ทันที"
      },
      {
        "h": "AI-Assisted Sprint & Asset Control",
        "t": "ทำหน้าที่ที่ปรึกษาทีมกราฟิก สอนโปรแกรม Photoshop ให้รุ่นน้อง และนำระบบ AI Concept Design มาช่วยเจนภาพตัวละคร 2D ต้นแบบเพื่อเซฟเวลา พร้อมลงมือวาดและอนิเมทคอนเทนต์ Motion Graphic นำเสนอชื่อเรื่องละครเวทีใน After Effects ด้วยตนเอง"
      },
      {
        "h": "Agile Dynamic Staff Relocation",
        "t": "บรรเทาวิกฤตแผนกฉากโดยกระโดดลงไปช่วยเหลือหน้างาน สับเปลี่ยนฉากสดหลังเวที วางระบบจัดแบ่งหน้าที่และคุมคิวเปลี่ยนโครงสร้างวัสดุอย่างรวดเร็วและปลอดภัยภายใต้สถานการณ์มืดสนิท (Pitch-black Stage Running)"
      },
      {
        "h": "Multi-Activity Marketing Funnel",
        "t": "วางโรดแมปสับรางจัดกิจกรรมย่อยยืดหยุ่นเพื่อเลี้ยงกระแส (Trainee Camp #1, Theatre Lab 2024, Theatre Show) และนำคอนเทนต์ไปเข้าร่วมแคมเปญมหาลัย (SUT ACT FEST 2024, SUT English Start-Up #1) เพื่อโปรโมทหาคนมาสมัครสมาชิกชมรม"
      }
    ],
    "outcomes": [
      {
        "big": "2 Shows",
        "label": "Successful Live Performances",
        "t": "ประสบความสำเร็จในการจัดแสดงสดจำนวน 2 รอบการแสดงได้อย่างราบรื่น ชิ้นงานสื่อประชาสัมพันธ์และการรันระบบเวทีได้รับกระแสตอบรับในเชิงบวก (Positive User Feedback) จากทั้งผู้ชมและกลุ่มผู้สนับสนุน"
      },
      {
        "big": "High-Conversion",
        "label": "Recruitment & Sponsorship",
        "t": "สื่อโปสเตอร์สรรหากำลังพลและระบบ Motion Graphic ช่วยดึงดูดนักศึกษาเข้ามาร่วมทีมงานเพิ่มได้จริง (High candidate conversion) พร้อมทั้งช่วยให้องค์กรปิดดีลสปอนเซอร์ภายนอกเพื่อสมทบทุนได้สำเร็จตามกำหนด"
      }
    ],
    "challengeList": [
      {
        "h": "Resource & Coalition Downscaling (วิกฤตเครือข่ายและคนขาด)",
        "t": "เครือข่ายชมรมพันธมิตรที่มาร่วมน้อยลงกว่าปีก่อน (เหลือเพียงชมรมถ่ายภาพและเชียร์ลีดเดอร์) ซ้ำร้ายทีมงานภายในบางส่วนผันตัวไปเป็นนักแสดง เกิดภาวะข้อจำกัดกำลังพลในแผนกช่างภาพและทีมพร็อพฉากอย่างรุนแรง"
      },
      {
        "h": "Budget Limits vs Scale Expansion",
        "t": "วงเงินงบประมาณสถาบัน 130,000 บาทมีจำกัดเมื่อเทียบกับสเกลฉากแฟนตาซีระดับซับซ้อน ท้าทายกระบวนการบริหารจัดการคุมงบและเร่งระดมทุนสปอนเซอร์ภายนอกให้ทันเดดไลน์ประชาสัมพันธ์"
      }
    ],
    "roleList": [
      {
        "h": "Club Executive Committee (Budget Review)",
        "t": "ขับเคลื่อนนโยบายภาพรวม ตรวจสอบปัญหาแต่ละฝ่าย และรับหน้าที่บอร์ดร่วมประชุมพิจารณาโครงสร้างจัดสรรงบประมาณโครงการ (Budget Allocation Review)"
      },
      {
        "h": "Head of Photography & Graphic Advisor",
        "t": "ผู้นำหน่วยผลิตสื่อช่างภาพร่วมกับสมาพันธ์เครือข่าย ควบคุมมาตรฐานวิชวลระบบแบรนด์ (Design System Advisor) และอนิเมทวิดีโอ Motion Graphics โปรโมทหลัก"
      }
    ],
    "sortIndex": 9,
    "hero": {
      "gradient": [
        "#9860FF",
        "#BC8CFF",
        "#F4F8FF"
      ],
      "gradientType": "linear",
      "gradientAngle": "180deg",
      "ink": "dark",
      "images": [
        {
          "file": "01-hero.png"
        },
        {
          "file": "02-hero.png"
        }
      ],
      "sponsors": true,
      "sponsorsBg": "#EEDEFA",
      "sponsorsPerRow": 10,
      "links": [
        {
          "label": "ชมรมศิลปะการแสดง มทส.",
          "url": "https://www.facebook.com/sutactingclub",
          "type": "facebook"
        }
      ]
    },
    "detailLayout": {
      "productionFlow": [
        {
          "files": [
            "03.png",
            "04.png",
            "05.png",
            "06.png",
            "07.png",
            "08.png",
            "09.png",
            "10.png",
            "11.png"
          ],
          "perRow": 3,
          "caption": "ภาพตัวอย่างบรรยากาศวันแสดงละครเวที"
        },
        {
          "files": [
            "12.png",
            "13.png"
          ],
          "caption": "ภาพการเตรียมเวทีสำหรับแสดงละครเวที",
          "height": 200
        },
        {
          "files": [
            "14.png"
          ],
          "caption": "ภาพการออกแบบตัวละครเพื่อใช้ทำโปสเตอร์แคสนักแสดง"
        },
        {
          "files": [
            "15.png"
          ],
          "caption": "ภาพโปสเตอร์รับสมัครคณะทำงานละครเวที"
        },
        {
          "files": [
            "16.png"
          ],
          "caption": "Introductory Motion Graphics for a Stage Play",
          "link": {
            "label": "Watch View Screening",
            "url": "https://www.facebook.com/share/r/1BabceUJDr/"
          }
        },
        {
          "files": [
            "17.png"
          ],
          "caption": "ภาพการออกแบบแผ่นไวนิลละครเวที"
        },
        {
          "files": [
            "18.png"
          ],
          "caption": "ผลงานการถ่ายภาพนักแสดงเพื่อใช้ทำโปสเตอร์แนะนำตัวละคร"
        },
        {
          "files": [
            "19.png",
            "20.png",
            "21.png",
            "22.png"
          ],
          "perRow": 4,
          "caption": "ออกบูธในงาน SUT ACT FEST 2024"
        },
        {
          "files": [
            "23.png",
            "24.png"
          ],
          "caption": "ออกบูธในงาน SUT English Start-Up #1 คุยอังกฤษ ไม่ติด Gram"
        },
        {
          "files": [
            "25.png",
            "26.png"
          ],
          "caption": "บรรยากาศการจัดกิจกรรม Trainee Camp #1",
          "height": 200
        },
        {
          "files": [
            "27.png"
          ],
          "caption": "ผลงานถ่ายภาพผู้มาแคสนักแสดงละครเวที"
        },
        {
          "files": [
            "28.png",
            "29.png",
            "30.png",
            "31.png"
          ],
          "perRow": 4,
          "caption": "ภาพบรรยากาศแคสนักแสดงละครเวที"
        },
        {
          "files": [
            "32.png",
            "33.png",
            "34.png",
            "35.png"
          ],
          "perRow": 4,
          "caption": "ภาพบรรยากาศกิจกรรม Theatre Lab 2024"
        },
        {
          "files": [
            "36.png",
            "37.png"
          ],
          "caption": "ภาพบรรยากาศกิจกรรม Theatre Show"
        }
      ]
    }
  },
  {
    "id": "34th-stage-play",
    "index": 11,
    "group": "media",
    "title": "ก่อนแสงแรกแห่งรุ่งอรุณ The Musical",
    "subtitle": "34th SUT Anniversary Stage Play",
    "tagline": "Live Production Operations: Leading a 12-Person Stage & Props Crew for a Large-Scale 80+ Member Musical Production",
    "year": "2023",
    "role": "หัวหน้าทีมถ่ายภาพ & ที่ปรึกษาทีมกราฟิก",
    "award": "ชมรมศิลปะการแสดง มหาวิทยาลัยเทคโนโลยีสุรนารี",
    "featured": false,
    "featuredCaption": "",
    "blurb": "ละครเวที 34 ปี มทส. ชมรมศิลปะการแสดง มหาวิทยาลัยเทคโนโลยีสุรนารี",
    "thumb": "",
    "skills": [
      "Stage Management",
      "Set & Props Logistics",
      "Operations Control",
      "Non-Profit Campaign"
    ],
    "meta": {
      "Duration": "6 Months Preparation & Execution Lifecycle",
      "Team Scope": "80+ Total Cast & Crew (My Production Unit: 12 Persons)",
      "Core Stakeholders": "ชมรมศิลปะการแสดง, ชมรมเครือข่ายพันธมิตร, กลุ่มศิษย์เก่า และสปอนเซอร์โครงการ",
      "Operational Deliverables": "2 Live Performances | Shared Structural PDF Database"
    },
    "challenge": "Resource Shortage & Onboarding Constraints: ทีมงานเริ่มต้นมีเพียง 6 คนซึ่งไม่เพียงพอต่อโปรดักชันสเกลใหญ่ แก้ปัญหาโดยรับนักศึกษาจิตอาสาเพิ่มรวมเป็น 12 คน ท้าทายกระบวนการบรีฟระบบรันฉากสด (Live Stage Running) ให้แก่สมาชิกใหม่ที่ไม่มีประสบการณ์ ให้พร้อมทำงานร่วมกันได้ในกรอบเวลาจำกัดเพียง 7 วัน\n\nLogistics Supply Chain Bottleneck: การติดต่อยื่นขอยืมพัสดุอุปกรณ์ของชมรมมีความล่าช้าอย่างมาก และมีงบประมาณที่จำกัด ท้าทายกระบวนการจัดเตรียมฉากหน้างานในฐานะนักศึกษาชั้นปีที่ 1 ที่ยังขาดเครือข่ายประสานงาน เสี่ยงต่อการจัดทำฉากไม่ทันกำหนดวันซ้อมใหญ่",
    "role_detail": "Head of Props & Stage Operations: ผู้นำทีมออกแบบ จัดสรรทรัพยากรวัสดุ และควบคุมกลไกฉากหลังเวทีรวมถึงอุปกรณ์ประกอบการแสดงทั้งหมด (Set & Props Logistics) · Volunteer Onboarding Lead: บริหารจัดการระบบบุคคล ควบคุมการถ่ายทอดสคริปต์ บรีฟบทละคร และฝึกซ้อมคิวหน้าเวที (Stage Running) ให้แก่กลุ่มนักศึกษาจิตอาสา",
    "research": [],
    "solution": [
      {
        "h": "Information Chunking via PDF Layout",
        "t": "จัดระเบียบลดความสับสนของทีมงานจิตอาสาโดยย่อยข้อมูลดิบของบทละคร ลงลึกรายละเอียดตำแหน่งการวางออบเจกต์และกลไกฉาก จัดทำเป็นคลังข้อมูลดิจิทัล (Shared PDF Database) เพื่อกระจายงานอย่างแม่นยำ"
      },
      {
        "h": "Proactive Stakeholder Coordination",
        "t": "แก้ไขปัญหาการติดต่อยื่นขอยืมพัสดุอุปกรณ์ของชมรมล่าช้าโดยเปลี่ยนมาจัดทำเอกสารและลงพื้นที่ติดต่อประสานงานตรงกับหน่วยงานในสถาบันด้วยตนเองเชิงรุก พร้อมเจรจาขอรับการสนับสนุนวัสดุอุปกรณ์เพิ่มเติมจากเครือข่ายรุ่นพี่ศิษย์เก่าและเพื่อน ๆ"
      },
      {
        "h": "7-Day Intensive Stage Sprint",
        "t": "วางแผนระบบเทรนนิ่งและจำลองคิวสลับเปลี่ยนฉากสดหลังเวทีอย่างเข้มข้นภายใน 7 วัน สื่อสารและนัดแนะจังหวะเวลาร่วมกับทีมนักแสดงและชมรมเครือข่ายอย่างเป็นระบบ ส่งผลให้ทีมงานจัดวางพร็อบได้แม่นยำวินาทีต่อวินาที"
      }
    ],
    "outcomes": [
      {
        "big": "2 SOLD-OUT SHOWS",
        "label": "Non-Profit Fundraising",
        "t": "ประสบความสำเร็จในการจัดแสดงจริงรวม 2 รอบการแสดง ได้รับกระแสตอบรับเชิงบวก (Positive Feedback) อย่างท่วมท้นจากผู้ชมกว่า 100 คน นำรายได้ทั้งหมดส่งมอบบริจาคให้แก่ทางโรงพยาบาล มทส. ได้สำเร็จ"
      },
      {
        "big": "SMOOTH OPERATIONS",
        "label": "Real-time Crisis Control",
        "t": "ควบคุมระบบกลไกฉากและอุปกรณ์ประกอบการแสดงหลังเวทีได้อย่างลื่นไหล ไร้รอยสะดุด สามารถรองรับและจัดการปัญหาเฉพาะหน้า (On-stage Ad-libs) ของนักแสดงสดและทีมงานได้อย่างมีประสิทธิภาพ"
      }
    ],
    "challengeList": [
      {
        "h": "Resource Shortage & Onboarding Constraints",
        "t": "ทีมงานเริ่มต้นมีเพียง 6 คนซึ่งไม่เพียงพอต่อโปรดักชันสเกลใหญ่ แก้ปัญหาโดยรับนักศึกษาจิตอาสาเพิ่มรวมเป็น 12 คน ท้าทายกระบวนการบรีฟระบบรันฉากสด (Live Stage Running) ให้แก่สมาชิกใหม่ที่ไม่มีประสบการณ์ ให้พร้อมทำงานร่วมกันได้ในกรอบเวลาจำกัดเพียง 7 วัน"
      },
      {
        "h": "Logistics Supply Chain Bottleneck",
        "t": "การติดต่อยื่นขอยืมพัสดุอุปกรณ์ของชมรมมีความล่าช้าอย่างมาก และมีงบประมาณที่จำกัด ท้าทายกระบวนการจัดเตรียมฉากหน้างานในฐานะนักศึกษาชั้นปีที่ 1 ที่ยังขาดเครือข่ายประสานงาน เสี่ยงต่อการจัดทำฉากไม่ทันกำหนดวันซ้อมใหญ่"
      }
    ],
    "roleList": [
      {
        "h": "Head of Props & Stage Operations",
        "t": "ผู้นำทีมออกแบบ จัดสรรทรัพยากรวัสดุ และควบคุมกลไกฉากหลังเวทีรวมถึงอุปกรณ์ประกอบการแสดงทั้งหมด (Set & Props Logistics)"
      },
      {
        "h": "Volunteer Onboarding Lead",
        "t": "บริหารจัดการระบบบุคคล ควบคุมการถ่ายทอดสคริปต์ บรีฟบทละคร และฝึกซ้อมคิวหน้าเวที (Stage Running) ให้แก่กลุ่มนักศึกษาจิตอาสา"
      }
    ],
    "sortIndex": 10,
    "hero": {
      "gradient": [
        "#60EFFF",
        "#8CF4FF",
        "#F4F8FF"
      ],
      "gradientType": "linear",
      "gradientAngle": "180deg",
      "ink": "dark",
      "images": [
        {
          "file": "01-hero.png"
        },
        {
          "file": "02-hero.png"
        }
      ],
      "sponsors": true,
      "sponsorsBg": "#DEF6FA",
      "sponsorsPerRow": 8,
      "links": [
        {
          "label": "ชมรมศิลปะการแสดง มทส.",
          "url": "https://www.facebook.com/sutactingclub",
          "type": "facebook"
        }
      ]
    },
    "detailLayout": {
      "productionFlow": [
        {
          "files": [
            "03.png",
            "04.png"
          ],
          "perRow": 2,
          "caption": "ภาพตัวอย่างการวางแผนจัดวางฉาก และวาดจำลองพื้นที่การแสดง",
          "height": 200
        },
        {
          "files": [
            "05.png",
            "06.png",
            "07.png",
            "08.png"
          ],
          "perRow": 4,
          "caption": "ภาพตัวอย่างการแสดงละครเวที"
        }
      ]
    }
  },
  {
    "id": "sut-survival-guide",
    "index": 12,
    "group": "media",
    "title": "SUT Survival Guid",
    "subtitle": "ใช้ชีวิตอย่างโปรใน มทส.",
    "tagline": "Cross-functional Media Production: Directing and Producing a 9-Minute Institutional Explainer Video Coordinating with 10+ University Divisions",
    "year": "2025",
    "role": "Executive Producer & Director",
    "award": "",
    "featured": false,
    "featuredCaption": "",
    "blurb": "วิดีโอแนะนำหน่วยงานช่วยเหลือนักศึกษา ดูแลงานด้านโปรดิวเซอร์และประสานงานสถานที่",
    "thumb": "",
    "skills": [
      "Explainer Video Production",
      "Project Management",
      "Cross-functional Coordination",
      "DSA SUT"
    ],
    "meta": {
      "Duration": "6 Weeks Production Lifecycle",
      "Team Scope": "3 Crew Members (including Voice Talent) | 1 On-screen Main Actor",
      "Core Stakeholders": "ส่วนกิจการนักศึกษา (DSA SUT), ศูนย์บริการนักศึกษา และหน่วยงานอื่นๆ รวมกว่า 10 ส่วนงาน",
      "Core Operations": "Scriptwriting, Creative Direction, Location Scouting, Logistics Management"
    },
    "challenge": "Multi-Stakeholder Coordination Scale: ความซับซ้อนในการติดต่อและสับรางตารางถ่ายทำร่วมกับหน่วยงานภายในสถาบันมากกว่า 10 แห่งให้ตรงตามบท พร้อมทั้งต้องบริหารจัดการกรอบเวลาเรียนและโปรเจกต์รายวิชาอื่น ๆ ของทีมงานไปพร้อมกันอย่างกดดัน · Environmental & Lighting Constraints: ข้อจำกัดการถ่ายทำหน้างานที่พึ่งพาระบบแสงธรรมชาติ (Cinematic Natural Lighting) เป็นหลัก ทำให้สามารถถ่ายทำได้เพียงวันละ 3 ชั่วโมง ท้าทายกระบวนการควบคุมเวลาเมื่อเผชิญวิกฤตสภาพอากาศแปรปรวน (ฝนตก) และคิวเวลาที่ไม่ตรงกันของนักแสดง",
    "role_detail": "Executive Producer & Director: ควบคุมทิศทางและ Mood & Tone ภาพรวม ลงมือคิดเนื้อเรื่องและเขียนบทภาพยนตร์ (Scriptwriting), วางโครงสร้างสัญญะ พร้อมทำหน้าที่ผู้กำกับหน้าเซต (On-set Directing) · Location & Logistics Coordinator: ทำหน้าที่เป็นตัวกลางเจรจาข้ามส่วนงานเพื่อขออนุมัติสิทธิ์เข้าใช้พื้นที่ถ่ายทำ และบริหารคิวตารางจัดการระบบเวลาเข้าใช้สถานที่หน่วยงานควบคุมกว่า 10 แห่งทั่วมหาวิทยาลัย",
    "research": [],
    "solution": [
      {
        "h": "User-Centric Narrative Adaptation",
        "t": "แปลงข้อมูลดิบที่เป็นทางการของ 10 กว่าหน่วยงาน ย่อยเนื้อหา (Information Chunking) และเรียบเรียงใหม่ผ่านสถานการณ์สมมติและการเดินเรื่องของตัวละครนักศึกษา เพื่อรักษาอัตราความน่าติดตาม (Engagement Rate) ของผู้ชมตลอดความยาววิดีโอ 9 นาที"
      },
      {
        "h": "Hourly Production Scheduling",
        "t": "แก้ไขวิกฤตกรอบเวลาแสงแดดจำกัดและสภาพอากาศแปรปรวน โดยจัดทำแผนควบคุมเวลา (Production Schedule) รายชั่วโมงอย่างเคร่งครัด ส่งผลให้ทีมงานบริหารกองถ่ายได้อย่างรวดเร็ว มีประสิทธิภาพ และสลับสับเปลี่ยนคิวงานหน้าเซตได้ทันทีเมื่อเกิดฝนตก"
      },
      {
        "h": "Parallel Post-Production Pipeline",
        "t": "วางโครงสร้างระบบการทำงานในช่วงท้ายแบบคู่ขนาน (Parallel Workflow) จัดสรรเวลาให้ทีมงานแยกย้ายทำหน้าที่ตัดต่อ พากย์เสียง และวาดภาพประกอบแยกจากกัน (งานละ 1 สัปดาห์ขนานกัน) ทำให้สามารถประกอบร่างสื่อเวอร์ชันสมบูรณ์เข้าด้วยกันได้อย่างราบรื่น"
      }
    ],
    "outcomes": [
      {
        "big": "Official",
        "label": "Orientation Deployment",
        "t": "สื่อวิดีโอแนะนำเสร็จสมบูรณ์ตามมาตรฐานสากล ได้รับการคัดเลือกและจัดฉายจริงเป็นสื่อหลักบนเวทีใหญ่ในงานปฐมนิเทศนักศึกษาใหม่ มทส. ประจำปีการศึกษา 2568 สร้างแรงกระเพื่อมและการรับรู้ข้อมูลให้แก่น้องใหม่จำนวนมาก"
      },
      {
        "big": "100%",
        "label": "Timeline Compliance & Approval",
        "t": "ประสบความสำเร็จในการส่งมอบภาพยนตร์สั้นความยาว 9 นาทีได้ตรงตามเดดไลน์ 6 สัปดาห์อย่างไร้รอยต่อ โดยเนื้อหาผ่านการอนุมัติ (Stakeholder Approval) จากทั้ง 10 กว่าหน่วยงานย่อยโดยไม่มีข้อผิดพลาดเชิงข้อมูล"
      }
    ],
    "challengeList": [
      {
        "h": "Multi-Stakeholder Coordination Scale",
        "t": "ความซับซ้อนในการติดต่อและสับรางตารางถ่ายทำร่วมกับหน่วยงานภายในสถาบันมากกว่า 10 แห่งให้ตรงตามบท พร้อมทั้งต้องบริหารจัดการกรอบเวลาเรียนและโปรเจกต์รายวิชาอื่น ๆ ของทีมงานไปพร้อมกันอย่างกดดัน"
      },
      {
        "h": "Environmental & Lighting Constraints",
        "t": "ข้อจำกัดการถ่ายทำหน้างานที่พึ่งพาระบบแสงธรรมชาติ (Cinematic Natural Lighting) เป็นหลัก ทำให้สามารถถ่ายทำได้เพียงวันละ 3 ชั่วโมง ท้าทายกระบวนการควบคุมเวลาเมื่อเผชิญวิกฤตสภาพอากาศแปรปรวน (ฝนตก) และคิวเวลาที่ไม่ตรงกันของนักแสดง"
      }
    ],
    "roleList": [
      {
        "h": "Executive Producer & Director",
        "t": "ควบคุมทิศทางและ Mood & Tone ภาพรวม ลงมือคิดเนื้อเรื่องและเขียนบทภาพยนตร์ (Scriptwriting), วางโครงสร้างสัญญะ พร้อมทำหน้าที่ผู้กำกับหน้าเซต (On-set Directing)"
      },
      {
        "h": "Location & Logistics Coordinator",
        "t": "ทำหน้าที่เป็นตัวกลางเจรจาข้ามส่วนงานเพื่อขออนุมัติสิทธิ์เข้าใช้พื้นที่ถ่ายทำ และบริหารคิวตารางจัดการระบบเวลาเข้าใช้สถานที่หน่วยงานควบคุมกว่า 10 แห่งทั่วมหาวิทยาลัย"
      }
    ],
    "sortIndex": 11,
    "hero": {
      "gradient": [
        "#FF7D48",
        "#FFD78C",
        "#FCE0AE"
      ],
      "gradientType": "linear",
      "gradientAngle": "180deg",
      "ink": "dark",
      "images": [
        {
          "file": "01-hero.png"
        }
      ],
      "sponsors": false
    },
    "detailLayout": {
      "productionFlow": [
        {
          "files": [
            "02.png",
            "03.png"
          ],
          "perRow": 2,
          "caption": "ภาพตัวอย่าง rundown script และบรรยากาศการถ่ายทำ",
          "height": 200
        },
        {
          "files": [
            "04.png",
            "05.png",
            "06.png",
            "07.png"
          ],
          "perRow": 4,
          "caption": "ภาพตัวอย่างผลงานจริงฉบับเสร็จไฟนอล",
          "link": {
            "label": "Watch Short Film",
            "url": "https://drive.google.com/file/d/1lBtkkU2ZYpQtfwkOXNtZUhfRPivUGI5Z/view?usp=drive_link"
          }
        }
      ]
    }
  },
  {
    "id": "dsa-video-series",
    "index": 13,
    "group": "media",
    "title": "โครงการเครือข่ายประชาสัมพันธ์ด้านกิจการนักศึกษา",
    "subtitle": "DSA SUT Video Series Campaign",
    "tagline": "Strategic Content Roadmap: Managing a 9-Person Production Team to Orchestrate an 8-Part Departmental Promo Series across DSA SUT Social Channels",
    "year": "2025",
    "role": "Lead Producer & Operations Manager / Director",
    "award": "",
    "featured": false,
    "featuredCaption": "",
    "blurb": "วิดีโอประชาสัมพันธ์หน่วยงานย่อยในส่วนกิจการนักศึกษา มทส. ดูแลงานด้านโปรดิวเซอร์ ผู้ผลิตสื่อ",
    "thumb": "",
    "skills": [
      "Campaign Content Strategy",
      "Creative Operations",
      "Video Series Production",
      "DSA SUT"
    ],
    "meta": {
      "Duration": "1-Year Roadmap (October 2025 – September 2026) | Status: Live / Ongoing",
      "Team Scope": "9 Crew Members (Split into 2 Production Units)",
      "Core Stakeholders": "ส่วนกิจการนักศึกษา มทส. (DSA SUT) & 8 หน่วยงานย่อยภายในองค์กร",
      "Management & Media Tools": "CapCut (Fast-track Editing Suite) & Google Sheets Tracker"
    },
    "challenge": "Data Density & Format Constraint: ข้อมูลดิบจากทั้ง 8 หน่วยงานมีเนื้อหาทางการและมีความหนาแน่นสูงมาก (Data Density) ท้าทายกระบวนการย่อยข้อมูลเพื่อแปลความหมาย (Information Chunking) ให้กลายเป็นคลิปสั้นเก๋ไก๋ ความยาว 50 วินาที – 3 นาที เพื่อรักษาค่า Engagement บน Social Media · Resource Depletion (วิกฤตทีมงานไปสหกิจ): สมาชิกเกือบทั้งหมดในกองถ่ายติดภารกิจต้องไปสหกิจศึกษาพร้อมกัน จนหลงเหลือทีมงานขับเคลื่อนหน้างานจริงเพียง 2 คน เสี่ยงต่อการผลิตวิดีโอประชาสัมพันธ์หลุดจากกรอบเวลาประจำไตรมาส",
    "role_detail": "Lead Producer & Operations Manager: บริหารภาพรวมโปรดักชัน คุมโรดแมปแคมเปญ (Campaign Roadmap), วางแผนการประชุม, แบ่งหน้าที่กระจายงานทีมงาน 9 คน และประสานงานการถ่ายทำ จัดหาอุปกรณ์ร่วมกับเจ้าหน้าที่โครงการของส่วนกิจการนักศึกษา มทส. (DSA SUT) · Director & Script Editor (Team 1): กำกับดูแลยูนิตผลิตที่ 1 (สมาชิก 5 คน) ตรวจสอบเนื้อหาบทเขียน คุมงานตัดต่อ และสวมบทบาทแก้ปัญหาข้อคอขวด (Production Bottleneck) ลงมือตัดต่อคลิปหน่วยงานพัฒนานักศึกษาด้วยตนเอง",
    "research": [],
    "solution": [
      {
        "h": "3P Production Framework",
        "t": "ประยุกต์ใช้กระบวนการ 3P Production (Pre, Pro, Post) วางโครงสร้างวิเคราะห์ข้อมูลดิบจากเจ้าหน้าที่แต่ละหน่วยงาน นำมาปรับสำนวนคำพูด (Copywriting) และมุมกล้องให้เป็นมิตรเข้าถึงง่ายก่อนลงพื้นที่ถ่ายทำจริง"
      },
      {
        "h": "Agile Roadmap Negotiation",
        "t": "แก้ไขวิกฤตกำลังพลโดยเปิดฉากเจรจากับผู้มีส่วนได้ส่วนเสีย (Stakeholder Negotiation) เพื่อปรับปรุงแผนแคมเปญ วางกลยุทธ์เร่งสปรินต์ผลิต 5 หน่วยงานหลักให้เสร็จล่วงหน้า และล็อกคิว 3 หน่วยงานที่เหลือไว้ทำพาร์ทถัดไปหลังทีมงานกลับมา"
      },
      {
        "h": "Hands-on Intervention (Fast-track Editing)",
        "t": "เข้าควบคุมจุดคอขวดโปรดักชันในคลิปหน่วยงานพัฒนานักศึกษา เนื่องจากคนตัดต่อหลักติดภารกิจสหกิจศึกษา โดยกระโดดเข้าไปรับหน้าที่ลงมือตัดต่อ (CapCut Sprint) ด้วยตนเองทั้งหมดเพื่อให้ชิ้นงานจัดส่งได้ตามกำหนดการ"
      },
      {
        "h": "Algorithm Boosting Content",
        "t": "วางแผนกระจายเนื้อหาเสริม (Seasonal Contents) นอกเหนือจากวิดีโอแนะนำหลัก เพื่อเลี่ยงยอดการเข้าถึงของช่องทางมหาลัย เช่น คลิปเกาะกระแสช่วงงานรับปริญญา และคลิปแนะแนวระบบ SUT ACTs"
      }
    ],
    "outcomes": [
      {
        "big": "100% On-Time",
        "label": "Strategic Roadmap Milestones",
        "t": "ประสบความสำเร็จในการปรับแผนโปรดักชันร่วมกับมหาวิทยาลัย สามารถจัดส่งชิ้นงานหลักประจำไตรมาสได้ครบถ้วนตามเดดไลน์ที่ตั้งไว้ แม้เผชิญข้อจำกัดเรื่องกำลังคน"
      },
      {
        "big": "Live",
        "label": "Ecosystem Deployment (Social Matrix)",
        "t": "ชุดวิดีโอแนะนำและคอนเทนต์ย่อยได้รับการเผยแพร่จริงบนแพลตฟอร์ม Facebook, IG, TikTok ของส่วนกิจการนักศึกษา มทส. พร้อมจัดทำระบบ Tracking เก็บสถิติตารางวิเคราะห์ยอดชมและยอดอินเทอร์แอกชัน (Engagement Metrics)"
      }
    ],
    "challengeList": [
      {
        "h": "Data Density & Format Constraint",
        "t": "ข้อมูลดิบจากทั้ง 8 หน่วยงานมีเนื้อหาทางการและมีความหนาแน่นสูงมาก (Data Density) ท้าทายกระบวนการย่อยข้อมูลเพื่อแปลความหมาย (Information Chunking) ให้กลายเป็นคลิปสั้นเก๋ไก๋ ความยาว 50 วินาที – 3 นาที เพื่อรักษาค่า Engagement บน Social Media"
      },
      {
        "h": "Resource Depletion (วิกฤตทีมงานไปสหกิจ)",
        "t": "สมาชิกเกือบทั้งหมดในกองถ่ายติดภารกิจต้องไปสหกิจศึกษาพร้อมกัน จนหลงเหลือทีมงานขับเคลื่อนหน้างานจริงเพียง 2 คน เสี่ยงต่อการผลิตวิดีโอประชาสัมพันธ์หลุดจากกรอบเวลาประจำไตรมาส"
      }
    ],
    "roleList": [
      {
        "h": "Lead Producer & Operations Manager",
        "t": "บริหารภาพรวมโปรดักชัน คุมโรดแมปแคมเปญ (Campaign Roadmap), วางแผนการประชุม, แบ่งหน้าที่กระจายงานทีมงาน 9 คน และประสานงานการถ่ายทำ จัดหาอุปกรณ์ร่วมกับเจ้าหน้าที่โครงการของส่วนกิจการนักศึกษา มทส. (DSA SUT)"
      },
      {
        "h": "Director & Script Editor (Team 1)",
        "t": "กำกับดูแลยูนิตผลิตที่ 1 (สมาชิก 5 คน) ตรวจสอบเนื้อหาบทเขียน คุมงานตัดต่อ และสวมบทบาทแก้ปัญหาข้อคอขวด (Production Bottleneck) ลงมือตัดต่อคลิปหน่วยงานพัฒนานักศึกษาด้วยตนเอง"
      }
    ],
    "sortIndex": 12,
    "hero": {
      "gradient": [
        "#F85E20",
        "#FFAD8C",
        "#FCC3AE"
      ],
      "gradientType": "linear",
      "gradientAngle": "180deg",
      "ink": "dark",
      "images": [
        {
          "file": "01-hero.png",
          "bare": true
        }
      ],
      "imagePosition": "side",
      "sponsors": false
    },
    "detailLayout": {
      "productionFlow": [
        {
          "files": [
            "02.png"
          ],
          "caption": "ภาพ Campaign Performance & KPI Tracking Matrix",
          "height": 400
        }
      ]
    }
  },
  {
    "id": "educational-motion",
    "index": 14,
    "group": "media",
    "title": "Educational Motion Graphic",
    "subtitle": "การปฐมพยาบาลอุบัติเหตุรถจักรยานยนต์",
    "tagline": "Emergency Medical Visualization: Constructing an Educational 2D Motion Graphic to Simplify Motorcycle Accident First Aid Protocols",
    "year": "2024",
    "role": "Storyboard Artist & Lead Motion Graphic Designer",
    "award": "",
    "featured": false,
    "featuredCaption": "",
    "blurb": "สื่อแอนิเมชันให้ความรู้แบบเข้าใจง่าย การปฐมพยาบาลอุบัติเหตุรถจักรยานยนต์ ดูแลงานด้าน Motion Graphic",
    "thumb": "",
    "skills": [
      "Medical Motion Graphics",
      "Storyboarding",
      "1-Week Production Sprint"
    ],
    "meta": {
      "Duration": "3 Weeks Total (My Sprint: 1 Week)",
      "Team Scope": "3 Crew Members (Client Script Provided)",
      "Design Tools": "Adobe After Effects & Procreate",
      "Core Topic": "Emergency First Aid & Ambulance Referral Simulation"
    },
    "challenge": "Procedural Simplification (ย่อยข้อมูลกู้ชีพ): ความท้าทายในการแปลงขั้นตอนการแพทย์ฉุกเฉินหน้างานและอุปกรณ์กู้ชีพ (เช่น อุปกรณ์ยึดตรึงกระดูก/บอร์ด) ให้กลายเป็นภาพจำลองเชิงสัญลักษณ์ที่เข้าใจง่าย ไม่สยดสยอง แต่ยังคงความถูกต้องตามหลักสากล · High-Velocity Production Sprint: กรอบเวลาในพาร์ทขยับชิ้นงาน (Motion Graphics) ถูกจำกัดความเร็วให้เสร็จสมบูรณ์ภายใน 1 สัปดาห์ถ้วนหลังจากได้รับไฟล์ภาพ ท้าทายระบบการวางไทม์ไลน์คีย์เฟรมอย่างหนักเพื่อให้งานเสร็จทันเดดไลน์ใหญ่ 3 สัปดาห์",
    "role_detail": "Storyboard Artist: รับบทคัดกรองบทละครดิบจากลูกค้ามาจัดทำสคริปต์ภาพ (Visual Storyboarding) กำหนดมุมกล้อง จังหวะการเล่าเรื่อง (Pacing) และทิศทางมู้ดแอนด์โทนของภาพ · Lead Motion Graphic Designer: รับผิดชอบพาร์ทอนิเมทเคลื่อนไหวออบเจกต์เวกเตอร์ 2 มิติทั้งหมดผ่านโปรแกรม After Effects ในกรอบเวลาจำกัด คุมระบบแถบเสียงและการเคลื่อนที่ของกล้อง (Camera Movement)",
    "research": [],
    "solution": [
      {
        "h": "High-Stakes Trigger Hook (เปิดเรื่องดึงสายตา)",
        "t": "วางจังหวะเปิดเรื่องด้วยสถานการณ์อุบัติเหตุรถชนต้นไม้อย่างรวดเร็ว เพื่อกระตุ้นความสนใจ (Attention Hook) ของผู้ชมในอีเวนต์ ก่อนจะดึงเข้าสู่ช่วงข้อมูลสาระสำคัญทันที"
      },
      {
        "h": "Interactive Equipment Explainer",
        "t": "ออกแบบดีไซน์ให้วิดีโอช่วงที่มีกู้ภัยเข้าช่วยเหลือ มีการเคลื่อนไหวไฮไลต์แนะนำชื่อและวิธีการทำงานของอุปกรณ์ปฐมพยาบาล เพื่อเปลี่ยนข้อมูลวิชาการพยาบาลที่น่าเบื่อให้กลายเป็นภาพที่จำง่าย"
      },
      {
        "h": "Cinematic Ambulance Simulation",
        "t": "สร้างสรรค์ฉากจำลองภายในรถส่งต่อพยาบาล (Referral Ambulance) อนิเมทจำลองวิชวลการประเมินผู้ป่วย (Patient Assessment Screen) และตัดจบเข้าสู่ห้องฉุกเฉิน (ER) ด้วยเทคนิค Camera Panning"
      },
      {
        "h": "Optimized Layer Asset Integration",
        "t": "ควบคุมและจัดระเบียบโครงสร้างเลเยอร์ไฟล์เวกเตอร์ร่วมกับทีมงานภาพ ทำให้สามารถอิมพอร์ตวัตถุดิบเข้าสู่ After Effects และเปิดระบบเร่งความเร็วขยับคีย์เฟรม (Motion Spriting)"
      }
    ],
    "outcomes": [
      {
        "big": "1-Week Sprint",
        "label": "High Production Velocity",
        "t": "ประสบความสำเร็จในการบริหารเวลาและสปรินต์งานโปรดักชันแอนิเมชันให้จบลงภายใน 7 วัน ส่งผลให้ทีมสามารถส่งมอบโปรเจกต์ภาพรวมให้แก่ลูกค้าได้ทันกำหนด 3 สัปดาห์อย่างราบรื่น"
      },
      {
        "big": "Accessible",
        "label": "Visual Knowledge",
        "t": "ผลิตสื่อวิดีโอจำลองที่ย่อยขั้นตอนกู้ชีพพยาบาลที่ซับซ้อนให้กลายเป็นภาพที่ประชาชนทั่วไปเข้าใจได้ทันที ช่วยเสริมสร้างความตระหนักรู้และการปฐมพยาบาลอุบัติเหตุทางถนนอย่างถูกต้องปลอดภัย"
      }
    ],
    "challengeList": [
      {
        "h": "Procedural Simplification (ย่อยข้อมูลกู้ชีพ)",
        "t": "ความท้าทายในการแปลงขั้นตอนการแพทย์ฉุกเฉินหน้างานและอุปกรณ์กู้ชีพ (เช่น อุปกรณ์ยึดตรึงกระดูก/บอร์ด) ให้กลายเป็นภาพจำลองเชิงสัญลักษณ์ที่เข้าใจง่าย ไม่สยดสยอง แต่ยังคงความถูกต้องตามหลักสากล"
      },
      {
        "h": "High-Velocity Production Sprint",
        "t": "กรอบเวลาในพาร์ทขยับชิ้นงาน (Motion Graphics) ถูกจำกัดความเร็วให้เสร็จสมบูรณ์ภายใน 1 สัปดาห์ถ้วนหลังจากได้รับไฟล์ภาพ ท้าทายระบบการวางไทม์ไลน์คีย์เฟรมอย่างหนักเพื่อให้งานเสร็จทันเดดไลน์ใหญ่ 3 สัปดาห์"
      }
    ],
    "roleList": [
      {
        "h": "Storyboard Artist",
        "t": "รับบทคัดกรองบทละครดิบจากลูกค้ามาจัดทำสคริปต์ภาพ (Visual Storyboarding) กำหนดมุมกล้อง จังหวะการเล่าเรื่อง (Pacing) และทิศทางมู้ดแอนด์โทนของภาพ"
      },
      {
        "h": "Lead Motion Graphic Designer",
        "t": "รับผิดชอบพาร์ทอนิเมทเคลื่อนไหวออบเจกต์เวกเตอร์ 2 มิติทั้งหมดผ่านโปรแกรม After Effects ในกรอบเวลาจำกัด คุมระบบแถบเสียงและการเคลื่อนที่ของกล้อง (Camera Movement)"
      }
    ],
    "sortIndex": 13,
    "hero": {
      "gradient": [
        "#000000",
        "#0A5419",
        "#4F845C"
      ],
      "gradientType": "linear",
      "gradientAngle": "180deg",
      "ink": "light",
      "images": [
        {
          "file": "01-hero.png"
        },
        {
          "file": "02-hero.png"
        }
      ],
      "sponsors": false,
      "heroHeight": 250
    },
    "detailLayout": {
      "productionFlow": [
        {
          "files": [
            "03.png",
            "04.png"
          ],
          "perRow": 2,
          "caption": "ภาพตัวอย่าง Storyboard และ การทำ Motion Graphic",
          "height": 200
        }
      ]
    }
  },
  {
    "id": "medical-simulation",
    "index": 15,
    "group": "media",
    "title": "Medical Simulation Motion Graphic",
    "subtitle": "การรักษาผู้ป่วยไขมันอุดตันในหลอดเลือด",
    "tagline": "Medical Visualization Implementation: Translating Complex Surgical Procedures into an Engaging, Linear-Narrative 2D Motion Graphic",
    "year": "2024",
    "role": "Storyboard Artist & Lead Motion Graphic Designer",
    "award": "",
    "featured": false,
    "featuredCaption": "",
    "blurb": "จำลองการรักษาตั้งแต่บนรถจนถึงการผ่าตัด (ไขมันอุดตันในหลอดเลือด) ดูแลงานด้าน Motion Graphic",
    "thumb": "",
    "skills": [
      "Medical Motion Graphics",
      "Storyboarding",
      "1-Week Production Sprint"
    ],
    "meta": {
      "Duration": "3 Weeks Total (My Sprint: 1 Week)",
      "Team Scope": "3 Crew Members (Client Script Provided)",
      "Design Tools": "Adobe After Effects & Procreate",
      "Core Topic": "Balloon Angioplasty & Stent Placement Animation"
    },
    "challenge": "Information Chunking (ย่อยข้อมูลการแพทย์): ความท้าทายในการแปลงศัพท์และการผ่าตัดเฉพาะทาง (เช่น การสวนหัวใจขยายหลอดเลือดด้วยบอลลูนและใส่ขดลวด, การประเมินผู้ป่วยบนรถรีเฟอร์) ให้กลายเป็นภาพเคลื่อนไหวเชิงสัญลักษณ์ที่เข้าใจง่าย ปลอดภัย ไม่ดูน่ากลัว แต่ยังคงความถูกต้องทางการแพทย์อย่างสมบูรณ์ · High-Velocity Production Sprint: กรอบเวลาในพาร์ทขยับชิ้นงานถูกบีบให้จบลงภายใน 1 สัปดาห์ (หลังจากทีมส่งมอบวัตถุดิบงานภาพ) ท้าทายกระบวนการวางคีย์เฟรมที่ต้องทำงานแข่งกับเวลาโดยไม่สูญเสียมาตรฐานความลื่นไหลของโปรดักชัน",
    "role_detail": "Storyboard Artist: รับบทคัดกรองบทละครดิบจากลูกค้ามาจัดทำสคริปต์ภาพ (Visual Storyboarding) กำหนดมุมกล้อง จังหวะการเล่าเรื่อง (Pacing) และทิศทางมู้ดแอนด์โทนของภาพ · Lead Motion Graphic Designer: รับผิดชอบพาร์ทอนิเมทเคลื่อนไหวออบเจกต์เวกเตอร์ 2 มิติทั้งหมดผ่านโปรแกรม After Effects ในกรอบเวลาจำกัด คุมระบบแถบเสียงและการเคลื่อนที่ของกล้อง (Camera Movement)",
    "research": [],
    "solution": [
      {
        "h": "Everyday Routine Hook (การเปิดเรื่อง)",
        "t": "ออกแบบฉากเริ่มต้นให้เล่าถึงไลฟ์สไตล์ทั่วไป (กินข้าว, คุยกับเพื่อน) เพื่อสร้างจุดเชื่อมโยงทางอารมณ์กับผู้ชม ก่อนจะตัดเข้าสู่จุดหักมุม (Trigger Event) เมื่อตัวละครเกิดอาการเจ็บแน่นหน้าอกเฉียบพลัน เพื่อกระตุ้นความสนใจ (Attention Hook)"
      },
      {
        "h": "Medical Simulation Animation",
        "t": "จำลองภาพตัดขวางภายในเส้นเลือด (Cross-section View) เพื่ออนิเมทขั้นตอนการทำบอลลูนอย่างละเอียด โดยใช้เทคนิคจับคู่ความเร็วเอฟเฟกต์ (Kinetic Motion) ตอนบอลลูนขยายตัวดันคราบไขมัน และช็อตการกางขดลวดตาข่ายเพื่อคืนความลื่นไหลให้ระบบไหลเวียนโลหิต"
      },
      {
        "h": "1-Week Asset Pipeline Control",
        "t": "วางแผนระบบโครงสร้างเลเยอร์ไฟล์ภาพร่วมกับทีมกราฟิกอย่างเป็นระบบ (Naming Conventions & Layer Management) ทำให้เมื่อได้รับ Asset ภาพมา สามารถกดอิมพอร์ตเข้า After Effects และเปิดระบบอนิเมทสปรินต์งานได้ทันทีโดยไม่ต้องเสียเวลาจัดกรุ๊ปใหม่"
      }
    ],
    "outcomes": [
      {
        "big": "1-Week Sprint",
        "label": "High Production Velocity",
        "t": "ประสบความสำเร็จในการส่งมอบงานสตอรีบอร์ดและแอนิเมชันระดับซับซ้อนเสร็จสิ้นภายใน 7 วัน โชว์ทักษะการทำงานภายใต้กรอบเวลาที่กดดัน (Agile Time Management) ได้อย่างมีประสิทธิภาพ"
      },
      {
        "big": "100%",
        "label": "Medical Accuracy — Client Handover",
        "t": "ชิ้นงานจำลองกระบวนการผ่าตัดผ่านการตรวจสอบความถูกต้องเชิงวิชาการจากทางลูกค้า และถูกนำส่งมอบชิ้นงานไฟนอล (Final Deliverable) เพื่อใช้เป็นสื่อให้ความรู้จริงอย่างสมบูรณ์"
      }
    ],
    "challengeList": [
      {
        "h": "Information Chunking (ย่อยข้อมูลการแพทย์)",
        "t": "ความท้าทายในการแปลงศัพท์และการผ่าตัดเฉพาะทาง (เช่น การสวนหัวใจขยายหลอดเลือดด้วยบอลลูนและใส่ขดลวด, การประเมินผู้ป่วยบนรถรีเฟอร์) ให้กลายเป็นภาพเคลื่อนไหวเชิงสัญลักษณ์ที่เข้าใจง่าย ปลอดภัย ไม่ดูน่ากลัว แต่ยังคงความถูกต้องทางการแพทย์อย่างสมบูรณ์"
      },
      {
        "h": "High-Velocity Production Sprint",
        "t": "กรอบเวลาในพาร์ทขยับชิ้นงานถูกบีบให้จบลงภายใน 1 สัปดาห์ (หลังจากทีมส่งมอบวัตถุดิบงานภาพ) ท้าทายกระบวนการวางคีย์เฟรมที่ต้องทำงานแข่งกับเวลาโดยไม่สูญเสียมาตรฐานความลื่นไหลของโปรดักชัน"
      }
    ],
    "roleList": [
      {
        "h": "Storyboard Artist",
        "t": "รับบทคัดกรองบทละครดิบจากลูกค้ามาจัดทำสคริปต์ภาพ (Visual Storyboarding) กำหนดมุมกล้อง จังหวะการเล่าเรื่อง (Pacing) และทิศทางมู้ดแอนด์โทนของภาพ"
      },
      {
        "h": "Lead Motion Graphic Designer",
        "t": "รับผิดชอบพาร์ทอนิเมทเคลื่อนไหวออบเจกต์เวกเตอร์ 2 มิติทั้งหมดผ่านโปรแกรม After Effects ในกรอบเวลาจำกัด คุมระบบแถบเสียงและการเคลื่อนที่ของกล้อง (Camera Movement)"
      }
    ],
    "sortIndex": 14,
    "hero": {
      "gradient": [
        "#000000",
        "#540A0A",
        "#8C5D60"
      ],
      "gradientType": "linear",
      "gradientAngle": "180deg",
      "ink": "light",
      "images": [
        {
          "file": "01-hero.png"
        },
        {
          "file": "02-hero.png"
        }
      ],
      "sponsors": false,
      "heroHeight": 250
    },
    "detailLayout": {
      "productionFlow": [
        {
          "files": [
            "03.png",
            "04.png"
          ],
          "perRow": 2,
          "caption": "ภาพตัวอย่าง Storyboard และ การทำ Motion Graphic",
          "height": 200
        }
      ]
    }
  },
  {
    "id": "sut-smart-youth",
    "index": 16,
    "group": "media",
    "title": "SUT Smart Youth, Smoke-Free Future 2568",
    "subtitle": "Smoke-Free Future 2568",
    "tagline": "Awareness & Engagement: Executing 3P Production Framework to Deliver Multi-Format Media for a University-Wide Anti-Smoking Campaign",
    "year": "2025",
    "role": "Campaign Producer & Motion Graphics Designer",
    "award": "",
    "featured": false,
    "featuredCaption": "",
    "blurb": "หัวหน้าทีมจัดทำสื่อวิดีโอสำหรับภายในอีเวนต์ เพื่อให้ความรู้เกี่ยวกับพิษภัยบุหรี่",
    "thumb": "",
    "skills": [
      "Video Production",
      "Motion Graphics",
      "Campaign Strategy"
    ],
    "meta": {
      "Duration": "2 Months Total (1 Month per asset)",
      "Team Scope": "5 Crew Members (Animation) / 5 Crew & 4 Talent Members (Live-Action)",
      "Design Tools": "Adobe After Effects, Premiere Pro, Procreate",
      "Core Stakeholder": "คณะพยาบาลศาสตร์ มหาวิทยาลัยเทคโนโลยีสุรนารี"
    },
    "challenge": "Asset Delivery Bottleneck (สื่อที่ 1): ทีมวาดภาพเกิดความล่าช้าหลุดกำหนดการไป 1 อาทิตย์ ทำให้กรอบเวลาในการทำ Motion Graphics ของฉันถูกบีบให้สั้นลง เสี่ยงต่อการส่งมอบงานตัดต่อเวอร์ชันสุดท้ายไม่ทันตามตารางเดินหน้าโครงการ · Talent Scheduling Constraints (สื่อที่ 2): ข้อจำกัดด้านเวลาของนักแสดงทั้ง 4 คนไม่ตรงกัน ท้าทายกระบวนการวางแผนและควบคุมโปรดักชันหน้างาน (On-set Management) ที่ต้องบีบอัดและบริหารกองถ่ายคิวแสดงทั้งหมดให้จบลงภายในวันเดียว",
    "role_detail": "Campaign Producer & Live-Action Director: บริหารจัดการเวลา ควบคุมกระบวนการผลิตสื่อทั้ง 2 รูปแบบ ประสานงานการตรวจเนื้อหากับผู้เชี่ยวชาญ และรับหน้าที่ผู้กำกับในการถ่ายทำคลิปคนแสดงจริง · Motion Graphics Designer: รับหน้าที่คุมเทคนิคการเคลื่อนไหว (2D Motion Graphics) และคีย์เฟรมทั้งหมดในสื่ออนิเมชันผ่านโปรแกรม After Effects โดยทำงานต่อยอดจากภาพวาดที่สมาชิกในทีมส่งมอบมา",
    "research": [],
    "solution": [
      {
        "h": "Agile Motion Acceleration (สื่อให้ความรู้และโปรโมทโครงการ)",
        "t": "แก้ไขวิกฤตกรอบเวลาโดยเร่งกระบวนการอนิเมทใน After Effects ให้เร็วขึ้นเป็น 2 เท่า ควบคุมคีย์เฟรมชิ้นงานทั้งหมดให้เสร็จสมบูรณ์อย่างประณีตภายใน 1 อาทิตย์ ทดแทนเวลาที่เสียไปจนสามารถส่งต่อทีมตัดต่อได้ทันกำหนด"
      },
      {
        "h": "Innovative USP Narrative",
        "t": "วางกลยุทธ์ชูจุดขายที่แปลกใหม่ (Unique Selling Point) โดยบิดมุมมองจากการเล่าโทษของบุหรี่ต่อมนุษย์แบบเดิม ๆ มานำเสนอผ่าน \"ผลกระทบต่อสุขภาพของสัตว์เลี้ยง\" เพื่อดึงความรู้สึกร่วม (Emotional Hook) และความผูกพันของกลุ่มเป้าหมายนักศึกษา"
      },
      {
        "h": "Cinematic Psychological Direction (สื่อสำหรับเปิดในวันกิจกรรม)",
        "t": "สื่อสารถึงพิษภัยของบุหรี่ไฟฟ้าผ่านเทคนิคจิตวิทยาจำลองเสียงในหัวของตัวละคร (Inner-voice Split Dialogue) เพื่อย่อยข้อมูลทางการแพทย์ให้เข้าใจง่าย พร้อมวางแผนคิวกล้องอย่างเป็นระบบจนสามารถปิดกองถ่ายทำคนแสดงจริงเสร็จสิ้นได้ภายในวันเดียว"
      },
      {
        "h": "Call-to-Action (CTA) Integration",
        "t": "ออกแบบจังหวะตอนท้ายของสื่อทั้ง 2 รูปแบบให้จบลงอย่างประทับใจ พร้อมทำหน้าที่เป็นตัวโปรโมทเชื่อมโยงเข้าสู่งานอีเวนต์หลักของมหาวิทยาลัย ด้วยการร้อยเรียงฉากแปะภาพโปสเตอร์งานกิจกรรมรณรงค์อย่างราบรื่น"
      }
    ],
    "outcomes": [
      {
        "big": "Successful",
        "label": "Delivery — Stakeholder Approval",
        "t": "ส่งมอบสื่อรณรงค์ที่สมบูรณ์แบบทั้ง 2 รูปแบบให้แก่ทางคณาจารย์และผู้จัดงานกิจกรรมได้ทันตามเดดไลน์ของมหาวิทยาลัยโดยไม่มีการล่าช้า"
      },
      {
        "big": "Live Event",
        "label": "Deployment — Public Engagement",
        "t": "ผลงานวาดและภาพยนตร์ทั้ง 2 ชุดได้รับการเปิดตัวและฉายจริงเป็นสื่อหลักประจำงานอีเวนต์ \"SUT Smart Youth, Smoke-Free Future\" เพื่อสร้างทัศนคติที่ดีในการเลิกบุหรี่ให้แก่นักศึกษาจำนวนมาก"
      }
    ],
    "challengeList": [
      {
        "h": "Asset Delivery Bottleneck (สื่อที่ 1)",
        "t": "ทีมวาดภาพเกิดความล่าช้าหลุดกำหนดการไป 1 อาทิตย์ ทำให้กรอบเวลาในการทำ Motion Graphics ของฉันถูกบีบให้สั้นลง เสี่ยงต่อการส่งมอบงานตัดต่อเวอร์ชันสุดท้ายไม่ทันตามตารางเดินหน้าโครงการ"
      },
      {
        "h": "Talent Scheduling Constraints (สื่อที่ 2)",
        "t": "ข้อจำกัดด้านเวลาของนักแสดงทั้ง 4 คนไม่ตรงกัน ท้าทายกระบวนการวางแผนและควบคุมโปรดักชันหน้างาน (On-set Management) ที่ต้องบีบอัดและบริหารกองถ่ายคิวแสดงทั้งหมดให้จบลงภายในวันเดียว"
      }
    ],
    "roleList": [
      {
        "h": "Campaign Producer & Live-Action Director",
        "t": "บริหารจัดการเวลา ควบคุมกระบวนการผลิตสื่อทั้ง 2 รูปแบบ ประสานงานการตรวจเนื้อหากับผู้เชี่ยวชาญ และรับหน้าที่ผู้กำกับในการถ่ายทำคลิปคนแสดงจริง"
      },
      {
        "h": "Motion Graphics Designer",
        "t": "รับหน้าที่คุมเทคนิคการเคลื่อนไหว (2D Motion Graphics) และคีย์เฟรมทั้งหมดในสื่ออนิเมชันผ่านโปรแกรม After Effects โดยทำงานต่อยอดจากภาพวาดที่สมาชิกในทีมส่งมอบมา"
      }
    ],
    "sortIndex": 15,
    "hero": {
      "gradient": [
        "#000000",
        "#642A03",
        "#8E664D"
      ],
      "gradientType": "linear",
      "gradientAngle": "180deg",
      "ink": "light",
      "images": [
        {
          "file": "01-hero.png"
        },
        {
          "file": "02-hero.png"
        }
      ],
      "sponsors": false,
      "heroHeight": 250
    },
    "solutionLabelOverride": "DESIGN SOLUTION: 3P Production & Strategic Storytelling",
    "detailLayout": {
      "productionFlow": [
        {
          "files": [
            "03.png",
            "04.png"
          ],
          "perRow": 2,
          "caption": "ภาพตัวอย่างผลงานจริงฉบับเสร็จไฟนอล (สื่อให้ความรู้และโปรโมทโครงการ)",
          "height": 200
        },
        {
          "files": [
            "05.png",
            "06.png"
          ],
          "perRow": 2,
          "caption": "ภาพตัวอย่างผลงานจริงฉบับเสร็จไฟนอล (สื่อให้ความรู้ สำหรับเปิดในวันกิจกรรม)",
          "height": 200
        }
      ]
    },
    "extraSection": {
      "title": "FEEDBACK & ITERATION: Medical Text Hierarchy",
      "steps": [
        {
          "h": "Professors Audit Feedback",
          "t": "ชิ้นงานพาร์ทการเล่าเรื่อง (Narrative & Storytelling) ของทั้ง 2 สื่อผ่านการประเมินจากอาจารย์สายพยาบาลศาสตร์ โดยไม่มีการสั่งแก้ไขบท แต่ตรวจพบจุดที่ต้องปรับปรุงคือข้อมูลทางการแพทย์เรื่องสารพิษยังเด่นไม่พอ"
        },
        {
          "h": "The Iteration (การปรับปรุง UI/Visual)",
          "t": "ฉันดำเนินการแก้ไขโดยใช้เทคนิคปรับระบบ Text Hierarchy วางระบบ Font Weight และเน้นข้อความคีย์เวิร์ด (Text Highlights) เรื่องพิษภัยและสารเคมีของบุหรี่และบุหรี่ไฟฟ้าให้มีสีสันและขนาดอักษรที่สะดุดสายตาผู้เข้าชมในงานอีเวนต์มากยิ่งขึ้น"
        }
      ]
    }
  },
  {
    "id": "the-last-warning",
    "index": 17,
    "group": "media",
    "title": "The Last Warning",
    "subtitle": "3D Animation — Psychological Drama Film",
    "tagline": "Production Management & 3D Execution: Leading a 12-Person Team to Deliver a Psychological Drama Film Driven by Agile Methodology",
    "year": "2024",
    "role": "Producer & 3D Animator",
    "award": "ผลงานระดับเกรด A — มหาวิทยาลัยเทคโนโลยีสุรนารี",
    "featured": false,
    "featuredCaption": "",
    "blurb": "3D Animation เล่าดรามาหนุ่มบ้างานผ่านความเชื่อจิ้งจกทัก ดูแลงานด้านโปรดิวเซอร์ บริหารจัดการโปรดักชัน",
    "thumb": "",
    "skills": [
      "3D Animation Pipeline",
      "Production Management",
      "3D Character Animation"
    ],
    "meta": {
      "Duration": "3 Months (Full Term Project)",
      "Team Size": "12 Persons (My Role: Producer & 3D Animator)",
      "Design Tools": "Blender (3D Asset & Animation) & Adobe Premiere Pro (Editing)",
      "Project Tracking": "Google Sheets Central Progress Tracker"
    },
    "challenge": "Resource Overload & Time Management: ในภาวการณ์ที่ผมแบกรับหน้าที่บริหารโครงงานหลักพร้อมกันถึง 2 เรื่อง ควบคู่กับการดูแลโปรเจกต์รายวิชาอื่นด้วยในเวลาเดียวกัน แต่การกระจายและจัดสรรเวลาการสื่อสารทีมงานกระจายงานสมาชิกให้ตรงกับความสามารถและส่งมอบงานได้ตามเดดไลน์ภายใน 3 เดือน · Technical Asset Bottleneck (ปัญหาในเชิงเทคนิค): ได้รับไฟล์โมเดลตัวละคร 3D (3D Models) จากส่วนกลางที่พื้นผิว Mesh ไม่เรียบร้อย ส่งผลให้ขั้นตอนการทำ Rigging และจัดโครงกระดูกเพื่อใส่การเคลื่อนไหว (Character Animation) ทำได้ยาก รวมทั้งต้องแก้สีเฉดสี (Overhead Time) ในกระบวนการวางองค์ประกอบฉาก",
    "role_detail": "Producer & Project Manager: ควบคุมกระบวนการผลิตภาพรวม (3D Animation Pipeline), บริหารตารางเวลา, คุมเดดไลน์และเป็นประธานนำประชุมทีมงานขนาดใหญ่ 12 คน · 3D Character Animator: ควบคุมคีย์เฟรมการเคลื่อนไหว (3D Character Animation) ของตัวละครทั้งหมดในเรื่อง และทำหน้าที่จัดวางองค์ประกอบฉาก (Scene Layout Composition) ด้วยตนเอง",
    "research": [],
    "solution": [
      {
        "h": "Agile Facilitation & Brainstorming",
        "t": "เปิดเวทีที่ประชุมระดมสมองเคาะ (Brainstorming Meeting) เพื่อเป็นต้นสายที่มาและแก่นเรื่องของแอนิเมชัน ก่อนกระจายงานและแบ่งสโคปตามความเชี่ยวชาญของสมาชิก (เขียนบท, ปั้นโมเดล, อนิเมชัน, ตัดต่อ) ภายในการจัดสรรทรัพยากรมนุษย์ที่เหมาะสม"
      },
      {
        "h": "Milestone Tracking via Google Sheets",
        "t": "แก้ปัญหาความล่าช้าด้วยการจัดทำระบบเช็กความคืบหน้าเป็น Tracker บน Google Sheets เป็นศูนย์กลางรวบรวมความคืบหน้ารายวัน ให้สมาชิกทุกคนสามารถตรวจสอบสถานะงานของตัวเองได้แบบ Real-time ช่วยลดการสื่อสารซ้ำซ้อน"
      },
      {
        "h": "Asset Optimization & Layout Composition",
        "t": "แก้ไขข้อผิดพลาดเชิงเทคนิคของไฟล์ 3D ต้นทางที่ไม่ได้มาตรฐานด้วยตนเอง เพื่อประหยัดเวลาส่งกลับไปแก้ และลงมือ Compose จัดหน้าเลย์เอาต์กำหนดทิศทางมุมกล้อง เพื่อให้แอนิเมเตอร์นำไปใส่คีย์เฟรมขยับตัวละคร (Animate) ได้อย่างราบรื่น"
      }
    ],
    "outcomes": [
      {
        "big": "A Grade",
        "label": "Academic Achievement",
        "t": "โครงงานได้รับการประเมินระดับเกรด A ความสำเร็จด้านเนื้อเรื่องดรามาเชิงจิตวิทยาและการควบคุม 3D Animation Pipeline ได้อย่างสมบูรณ์แบบ"
      },
      {
        "big": "12-Person",
        "label": "Agile Team Leadership",
        "t": "ประสบความสำเร็จในการบริหารทีมงานขนาดใหญ่ ควบคุมเดดไลน์หน้าที่การรับผิดชอบ (Milestones Tracking) และแก้ไขวิกฤตไฟล์โมเดลล่าช้า (Crisis Management) ได้อย่างเรียบร้อยภายใน 3 เดือน"
      }
    ],
    "challengeList": [
      {
        "h": "Resource Overload & Time Management",
        "t": "ในภาวการณ์ที่ผมแบกรับหน้าที่บริหารโครงงานหลักพร้อมกันถึง 2 เรื่อง ควบคู่กับการดูแลโปรเจกต์รายวิชาอื่นด้วยในเวลาเดียวกัน แต่การกระจายและจัดสรรเวลาการสื่อสารทีมงานกระจายงานสมาชิกให้ตรงกับความสามารถและส่งมอบงานได้ตามเดดไลน์ภายใน 3 เดือน"
      },
      {
        "h": "Technical Asset Bottleneck (ปัญหาในเชิงเทคนิค)",
        "t": "ได้รับไฟล์โมเดลตัวละคร 3D (3D Models) จากส่วนกลางที่พื้นผิว Mesh ไม่เรียบร้อย ส่งผลให้ขั้นตอนการทำ Rigging และจัดโครงกระดูกเพื่อใส่การเคลื่อนไหว (Character Animation) ทำได้ยาก รวมทั้งต้องแก้สีเฉดสี (Overhead Time) ในกระบวนการวางองค์ประกอบฉาก"
      }
    ],
    "roleList": [
      {
        "h": "Producer & Project Manager",
        "t": "ควบคุมกระบวนการผลิตภาพรวม (3D Animation Pipeline), บริหารตารางเวลา, คุมเดดไลน์และเป็นประธานนำประชุมทีมงานขนาดใหญ่ 12 คน"
      },
      {
        "h": "3D Character Animator",
        "t": "ควบคุมคีย์เฟรมการเคลื่อนไหว (3D Character Animation) ของตัวละครทั้งหมดในเรื่อง และทำหน้าที่จัดวางองค์ประกอบฉาก (Scene Layout Composition) ด้วยตนเอง"
      }
    ],
    "sortIndex": 16,
    "hero": {
      "gradient": [
        "#000000",
        "#080364",
        "#6563A1"
      ],
      "gradientType": "linear",
      "gradientAngle": "180deg",
      "ink": "light",
      "images": [
        {
          "file": "01-hero.png"
        }
      ],
      "sponsors": false
    },
    "detailLayout": {
      "productionFlow": [
        {
          "files": [
            "02.png",
            "03.png",
            "04.png",
            "05.png"
          ],
          "perRow": 4,
          "caption": "ภาพการจัดวางองค์ประกอบและแอนิเมทใน Blender"
        },
        {
          "files": [
            "06.png",
            "07.png",
            "08.png",
            "09.png"
          ],
          "perRow": 4,
          "caption": "ภาพตัวอย่างผลงานจริงฉบับเสร็จไฟนอล",
          "link": {
            "label": "View Private Screening",
            "url": "https://drive.google.com/file/d/18wSJq7upFOPWEjkDcgGKqKCmy2CkV2gj/view?usp=drive_link"
          }
        }
      ],
      "outcome": {
        "images": [
          "10.png"
        ],
        "position": "before",
        "caption": "ภาพสัมฤทธิบัตรการผลิตแอนิเมชัน 3 มิติ ระดับเหรียญทอง",
        "imgHeight": 440
      }
    }
  },
  {
    "id": "stardust-wish",
    "index": 18,
    "group": "media",
    "title": "Multimedia Project",
    "subtitle": "Multimedia Project — Emotion-Driven 2D Animation Short Film",
    "tagline": "Intellectual Property Pivot: Translating an Award-Winning Mental Health Concept into an Emotion-Driven 2D Animation Short Film",
    "year": "2024",
    "role": "Creative Director / Concept Artist",
    "award": "ผลงานระดับเกรด A — มหาวิทยาลัยเทคโนโลยีสุรนารี",
    "featured": false,
    "featuredCaption": "",
    "blurb": "2D Animation เรื่อง Stardust Wish การเดินทางข้ามจักรวาลของเหล่าเศษฝุ่นดวงดาวเพื่อกลับมาเป็นดาวฤกษ์อีกครั้ง",
    "thumb": "",
    "skills": [
      "2D Animation Production",
      "Creative Direction",
      "Concept Art & Asset Design"
    ],
    "meta": {
      "Duration": "1.5 Months (กรอบเวลาจำกัด)",
      "Team Size": "7 Persons (รับหน้าที่เป็น Creative Director / Concept Artist)",
      "Design Tools": "Adobe Photoshop (วาดภาพประกอบ) และ Adobe Animate (งานแอนิเมชันเคลื่อนไหว)",
      "Target Audience": "นักฟัง นักคิดนวลและกลุ่มผู้ใช้ที่สนใจสื่อฮีลใจฮีลใจ / จิตวิทยา"
    },
    "challenge": "Production Resource Bottleneck (ปัญหาการผลิต): ด้วยกรอบเวลาการผลิตที่จำกัดเพียง 1.5 เดือน (ประมาณเดือนครึ่ง) พบว่านักวาดหลักในทีมผลิตชิ้นงานภาพไม่ทันตามกำหนด (Asset Production Delay) ผมจึงตัดสินใจสวมบทบาทลงมือวาดและผลิตชิ้นงานหลักในเรื่องเองทั้งหมดเพื่อกอบกู้สถานการณ์วิกฤต · Pacing & Timing Constraint (ความกดดันเชิงโครงสร้าง): เนื้อเรื่องต้นฉบับมีความยาวเกินกว่าเกณฑ์ที่กำหนดไว้ จำเป็นต้องบริหารจัดการหด/ตัดทอนเวลาบางฉาก (Time Compressing) โดยยังต้องคงลำดับเหตุการณ์ตามบทให้ครบถ้วน",
    "role_detail": "Creative Director & Storyteller: ดูแลภาพรวมคุณภาพงาน (Overall Quality Control) คิดเส้นเรื่อง แต่งเนื้อเรื่อง และวาง Storyboarding · Concept & Asset Artist: ออกแบบและวาดภาพประกอบวัตถุและฉากหลังในอวกาศด้วยโปรแกรม Photoshop 100% (ยานอวกาศ, ดาวเคราะห์ 4 ดวง, อุกกาบาต และหลุมดำ) เพื่อกอบกู้สถานการณ์ให้ทีมแอนิเมเตอร์นำไปสร้างต่อได้ทัน",
    "research": [],
    "solution": [
      {
        "h": "Narrative & Character Adaptation",
        "t": "นำลอจิกและแนวคิดจากโปรเจกต์ระบบดูแลสุขภาพจิต (ที่ได้รับรางวัลชมเชย SUT Startup Camp) มาดัดแปลงต่อยอดเล่าใหม่แบบ Metaphorical Storytelling ผ่านตัวละครเศษฝุ่นอวกาศ 3 ตน กำหนดให้การระเบิดของดาวฤกษ์แทนภาวะจิตใจที่แตกสลาย และการเดินทางข้ามจักรวาลเปรียบเสมือนกระบวนการฮีลใจกลับมาเป็นดาวฤกษ์ (Forlorn Star)"
      },
      {
        "h": "Crisis-Solving Visual Asset Production (การกอบกู้สถานการณ์ด้วยตนเอง)",
        "t": "เมื่อเจอปัญหางานผลิตล่าช้า ผมสวมบทบาทเป็นผู้ผลิตชิ้นงานภาพ (Asset Production Bottleneck) ผลิตชิ้นงานวาดออกแบบด้วยตนเองผ่านโปรแกรม Photoshop 100% ให้เสร็จทันเวลา เพื่อส่งไม้ต่อให้ทีมแอนิเมเตอร์นำไปสร้าง Keyframe ใน Adobe Animate"
      },
      {
        "h": "Time Compressing & Audio Pacing (บีบอัดเวลาและคุมโทน)",
        "t": "วางเลย์เอาต์ตัดทอนช่องไฟบางฉากและควบคุมความหน่วงระหว่างเฟรม (Kinetic Motion) พร้อมซิงค์เสียงพากย์ (Audio) ให้เข้ากับภาพแบบวินาทีต่อวินาที"
      }
    ],
    "outcomes": [
      {
        "big": "A Grade",
        "label": "Academic Achievement",
        "t": "โครงงานได้รับการประเมินระดับเกรด A ความสำเร็จด้านเนื้อเรื่องเชิงจิตวิทยาและการสร้างสรรค์ Concept Art"
      },
      {
        "big": "7-Person",
        "label": "Agile Team Leadership",
        "t": "บริหารทีมงาน 7 คนในภาวะวิกฤต (Crisis Management) สลับสับเปลี่ยนหน้าที่ลงไปช่วยผลิตกราฟิกที่ล่าช้าจนสำเร็จภายใน 1.5 เดือน"
      }
    ],
    "challengeList": [
      {
        "h": "Production Resource Bottleneck (ปัญหาการผลิต)",
        "t": "ด้วยกรอบเวลาการผลิตที่จำกัดเพียง 1.5 เดือน (ประมาณเดือนครึ่ง) พบว่านักวาดหลักในทีมผลิตชิ้นงานภาพไม่ทันตามกำหนด (Asset Production Delay) ผมจึงตัดสินใจสวมบทบาทลงมือวาดและผลิตชิ้นงานหลักในเรื่องเองทั้งหมดเพื่อกอบกู้สถานการณ์วิกฤต"
      },
      {
        "h": "Pacing & Timing Constraint (ความกดดันเชิงโครงสร้าง)",
        "t": "เนื้อเรื่องต้นฉบับมีความยาวเกินกว่าเกณฑ์ที่กำหนดไว้ จำเป็นต้องบริหารจัดการหด/ตัดทอนเวลาบางฉาก (Time Compressing) โดยยังต้องคงลำดับเหตุการณ์ตามบทให้ครบถ้วน"
      }
    ],
    "roleList": [
      {
        "h": "Creative Director & Storyteller",
        "t": "ดูแลภาพรวมคุณภาพงาน (Overall Quality Control) คิดเส้นเรื่อง แต่งเนื้อเรื่อง และวาง Storyboarding"
      },
      {
        "h": "Concept & Asset Artist",
        "t": "ออกแบบและวาดภาพประกอบวัตถุและฉากหลังในอวกาศด้วยโปรแกรม Photoshop 100% (ยานอวกาศ, ดาวเคราะห์ 4 ดวง, อุกกาบาต และหลุมดำ) เพื่อกอบกู้สถานการณ์ให้ทีมแอนิเมเตอร์นำไปสร้างต่อได้ทัน"
      }
    ],
    "sortIndex": 17,
    "hero": {
      "gradient": [
        "#000000",
        "#330364",
        "#8061A1"
      ],
      "gradientType": "linear",
      "gradientAngle": "180deg",
      "ink": "light",
      "images": [
        {
          "file": "01-hero.png"
        },
        {
          "file": "02-hero.png"
        }
      ],
      "sponsors": false,
      "heroHeight": 250
    },
    "solutionLabelOverride": "DESIGN SOLUTION: Multi-Dimensional Execution",
    "detailLayout": {
      "productionFlow": [
        {
          "files": [
            "03.png",
            "04.png",
            "05.png",
            "06.png"
          ],
          "perRow": 4,
          "caption": "ภาพการออกแบบดาวฤกษ์ทั้ง 4 ดวง"
        },
        {
          "files": [
            "07.png",
            "08.png",
            "09.png"
          ],
          "perRow": 3,
          "caption": "ภาพการออกแบบดาวฤกษ์ในต้นเรื่อง, หลุมดำ และอุกกาบาต"
        },
        {
          "files": [
            "10.png"
          ],
          "caption": "ภาพการออกแบบ UFO",
          "height": 360
        },
        {
          "files": [
            "11.png",
            "12.png",
            "13.png",
            "14.png"
          ],
          "perRow": 4,
          "caption": "ภาพตัวอย่างผลงานจริงฉบับเสร็จไฟนอล",
          "link": {
            "label": "Watch Full Animation",
            "url": "https://youtu.be/T4cDhJt4ZgA?si=F6UFa_V_hSssYh6d"
          }
        }
      ],
      "outcome": {
        "images": [
          "15.png"
        ],
        "position": "before",
        "caption": "ภาพสัมฤทธิบัตรการผลิตสื่อประสมและแอนิเมชัน ระดับเหรียญทอง",
        "imgHeight": 440
      }
    }
  },
  {
    "id": "transmedia",
    "index": 19,
    "group": "media",
    "title": "Transmedia Project",
    "subtitle": "Vibrant in Monochrome",
    "tagline": "Navigating the Mental Landscape: A Transmedia Implementation across Short Film, Teaser, and Podcast to Reflect Depression through Psychology and Music",
    "year": "2024",
    "role": "Lead Videographer & Colorist / Podcast Creator",
    "award": "ผลงานระดับเกรด A — มหาวิทยาลัยเทคโนโลยีสุรนารี",
    "featured": false,
    "featuredCaption": "",
    "blurb": "Vibrant in Monochrome ถ่ายทอดการข้ามพ้นโลกสีเทาผ่านจิตวิทยาและดนตรี ในรูปแบบ Podcast, Short Film และ Teaser",
    "thumb": "",
    "skills": [
      "Transmedia Storytelling",
      "Video & Color Editing",
      "Motion Graphics"
    ],
    "meta": {
      "Duration": "3 Months (Full Term Project)",
      "Team Size": "8 Persons for Film / Sole Creator for Podcast Ep.1",
      "Design Tools": "Adobe Premiere Pro, After Effects, Adobe Audition",
      "Target Audience": "นักศึกษาชั้นปีที่ 2–4 (กลุ่มหลัก) และบุคคลทั่วไป (กลุ่มรอง)"
    },
    "challenge": "Multi-Platform Continuity: ความท้าทายในการควบคุมทิศทางอารมณ์และเนื้อหา (Content & Mood Consistency) ให้คงอยู่ภายใต้ธีม \"Vibrant in Monochrome\" เดียวกันอย่างราบรื่น แม้จะถูกกระจายไปนำเสนอผ่านรูปแบบสื่อที่ต่างประเภทกันอย่างสิ้นเชิง ทั้งภาพยนตร์สั้นและพอดแคสต์เสียง · Psychological & Visual Pivot: การถ่ายทอดประเด็นละเอียดอ่อนอย่าง \"โรคซึมเศร้า\" และ \"โลกสีเทา\" ออกมาเป็นภาพเชิงสัญลักษณ์ ท้าทายในขั้นตอนเกลี่ยสี (Color Grading) ที่ต้องคุมโทนภาพช่วงแรกให้ซีดจางสะท้อนความรู้สึกซ้ำซาก และค่อย ๆ เร่งความอิ่มตัวของสี (Saturation) ให้สดใสขึ้นตามปฏิสัมพันธ์และการเปลี่ยนแปลงของตัวละคร",
    "role_detail": "Lead Videographer & Colorist (Short Film & Teaser): รับหน้าที่เป็นช่างภาพตากล้องหลักในการถ่ายทำ และรับผิดชอบขั้นตอน Post-production ในการตัดต่อและเกลี่ยสี (Color Grading) เพื่อสื่อสารอารมณ์โลกสีเทาและสีสันที่ฟื้นคืน · Sole Podcast Creator (Episode 1): รับหน้าที่แบบ End-to-End คนเดียว 100% ตั้งแต่วางโครงสร้างเนื้อหา เขียนบท ลงเสียงอัดเสียง และตัดต่อภาพขยับประกอบรายการ · Intro Motion Animator (All Podcast Episodes): นำภาพวาดลายเส้นของเพื่อนในทีมมาพัฒนาต่อยอดเป็นกราฟิกเคลื่อนไหว (Motion Graphics) เพื่อใช้เป็นคลิปเปิดรายการ (Intro) ของทุก EP",
    "research": [],
    "solution": [
      {
        "h": "สื่อที่ 1 & 2: Short Film & Teaser (ดนตรี ปฏิสัมพันธ์ และการเปลี่ยนแปลง)",
        "t": "",
        "subs": [
          {
            "t": "Short Film Storytelling: เล่าเรื่องราวของอดีตนักกีตาร์ที่ประสบอุบัติเหตุจนต้องทิ้งความฝัน ทำให้โลกกลายเป็น \"โลกสีเทา\" จนกระทั่งได้พบกับหญิงสาวที่มีพลังใจสดใสและรักดนตรี ปฏิสัมพันธ์นี้ช่วยเติมสีสันและทำให้เขาฟื้นคืนคุณค่าในสิ่งที่รักอีกครั้ง"
          },
          {
            "t": "Teaser Technical Cue: ออกแบบโครงสร้าง Teaser ให้กระชับและกระตุ้นความรู้สึก (Emotional Hook) เปิดด้วยฉากเล่นดนตรี ➔ อุบัติเหตุ ➔ การตื่นขึ้นมาสบตากับความว่างเปล่า ➔ จบด้วยจอภาพดำและเสียงดนตรีเพื่อทิ้งปริศนาให้ติดตาม"
          },
          {
            "t": "Color Grading & Audio: ใช้ Premiere Pro ในการคุมโทนสีช่วงแรกให้ซีดจาง (Monochrome/Desaturated) เพื่อสะท้อนภาวะจิตใจเฉื่อยชา และค่อย ๆ ปรับเร่งให้สีสันอิ่มตัวสดใสขึ้นเมื่อตัวละครเริ่มเกิดความเปลี่ยนแปลง พร้อมใช้ Adobe Audition ขัดเกลาเสียงดนตรีประกอบให้สมบูรณ์"
          }
        ]
      },
      {
        "h": "สื่อที่ 3: Podcast EP.1 — \"โลกสีเทา ที่ใครบางคนอาจเคยพบเจอ\"",
        "t": "",
        "imagesBefore": [
          "08.png",
          "09.png"
        ],
        "imagesCaption": "ภาพ Intro Podcast และภาพประกอบใน Podcast",
        "subs": [
          {
            "t": "Solo Execution: รับผิดชอบผลิต EP.1 ด้วยตัวเองทั้งหมด โดยหยิบนิยามของโลกสีเทาในมุมมองของผู้จัดรายการและประสบการณ์ส่วนตัวที่เคยขาดเป้าหมายมาถ่ายทอดแบบย่อยง่าย สื่อสารตรงไปตรงมาเพื่อสร้างความเข้าใจในผู้ป่วยโรคซึมเศร้า"
          },
          {
            "t": "Audio & Motion Production: ใช้วิธีอัดเสียงและคลีนเสียงรบกวนผ่าน Adobe Audition พร้อมสร้าง Visual Asset โดยนำภาพวาดลายเส้นจากเพื่อนร่วมทีมมาเปลี่ยนเป็นภาพเคลื่อนไหว (Motion Graphics) ด้วยโปรแกรม After Effects เพื่อทำคลิป Intro ทุก EP ช่วยเพิ่มความน่าติดตามและยกระดับมูลค่าของแบรนด์พอดแคสต์"
          }
        ]
      }
    ],
    "outcomes": [
      {
        "big": "A Grade",
        "label": "Academic Achievement",
        "t": "โครงงานได้รับคะแนนประเมินในระดับเกรด A จากคณะกรรมการ ยืนยันถึงความสำเร็จในการประยุกต์ใช้จิตวิทยา Story Telling และทักษะโปรดักชันขั้นสูง"
      },
      {
        "big": "5-Episode",
        "label": "Transmedia Architecture",
        "t": "ความสำเร็จในการวางโครงสร้างระบบพอดแคสต์ร่วมกับทีมรวม 5 ตอน โดยสามารถคุมธีม Intro Motion กราฟิกเคลื่อนไหวให้เป็นอันหนึ่งอันเดียวกันได้ทุกตอน"
      }
    ],
    "challengeList": [
      {
        "h": "Multi-Platform Continuity",
        "t": "ความท้าทายในการควบคุมทิศทางอารมณ์และเนื้อหา (Content & Mood Consistency) ให้คงอยู่ภายใต้ธีม \"Vibrant in Monochrome\" เดียวกันอย่างราบรื่น แม้จะถูกกระจายไปนำเสนอผ่านรูปแบบสื่อที่ต่างประเภทกันอย่างสิ้นเชิง ทั้งภาพยนตร์สั้นและพอดแคสต์เสียง"
      },
      {
        "h": "Psychological & Visual Pivot",
        "t": "การถ่ายทอดประเด็นละเอียดอ่อนอย่าง \"โรคซึมเศร้า\" และ \"โลกสีเทา\" ออกมาเป็นภาพเชิงสัญลักษณ์ ท้าทายในขั้นตอนเกลี่ยสี (Color Grading) ที่ต้องคุมโทนภาพช่วงแรกให้ซีดจางสะท้อนความรู้สึกซ้ำซาก และค่อย ๆ เร่งความอิ่มตัวของสี (Saturation) ให้สดใสขึ้นตามปฏิสัมพันธ์และการเปลี่ยนแปลงของตัวละคร"
      }
    ],
    "roleList": [
      {
        "h": "Lead Videographer & Colorist (Short Film & Teaser)",
        "t": "รับหน้าที่เป็นช่างภาพตากล้องหลักในการถ่ายทำ และรับผิดชอบขั้นตอน Post-production ในการตัดต่อและเกลี่ยสี (Color Grading) เพื่อสื่อสารอารมณ์โลกสีเทาและสีสันที่ฟื้นคืน"
      },
      {
        "h": "Sole Podcast Creator (Episode 1)",
        "t": "รับหน้าที่แบบ End-to-End คนเดียว 100% ตั้งแต่วางโครงสร้างเนื้อหา เขียนบท ลงเสียงอัดเสียง และตัดต่อภาพขยับประกอบรายการ"
      },
      {
        "h": "Intro Motion Animator (All Podcast Episodes)",
        "t": "นำภาพวาดลายเส้นของเพื่อนในทีมมาพัฒนาต่อยอดเป็นกราฟิกเคลื่อนไหว (Motion Graphics) เพื่อใช้เป็นคลิปเปิดรายการ (Intro) ของทุก EP"
      }
    ],
    "sortIndex": 18,
    "hero": {
      "gradient": [
        "#F8E6AC",
        "#BB9261",
        "#766A5F"
      ],
      "gradientType": "radial",
      "gradientCenter": "50% 100%",
      "ink": "dark",
      "images": [
        {
          "file": "01-hero.png",
          "bare": true
        }
      ],
      "imagePosition": "side",
      "sponsors": false
    },
    "solutionLabelOverride": "DESIGN SOLUTION: Multi-Dimensional Execution",
    "detailLayout": {
      "productionFlow": [
        {
          "files": [
            "02.png",
            "03.png"
          ],
          "perRow": 2,
          "caption": "ภาพกองถ่ายภาพยนตร์สั้นเรื่อง “ท่วง...นองไร้สี”"
        },
        {
          "files": [
            "04.png",
            "05.png",
            "06.png",
            "07.png"
          ],
          "perRow": 4,
          "caption": "ภาพตัวอย่างผลงานจริงฉบับเสร็จไฟนอล",
          "link": {
            "label": "Watch Short Film",
            "url": "https://youtu.be/aoI4tSa8UxQ?si=_d5Sn6gKyii1I925"
          }
        }
      ],
      "outcome": {
        "images": [
          "10.png"
        ],
        "position": "before",
        "caption": "ภาพสัมฤทธิบัตรการผลิตข้ามสื่อ ระดับเหรียญทอง",
        "imgHeight": 440
      }
    }
  },
  {
    "id": "floral-teller",
    "index": 20,
    "group": "media",
    "title": "Visual Message Design Project",
    "subtitle": "Floral Teller Magazine",
    "tagline": "Editorial Direction & Visual Identity: Leading an 8-Person Team to Craft an Emotion-Driven Magazine Inspired by the Untold Stories of Flowers",
    "year": "2024",
    "role": "Creative Team Leader / Art Director",
    "award": "ผลงานระดับเกรด A — มหาวิทยาลัยเทคโนโลยีสุรนารี",
    "featured": false,
    "featuredCaption": "",
    "blurb": "นิตยสาร Floral Teller เชื่อมโยงเรื่องราวผ่านดอกไม้ หัวหน้าทีมดูแลภาพรวมผลงาน",
    "thumb": "",
    "skills": [
      "Editorial Design",
      "Art Direction",
      "Visual Communication"
    ],
    "meta": {
      "Duration": "3 Months (Full Term Project)",
      "Team Size": "8 Persons (My Role: Creative Team Leader / Art Director)",
      "Design Tools": "Adobe InDesign & Adobe Photoshop",
      "Target Audience": "นักเรียน นักศึกษา และกลุ่มผู้บริโภคที่ชอบสไตล์มินิมอล/ตัวการ์ตูนน่ารัก"
    },
    "challenge": "Visual Mismatch: ชิ้นงานภาพถ่ายปกต้นฉบับเป็นสไตล์ Renaissance ยุคเก่าและดาร์ก ขัดกับเนื้อหาเชิงบวกของเพื่อน ๆ ในทีม จึงต้องปรับแต่งโทนภาพใหม่ให้เป็นสไตล์พาสเทลเพื่อสร้างความกลมกลืนเชิงภาพ (Visual Harmony) · System Disunity: สมาชิก 8 คนแยกกันทำส่วนเนื้อหา ทำให้ตรวจพบปัญหาการใช้ฟอนต์ที่หลากหลายจนเล่มขาดความเป็นเอกภาพ ในฐานะผู้นำทีมจึงต้องเข้ามาวางระบบและควบคุมมาตรฐานฟอนต์ (Typography System) ใหม่ทั้งหมด · Field Research: ต้องการขับเคลื่อนเนื้อหาจากข้อมูลจริงตามคอนเซปต์ \"ดอกไม้ทุกดอกมีเรื่องเล่า\" จึงนำทีมลงพื้นที่ภาคสนามเก็บข้อมูลและถ่ายภาพจริง (สวนนงนุช พัทยา และร้านอวบดอกไม้)",
    "role_detail": "Creative Team Leader & Art Director: ดูแลภาพรวมผลงาน (Overall Quality Control) คุมทิศทางศิลป์ (Visual Tone & Mood) และตรวจสอบความสอดคล้องของเนื้อหาของสมาชิกทั้ง 8 คนในเล่ม · Co-Cover Designer & Photographer: ร่วมออกแบบหน้าปกนิตยสาร รับผิดชอบการลงพื้นที่ถ่ายภาพชิ้นงานต้นฉบับและการรีทัช/ปรับแต่งโทนสีภาพทั้งหมดด้วยตนเอง · Character Concept & Co-Ideation: ร่วมวางรากฐานแนวคิดตัวละครนิตยสาร และนำทีมระดมความคิด (Brainstorming) กำหนดคีย์เวิร์ด คำพูด ท่าทาง · Columnist & Layout Designer: ออกแบบ จัดหน้า และเขียนเนื้อหาใน 2 คอลัมน์หลัก ได้แก่ \"มนต์เสน่ห์แห่งสวน\" และ \"รังสรรค์บรรยากาศ\"",
    "research": [
      {
        "h": "Fieldwork 1: สวนนงนุช พัทยา (Visual Asset & Trend Scouting)",
        "t": "ลงพื้นที่จริงเพื่อบันทึกภาพถ่ายทัศนียภาพ และศึกษาการจัดภูมิทัศน์ จนพบ Insights ว่ามีการนำ \"ดอกแพงพวย\" (Madagascar Periwinkle) มาใช้ตกแต่งพื้นที่ในปริมาณมาก จึงนำเรื่องราว เทคนิค และไอเดียการจัดวางนี้มาสอดแทรกในคอลัมน์เพื่อตอบโจทย์คอนเซปต์หลักของนิตยสาร"
      },
      {
        "h": "Fieldwork 2: ร้านอวบดอกไม้ (Stakeholder Interview)",
        "t": "สัมภาษณ์เชิงลึกผู้ประกอบการร้านค้าดอกไม้เกี่ยวกับลักษณะการจัดการร้าน พฤติกรรมการซื้อของผู้บริโภค รวมถึงเก็บข้อมูลของ \"ดอกมัม\" (Chrysanthemum) ซึ่งเป็นดอกไม้ที่ได้รับความนิยมสูงสุดและถูกนำไปใช้ในงานหลากหลายประเภท (ช่อดอกไม้, พวงหรีด, งานอีเวนต์)"
      }
    ],
    "solution": [
      {
        "h": "Cover Art Style Pivot (ความท้าทายในการปรับ Mood & Tone หน้าปก)",
        "t": "",
        "subs": [
          {
            "t": "The Challenge: ชิ้นงานภาพถ่ายต้นฉบับให้ความรู้สึกแบบ Renaissance Art (มีความคลาสสิก ดาร์ก และดูเป็นศิลปะยุคเก่า) ซึ่งขัดแย้งกับเนื้อหาภายในเล่มของเพื่อน ๆ ในทีมที่เป็นโทนสว่างและสดใส"
          },
          {
            "t": "The Solution: ดำเนินการทำ Photo Manipulation & Retouching ผ่านโปรแกรม Photoshop ปรับเปลี่ยนทิศทางแสงและคู่สีจากความคลาสสิกยุคเก่า สู่โทนสีพาสเทล (Pastel & Vibrant) ที่มีความมินิมอลและน่ารัก เพื่อสร้าง Visual Harmony (ความเข้ากันทางสายตา) ให้หน้าปกทำหน้าที่เป็นประตูบานแรกที่สะท้อนโทนภาพรวมของนิตยสารได้อย่างถูกต้อง"
          }
        ]
      },
      {
        "h": "Editorial Layout & Grid System (การจัดหน้าคอลัมน์)",
        "t": "Grid System & Readability: ใช้โปรแกรม InDesign ในการวางโครงสร้าง Grid เพื่อจัดระเบียบเนื้อหา ข้อความ และภาพถ่ายที่ได้จากการลงพื้นที่จริง ในคอลัมน์ \"มนต์เสน่ห์แห่งสวน\" และ \"รังสรรค์บรรยากาศ\" ให้มีความเป็นระเบียบ สวยงาม และลื่นไหลในการกวาดสายตาอ่าน",
        "imagesAfterList": [
          {
            "file": "03.png",
            "caption": "ภาพการออกแบบคอลัมน์มนต์เสน่ห์แห่งสวน (1)"
          },
          {
            "file": "04.png",
            "caption": "ภาพการออกแบบคอลัมน์มนต์เสน่ห์แห่งสวน (2)"
          },
          {
            "file": "05.png",
            "caption": "ภาพการออกแบบคอลัมน์รังสรรค์บรรยากาศ"
          }
        ]
      },
      {
        "h": "Collaborative Concept Development (การร่วมวางแนวคิดตัวละครและสติกเกอร์)",
        "t": "",
        "subs": [
          {
            "t": "Character Concept: ร่วมกำหนดทิศทางตัวละครให้มีความน่ารัก เข้าถึงง่าย โดยดึงเอกลักษณ์เด่นของดอกไม้แต่ละชนิดมาประยุกต์ใช้เพื่อตอบโจทย์คอนเซปต์ \"เล่าเรื่องจากดอกไม้\""
          },
          {
            "t": "Co-Creation & Brainstorming: นำทีมประสานงานร่วมกับเพื่อน ๆ ในรูปแบบ Co-creation ช่วยกันคิดคำ คีย์เวิร์ด และดีไซน์ท่าทางของตัวละครให้เชื่อมโยงกับอารมณ์และสถานการณ์ต่าง ๆ ในชีวิตประจำวันอย่างเหมาะสม เพื่อให้สอดคล้องกับพฤติกรรมการใช้งานจริงของกลุ่มเป้าหมายนักเรียนนักศึกษา"
          }
        ],
        "imagesAfterList": [
          {
            "file": "06.png",
            "caption": "ภาพการออกแบบชุดสติ๊กเกอร์ไลน์"
          }
        ]
      }
    ],
    "outcomes": [
      {
        "big": "A Grade",
        "label": "Academic Achievement",
        "t": "ผลงานได้รับคะแนนประเมินในระดับดีเยี่ยม (Grade A) ยืนยันถึงคุณภาพงานดีไซน์ กระบวนการค้นหาข้อมูล และการบริหารจัดการรูปเล่มที่มีประสิทธิภาพ"
      },
      {
        "big": "8-Person",
        "label": "Cross-Functional Leadership",
        "t": "ความสำเร็จในการทำหน้าที่เป็นหัวหน้าทีม คุมทิศทางศิลป์และประสานงานร่วมกับดีไซเนอร์รวม 8 คน จนสามารถส่งมอบรูปเล่มฉบับเต็มได้อย่างสมบูรณ์"
      },
      {
        "big": "100%",
        "label": "Authentic Production (Pure Skill)",
        "t": "ชิ้นงานทั้งหมดผ่านกระบวนการลงพื้นที่ถ่ายภาพ จัดแสง และรีทัชด้วยฝีมือตนเอง 100% โดยไม่พึ่งพาเครื่องมือ AI สะท้อนทักษะการใช้ Photoshop และ InDesign ขั้นสูง"
      }
    ],
    "challengeList": [
      {
        "h": "Visual Mismatch",
        "t": "ชิ้นงานภาพถ่ายปกต้นฉบับเป็นสไตล์ Renaissance ยุคเก่าและดาร์ก ขัดกับเนื้อหาเชิงบวกของเพื่อน ๆ ในทีม จึงต้องปรับแต่งโทนภาพใหม่ให้เป็นสไตล์พาสเทลเพื่อสร้างความกลมกลืนเชิงภาพ (Visual Harmony)"
      },
      {
        "h": "System Disunity",
        "t": "สมาชิก 8 คนแยกกันทำส่วนเนื้อหา ทำให้ตรวจพบปัญหาการใช้ฟอนต์ที่หลากหลายจนเล่มขาดความเป็นเอกภาพ ในฐานะผู้นำทีมจึงต้องเข้ามาวางระบบและควบคุมมาตรฐานฟอนต์ (Typography System) ใหม่ทั้งหมด"
      },
      {
        "h": "Field Research",
        "t": "ต้องการขับเคลื่อนเนื้อหาจากข้อมูลจริงตามคอนเซปต์ \"ดอกไม้ทุกดอกมีเรื่องเล่า\" จึงนำทีมลงพื้นที่ภาคสนามเก็บข้อมูลและถ่ายภาพจริง (สวนนงนุช พัทยา และร้านอวบดอกไม้)"
      }
    ],
    "roleList": [
      {
        "h": "Creative Team Leader & Art Director",
        "t": "ดูแลภาพรวมผลงาน (Overall Quality Control) คุมทิศทางศิลป์ (Visual Tone & Mood) และตรวจสอบความสอดคล้องของเนื้อหาของสมาชิกทั้ง 8 คนในเล่ม"
      },
      {
        "h": "Co-Cover Designer & Photographer",
        "t": "ร่วมออกแบบหน้าปกนิตยสาร รับผิดชอบการลงพื้นที่ถ่ายภาพชิ้นงานต้นฉบับและการรีทัช/ปรับแต่งโทนสีภาพทั้งหมดด้วยตนเอง"
      },
      {
        "h": "Character Concept & Co-Ideation",
        "t": "ร่วมวางรากฐานแนวคิดตัวละครนิตยสาร และนำทีมระดมความคิด (Brainstorming) กำหนดคีย์เวิร์ด คำพูด ท่าทาง"
      },
      {
        "h": "Columnist & Layout Designer",
        "t": "ออกแบบ จัดหน้า และเขียนเนื้อหาใน 2 คอลัมน์หลัก ได้แก่ \"มนต์เสน่ห์แห่งสวน\" และ \"รังสรรค์บรรยากาศ\""
      }
    ],
    "sortIndex": 19,
    "hero": {
      "gradient": [
        "#FDE8FF",
        "#FDA1FF",
        "#ADE1FF"
      ],
      "gradientType": "radial",
      "gradientCenter": "50% 100%",
      "ink": "dark",
      "images": [
        {
          "file": "01-hero.png",
          "bare": true
        }
      ],
      "imagePosition": "side",
      "sponsors": false,
      "links": [
        {
          "label": "Link to Full PDF",
          "url": "https://drive.google.com/file/d/1nyWPloW00DpUcFFKe3kCvaFccGYhHWUs/view?usp=drive_link",
          "type": "pdf"
        }
      ]
    },
    "solutionLabelOverride": "DESIGN SOLUTION: Style Pivot & Editorial Excellence",
    "detailLayout": {
      "solutionImages": [
        {
          "files": [
            "02.png"
          ],
          "caption": "ภาพหน้าปกนิตยสาร ก่อน-หลัง การปรับปรุงแก้ไข",
          "height": 380
        }
      ],
      "outcome": {
        "images": [
          "07.png"
        ],
        "position": "before",
        "caption": "ภาพสัมฤทธิบัตรการออกแบบทัศนสาร ระดับเหรียญทอง",
        "imgHeight": 440
      }
    },
    "extraSection": {
      "title": "FEEDBACK & ITERATION: Typography Standardization",
      "steps": [
        {
          "h": "Feedback Received",
          "t": "ในพาร์ทการออกแบบเลย์เอาต์และภาพถ่ายผ่านเกณฑ์การประเมินโดยไม่มีการสั่งแก้ไขในส่วนกราฟิก แต่ในฐานะหัวหน้าทีม ผมได้ตรวจพบปัญหาเรื่อง Inconsistent Typography (ความไม่สม่ำเสมอของฟอนต์) เนื่องจากสมาชิกในทีมแยกกันทำส่วนเนื้อหา ทำให้มีการใช้ Font Family ที่หลากหลายจนขาดความเป็นเอกภาพ (Brand Identity) ของตัวนิตยสาร"
        },
        {
          "h": "The Iteration (การแก้ไขปัญหาโครงสร้าง)",
          "t": "ผมได้ดำเนินการจัดทำข้อตกลงและวางระบบ Typography System ใหม่ให้กับทีม โดยกำหนดให้ทุกคนเปลี่ยนมาใช้ฟอนต์เนื้อหา (Body Text) ในรูปแบบเดียวกัน ขนาดเดียวกัน และจัดวาง Hierarchy ของหัวข้อให้เป็นมาตรฐานสากล ส่งผลให้นิตยสารรูปเล่มฉบับเต็มมีความลื่นไหลเป็นมืออาชีพเสมือนถูกผลิตออกจากสำนักพิมพ์เดียวกัน"
        }
      ]
    }
  },
  {
    "id": "sut-ams",
    "index": 0,
    "sortIndex": -1,
    "group": "uxui",
    "title": "SUT-AMS",
    "subtitle": "ระบบบริหารจัดการครุภัณฑ์ส่วนกิจการนักศึกษา มทส.",
    "tagline": "Dual-Viewport Asset Management: Leading a 6-Person Team to Digitize Inventory Auditing for 8 Divisions & Thousands of Assets",
    "year": "2025",
    "role": "Project Manager & UX Strategist",
    "award": "",
    "featured": false,
    "featuredCaption": "",
    "blurb": "ระบบดิจิทัลบริหารครุภัณฑ์ 2 ฝั่ง แทนกระดาษ/Excel หัวหน้าทีม 6 คน ออกแบบ Hybrid Search + QR",
    "thumb": "",
    "skills": [
      "Product Management",
      "UX Strategy",
      "Dual-Viewport System",
      "Data-Driven Design"
    ],
    "hideMeta": false,
    "meta": {
      "Duration": "3 Months (Full Term Project)",
      "Team Scope": "6 Members (1 PM | 2 UX/UI | 3 Developers)",
      "My Role": "Project Manager, Stakeholder Interview & UX Direction",
      "Tech Stack": "React / React Native · MySQL (Cloud) via Prisma ORM"
    },
    "hero": {
      "gradient": [
        "#EFDFFD",
        "#FFFFFF"
      ],
      "gradientType": "linear",
      "gradientAngle": "180deg",
      "ink": "dark",
      "images": [
        {
          "file": "01-hero.png",
          "bare": true
        }
      ],
      "imagePosition": "side",
      "sponsors": false
    },
    "challengeList": [
      {
        "h": "Analog Auditing Bottleneck (มุมมองเจ้าหน้าที่)",
        "t": "การตรวจนับครุภัณฑ์ประจำปีของ 8 หน่วยงานย่อยยังใช้กระดาษและไฟล์ Excel เดินสำรวจทีละชิ้น ฐานข้อมูลเดิมมีแค่เลขและชื่อครุภัณฑ์ ไม่ระบุตำแหน่งล่าสุด (ของย้ายข้ามหน่วยงานตลอด) และ QR Code เดิมสแกนแล้วขึ้นแค่ตัวเลขดิบ ไม่เชื่อมฐานข้อมูล ทำให้บันทึกคลาดเคลื่อนและออกรายงานยุ่งยาก"
      },
      {
        "h": "Communication Gap (มุมมองนักศึกษา)",
        "t": "นักศึกษา ชมรม และองค์การนักศึกษาที่ต้องยืมครุภัณฑ์ไปจัดกิจกรรม ไม่สามารถเช็คได้ว่าอุปกรณ์อยู่ตึกไหน ห้องใด และพร้อมใช้งานหรือไม่ ต้องเดินเท้ามาสอบถามเจ้าหน้าที่เอง ถ้าของชำรุดหรือมีคนยืมก็เสียเวลาและกระทบการจัดกิจกรรม"
      }
    ],
    "roleList": [
      {
        "h": "Project Manager & Team Lead",
        "t": "ดูแลภาพรวมงานทั้งหมด บริหารทีม 6 คน ประสานงานและสัมภาษณ์เก็บข้อมูลกับเจ้าหน้าที่ส่วนกิจการนักศึกษาตั้งแต่ต้นจนถึง Feedback พัฒนาระบบ และจัดทำวิดีโอสรุปโปรเจกต์"
      },
      {
        "h": "UX Direction & Review",
        "t": "ให้คำแนะนำ ตรวจสอบ และปรับปรุงการออกแบบ UI ของระบบร่วมกับทีม UX/UI 2 คน (Mobile App + Website) เพื่อให้ตอบโจทย์ผู้ใช้จริงทั้ง 2 ฝั่ง"
      }
    ],
    "researchTitle": "RESEARCH & ANALYSIS: Field Insights & Objectives",
    "research": [
      {
        "h": "Pain Points from the Field",
        "t": "จากการลงพื้นที่สัมภาษณ์เจ้าหน้าที่และผู้ใช้จริง พบปัญหาหลักของระบบ analog ปัจจุบัน ดังนี้",
        "items": [
          "ไม่มีการระบุตำแหน่งที่ตั้งครุภัณฑ์ (ของย้ายที่บ่อย) ทำให้ตรวจสอบยากและเสียเวลา",
          "การตรวจสอบยังใช้พิมพ์กระดาษเดินตามหาทีละชิ้นในรอบรายปี เสียเวลามาก",
          "ไม่มีการบันทึกสถานะครุภัณฑ์ (ปกติ / ชำรุด / จำหน่าย)",
          "ค้นหาข้อมูลและออกรายงานยุ่งยาก เพราะยังอยู่ในรูป paper และ Excel",
          "ข้อมูลครุภัณฑ์จำนวนมหาศาล (เก่า+ใหม่) ไม่มีระบบให้เข้าถึง-ค้นหา-จัดการง่าย",
          "นักศึกษาไม่รู้ว่าครุภัณฑ์อยู่ไหนและใช้อะไรได้บ้าง"
        ]
      },
      {
        "h": "Project Objectives",
        "t": "พัฒนา SUT-AMS เข้ามาทดแทนกระดาษและ Excel พร้อมสร้างฐานข้อมูลกลางที่เจ้าหน้าที่อัปเดตสภาพครุภัณฑ์ได้แบบเรียลไทม์ และนักศึกษาสืบค้นสถานะความพร้อมใช้งานได้ด้วยตนเอง"
      }
    ],
    "solutionLabelOverride": "DESIGN SOLUTION: Dual-Viewport System",
    "solution": [
      {
        "h": "Hybrid Asset Search",
        "t": "เปลี่ยนการค้นหาครุภัณฑ์ให้เป็นฟีล \"แอดไลน์\" มีช่อง Input เดียวที่ยืดหยุ่นสูง — ของใหม่ใช้กล้องมือถือสแกน QR เพื่อดึงรหัสมาค้นหาอัตโนมัติ ของเก่าพิมพ์ชื่อหรือเลขค้นหาด้วยมือได้ทันที"
      },
      {
        "h": "Mobile-First Data Routing",
        "t": "ออกแบบ UI/UX ให้เจ้าหน้าที่ใช้งานหน้างานผ่านสมาร์ตโฟนได้คล่องตัว จบในเครื่องเดียว ทั้งสแกน ค้นหาตามห้อง และกดเปลี่ยนสถานะสภาพสิ่งของ"
      },
      {
        "h": "Dual-Viewport Interface",
        "t": "ออกแบบหน้าจอ 2 ฝั่งที่ใช้ฐานข้อมูลก้อนเดียวกันแต่แยกสิทธิ์ชัดเจน — เจ้าหน้าที่อัปเดตข้อมูลหลังบ้านได้ (Admin) ส่วนนักศึกษาส่องดูสถานะหน้าบ้านแบบ Read-Only ได้โดยไม่ต้องล็อกอิน"
      }
    ],
    "detailLayout": {
      "solutionImages": [
        {
          "files": [
            "02.png",
            "03.png",
            "04.png",
            "05.png"
          ],
          "caption": "หน้าจอฝั่งเจ้าหน้าที่ (Admin / Web): Dashboard, ตารางทะเบียนครุภัณฑ์, เพิ่มครุภัณฑ์, ส่งออกรายงาน",
          "height": 260
        },
        {
          "files": [
            "06.png",
            "07.png",
            "08.png",
            "09.png"
          ],
          "caption": "หน้าจอฝั่งผู้ใช้ (User / Mobile App): Dashboard, ตารางทะเบียน, กล้องสแกน QR, สถานที่จัดเก็บ",
          "height": 420
        }
      ]
    },
    "outcomes": [
      {
        "big": "8 Divisions",
        "label": "Unified Digital Registry",
        "t": "เจ้าหน้าที่ทั้ง 8 หน่วยงานย่อยลดเวลาและความซ้ำซ้อนในการเดินสำรวจครุภัณฑ์ประจำปี จัดการการย้ายที่และบันทึกสถานะได้ทันที ข้อมูลถูกจัดเก็บเป็นชุดเดียว ทำสรุปรายงานส่งงานพัสดุกลางได้สะดวก"
      },
      {
        "big": "Self-Service",
        "label": "Student Empowerment",
        "t": "นักศึกษาและชมรมมีช่องทางออนไลน์เช็คสถานะอุปกรณ์ส่วนกลางได้เอง วางแผนจัดกิจกรรมได้สะดวกรวดเร็ว ลดโอกาสยืมของที่ชำรุด และสอดคล้องกับนโยบาย Green University (ลดใช้กระดาษ)"
      }
    ]
  }
];

export const groups = {
  uxui: { label: "UX/UI Design", short: "UX/UI" },
  media: { label: "Creative Media", short: "Media" },
};

export const featuredIds = ["lostory", "sut-ams", "stardust-startup", "dine"];

// ============================================================
// ลำดับผลงาน (คำนวณอัตโนมัติ)
// ============================================================
export const orderedProjects = [...projects].sort(
  (a, b) => (a.sortIndex ?? 999) - (b.sortIndex ?? 999)
);
export const totalProjects = orderedProjects.length;
export function displayIndex(id) {
  const i = orderedProjects.findIndex((p) => p.id === id);
  return i === -1 ? 0 : i + 1;
}
export function neighbors(id) {
  const i = orderedProjects.findIndex((p) => p.id === id);
  if (i === -1) return { prev: null, next: null };
  const n = orderedProjects.length;
  return { prev: orderedProjects[(i - 1 + n) % n], next: orderedProjects[(i + 1) % n] };
}

// Resume / About content — sourced directly from the uploaded resume PDF.

export const profile = {
  name: "Aekapon Yubonsai",
  nickname: "Aek",
  nameTh: "เอกพล ยุบลไสย",
  role: "UX/UI Designer",
  photo: "", // auto-filled from src/assets/profile/ if present
  headline: "Junior UX/UI Designer (Cooperative Education)",
  tagline:
    "มุ่งมั่นที่จะใช้ทักษะ User Research และ Creative Multimedia เพื่อร่วมซัพพอร์ตทีมในการแก้ไขปัญหาและสร้างสรรค์ประสบการณ์ที่ตอบโจทย์ผู้ใช้งาน",
  summary:
    "นักศึกษาที่กำลังมองหาโอกาสในการสหกิจศึกษาเพื่อเรียนรู้และพัฒนาตนเองในสถานการณ์จริง โดยมุ่งหวังที่จะนำความรู้ด้าน Data-Driven UX Research และ Creative Multimedia มาร่วมซัพพอร์ตทีมในการสร้างสรรค์ประสบการณ์ (User Experience) ที่เข้าอกเข้าใจผู้ใช้งานและสร้างคุณค่าให้แก่องค์กร",
  location: "อ.เมือง จ.นครราชสีมา",

  contact: {
    facebook: "Aek Aekapon",
    facebookUrl: "https://www.facebook.com/aek.aekapon.7",
    phone: "096-7516593",
    email: "aekapon.yubonsai@gmail.com",
    linkedin: "Aekapon Yubonsai",
    linkedinUrl: "https://www.linkedin.com/in/aekapon-yubonsai-198395414",
    location: "อ.เมือง จ.นครราชสีมา",
  },

  stats: [
    { n: "3.93", label: "GPAX — Digital Communication" },
    { n: "20", label: "Projects Shipped" },
    { n: "80+", label: "Largest Team Led" },
  ],

  education: [
    {
      period: "2566 – ปัจจุบัน",
      school: "มหาวิทยาลัยเทคโนโลยีสุรนารี, นครราชสีมา",
      detail: "วท.บ. (นิเทศศาสตร์ดิจิทัล)",
      gpax: "GPAX: 3.93",
    },
    {
      period: "2563 – 2566",
      school: "โรงเรียนสัตหีบวิทยาคม, ชลบุรี",
      detail: "มัธยมศึกษาตอนปลาย",
      gpax: "GPAX: 4.00",
    },
  ],

  skills: [
    { title: "Design & Prototyping", items: ["Figma", "Glide App (No-Code Prototyping)"] },
    { title: "Creative & Motion", items: ["Adobe Photoshop", "Illustrator", "After Effects", "Premiere Pro", "Blender"] },
    { title: "Database & Development", items: ["SQL", "phpMyAdmin", "HeidiSQL", "JavaScript", "HTML/CSS"] },
  ],

  // Tools — `logo` is the filename (without extension) to look for in
  // src/assets/tools/. If the logo file exists it shows the image; otherwise
  // it falls back to the short `label` text chip.
  tools: [
    { label: "Figma", logo: "figma" },
    { label: "Ps", logo: "photoshop" },
    { label: "Ai", logo: "illustrator" },
    { label: "Ae", logo: "after-effects" },
    { label: "Pr", logo: "premiere" },
    { label: "Glide", logo: "glide" },
    { label: "Blender", logo: "blender" },
    { label: "JS", logo: "js" },
  ],

  workExperience: [
    {
      year: "2569",
      title: "งานพัฒนานักศึกษา ส่วนกิจการนักศึกษา",
      org: "มหาวิทยาลัยเทคโนโลยีสุรนารี, นครราชสีมา",
      position: "นักศึกษาจ้างงาน",
      detail: "ช่วยเหลืองานเอกสารและจัดกิจกรรม",
    },
    {
      year: "2568",
      title: "DINE แอปส่งอาหารสุขภาพเฉพาะบุคคล คุมระดับน้ำตาลและจัดการมื้ออาหาร",
      org: "Freelance / International Client",
      position: "UX/UI Designer",
      detail: "ปรับปรุง UI Prototype ในส่วน User Journey และ Navigation ใช้ภาษาอังกฤษในการสื่อสาร",
    },
    {
      year: "2568",
      title: "ส่วนกิจการนักศึกษา — SUT Survival Guide",
      org: "มหาวิทยาลัยเทคโนโลยีสุรนารี, นครราชสีมา",
      position: "โปรดิวเซอร์, นักเขียนบท",
      detail: "ผลิตสื่อแนะนำหน่วยงานช่วยเหลือนักศึกษา SUT Survival Guid ใช้ชีวิตอย่างโปรใน มทส.",
    },
    {
      year: "2568",
      title: "หน่วยการเรียนรู้ภาษาต่างประเทศด้วยตนเอง (FLRU)",
      org: "มหาวิทยาลัยเทคโนโลยีสุรนารี, นครราชสีมา",
      position: "สตาฟดูแลหน่วยงาน",
      detail: "ตรวจสอบการเข้าใช้บริการ ให้คำแนะนำแก่นักศึกษาโดยใช้ภาษาอังกฤษในการสื่อสาร",
    },
  ],

  activities: [
    {
      year: "2569",
      items: [
        "ผ่านเกณฑ์การคัดเลือกเด็กและเยาวชนที่นำชื่อเสียงมาสู่ประเทศชาติ, กระทรวงศึกษาธิการ",
        "สตาฟจัดกิจกรรม โครงการ Heal jai แบบ Art Art #5",
      ],
    },
    {
      year: "2568",
      items: [
        "รางวัลชนะเลิศ & Popular Vote: ออกแบบเกม Visual Novel, โครงการ OFOSGAME",
        "รางวัล Creative Challenger — หัวหน้าทีมการแข่งขัน Digital Communication Hackathon: Digital Boost for Local Products",
        "ผู้ได้รับคัดเลือกและยกย่องว่า 'มีความประพฤติดี ดำรงตนตามหลักธรรมนูญชีวิต' พุทธสมาคมแห่งประเทศไทย ในพระบรมราชูปถัมภ์",
        "รางวัลเด็กและเยาวชนดีเด่น สาขาศีลธรรม จริยธรรม และคุณธรรม เนื่องในวันเยาวชนแห่งชาติ 2568 เทศบาลนครนครราชสีมา",
        "รางวัลปีบทอง 'ด้านคุณธรรม จริยธรรม' มหาวิทยาลัยเทคโนโลยีสุรนารี ประจำปีการศึกษา 2568",
        "ผู้ช่วยวิทยากรถ่ายทอดความรู้ด้านการออกแบบบรรจุภัณฑ์ แก่ชุมชนนิคมลำตะคองฯ",
      ],
    },
    {
      year: "2567",
      items: [
        "รางวัลผู้มีผลการเรียนอันดับหนึ่งของหลักสูตร ประจำปีการศึกษา 2566",
        "คณะบริหาร หัวหน้าทีมถ่ายภาพและที่ปรึกษาทีมกราฟิก ชมรมศิลปะการแสดง มทส. รับผิดชอบโครงการละครเวที ปีการศึกษา 2567",
        "คณะบริหารรับผิดชอบกิจกรรม Acting Trainee Camp: วางแผนและบริหารค่ายฝึกอบรมการแสดง",
        "รางวัลชมเชย SUT Startup Camp #23 — หัวหน้าทีมพัฒนาโพรเจกต์ Stardust",
        "นักศึกษาจิตอาสาช่วยเหลืองานสำนักวิชาและโรงพยาบาลมหาวิทยาลัยเทคโนโลยีสุรนารี",
      ],
    },
    {
      year: "2565",
      items: [
        "รางวัลชนะเลิศ ระดับเหรียญทอง ประเภทผลงานนักเรียนด้านวิทยาศาสตร์และเทคโนโลยี — การประกวดสื่อนวัตกรรมดิจิทัลของครูและนักเรียน เขตพัฒนาพิเศษภาคตะวันออก (EEC) ระดับเขตพื้นที่การศึกษา",
      ],
    },
  ],

  // Home page "Achievements" highlight row
  achievements: [
    { icon: "medal", text: "ผ่านเกณฑ์การคัดเลือกเด็กและเยาวชนที่นำชื่อเสียงมาสู่ประเทศชาติ" },
    { icon: "trophy", text: "รางวัลชนะเลิศการแข่งขันออกแบบเกม Visual Novel" },
    { icon: "star", text: "รางวัลผลการเรียนอันดับหนึ่งของหลักสูตร" },
  ],

  // Certificates — real scans provided in resume PDF (images filled in by URL later)
  certificates: [
    { title: "รางวัลชนะเลิศ ระดับอุดมศึกษา — ออกแบบเกม Visual Novel ระดับอุดมศึกษา", org: "มหาวิทยาลัยเทคโนโลยีสุรนารี ร่วมกับ สำนักงานส่งเสริมเศรษฐกิจดิจิทัล (DEPA)", tone: "award", img: "" },
    { title: "ผ่านเกณฑ์การคัดเลือกเด็กและเยาวชนที่นำชื่อเสียงมาสู่ประเทศชาติ ประจำปี 2569", org: "กระทรวงศึกษาธิการ", tone: "award", img: "" },
    { title: "รางวัลผู้มีผลการเรียนอันดับหนึ่งของหลักสูตร", org: "มหาวิทยาลัยเทคโนโลยีสุรนารี", tone: "gold", img: "" },
    { title: "ผู้ได้รับคัดเลือกและยกย่อง 'มีความประพฤติดี ดำรงตนตามหลักธรรมนูญชีวิต'", org: "พุทธสมาคมแห่งประเทศไทย ในพระบรมราชูปถัมภ์", tone: "award", img: "" },
    { title: "รางวัลเด็กและเยาวชนดีเด่น สาขาศีลธรรม จริยธรรม คุณธรรม ประจำปี 2568", org: "เทศบาลนครนครราชสีมา", tone: "award", img: "" },
    { title: "รางวัลชนะเลิศ ระดับเหรียญทองประเภทผลงาน นักเรียนด้านวิทยาศาตร์และเทคโนโลยี การประกวดสื่อ นวัตกรรมดิจิทัลของครูและนักเรียนด้านการประกอบอาชีพอุตสาหกรรมเป้าหมายของเขตพัฒนาพิเศษภาคตะวันออก (Eastern Economic Corridor: EEC) ระดับเขตพื้นที่การศึกษา", org: "สำนักงานเขตพื้นที่การศึกษามัธยมศึกษาชลบุรี ระยอง", tone: "gold", img: "" },
  ],
};

const fs = require("fs");
const path = require("path");
const { PDFDocument, StandardFonts, rgb } = require("pdf-lib");

async function generatePDF() {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.28, 841.89]); // A4 Size
  const { width, height } = page.getSize();

  // Embed Fonts
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontOblique = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);

  // Colors
  const primaryColor = rgb(0.31, 0.27, 0.9); // Indigo #4F46E5
  const darkTextColor = rgb(0.09, 0.09, 0.11); // Dark #171717
  const grayTextColor = rgb(0.35, 0.35, 0.4); // Slate Gray #595966
  const lightBgColor = rgb(0.95, 0.96, 1.0); // Light indigo tint
  const lineDividerColor = rgb(0.85, 0.86, 0.92);

  let y = height - 45;

  // Header Banner Accent
  page.drawRectangle({
    x: 0,
    y: height - 8,
    width: width,
    height: 8,
    color: primaryColor,
  });

  // Name Header
  page.drawText("DEEPANSHU SINGH", {
    x: 40,
    y: y - 10,
    size: 24,
    font: fontBold,
    color: darkTextColor,
  });
  y -= 30;

  // Title / Tagline
  page.drawText("Java Full Stack Developer | Computer Science Undergraduate", {
    x: 40,
    y: y,
    size: 10.5,
    font: fontBold,
    color: primaryColor,
  });
  y -= 20;

  // Contact Info Box
  page.drawRectangle({
    x: 40,
    y: y - 12,
    width: width - 80,
    height: 24,
    color: lightBgColor,
    borderColor: lineDividerColor,
    borderWidth: 0.5,
  });

  const contactText = "Email: learnerdeepanshu@gmail.com   |   LinkedIn: linkedin.com/in/deepxanshu   |   Location: Gurugram, India";
  page.drawText(contactText, {
    x: 48,
    y: y - 4,
    size: 8.5,
    font: fontRegular,
    color: darkTextColor,
  });
  y -= 32;

  // Helper for Section Headings
  const drawSectionHeading = (title) => {
    y -= 12;
    page.drawText(title.toUpperCase(), {
      x: 40,
      y: y,
      size: 12,
      font: fontBold,
      color: primaryColor,
    });
    
    // Line below section
    page.drawLine({
      start: { x: 40, y: y - 4 },
      end: { x: width - 40, y: y - 4 },
      thickness: 1,
      color: lineDividerColor,
    });
    y -= 18;
  };

  // 1. PROFESSIONAL SUMMARY
  drawSectionHeading("Professional Summary");

  const summaryLines = [
    "Motivated Computer Science student at Gurugram University with a strong foundation in backend development,",
    "object-oriented programming, and web technologies. Passionate about building robust RESTful APIs using Java and",
    "Spring Boot, backed by efficient MySQL relational databases. Proven capability in modern web workflows, seeking an",
    "entry-level Software Engineering or Java Developer role to build scalable systems and high-impact applications."
  ];

  for (const line of summaryLines) {
    page.drawText(line, {
      x: 40,
      y: y,
      size: 9.5,
      font: fontRegular,
      color: darkTextColor,
    });
    y -= 13;
  }

  // 2. EDUCATION
  drawSectionHeading("Education");

  // Degree title & Year
  page.drawText("Bachelor of Technology (B.Tech) - Computer Science & Engineering", {
    x: 40,
    y: y,
    size: 10.5,
    font: fontBold,
    color: darkTextColor,
  });
  page.drawText("Gurugram, Haryana", {
    x: width - 130,
    y: y,
    size: 9.5,
    font: fontRegular,
    color: grayTextColor,
  });
  y -= 14;

  page.drawText("Gurugram University", {
    x: 40,
    y: y,
    size: 9.5,
    font: fontOblique,
    color: primaryColor,
  });
  page.drawText("Pursuing (Fresher)", {
    x: width - 130,
    y: y,
    size: 9.5,
    font: fontBold,
    color: darkTextColor,
  });
  y -= 15;

  const eduBullet = "• Coursework: Data Structures & Algorithms, Object-Oriented Programming (Java), Database Management (DBMS), Operating Systems, Web Technologies.";
  page.drawText(eduBullet, {
    x: 45,
    y: y,
    size: 9,
    font: fontRegular,
    color: darkTextColor,
  });
  y -= 14;

  // 3. TECHNICAL SKILLS
  drawSectionHeading("Technical Skills");

  const skillCategories = [
    { cat: "Languages", skills: "Java (Working Knowledge), C++, Python, SQL, JavaScript, HTML5/CSS3" },
    { cat: "Frameworks & Backend", skills: "Spring Boot, REST APIs, Microservices Architecture, Next.js / React" },
    { cat: "Databases & Storage", skills: "MySQL, Relational Database Modeling, Schema Design & Query Optimization" },
    { cat: "Version Control & Tools", skills: "Git, GitHub, VS Code, Cursor AI, Antigravity, Replit" },
    { cat: "Core Concepts", skills: "OOP (Object-Oriented Programming), Data Structures & Algorithms (DSA), System Design Basics" }
  ];

  for (const item of skillCategories) {
    page.drawText(`• ${item.cat}: `, {
      x: 45,
      y: y,
      size: 9.5,
      font: fontBold,
      color: darkTextColor,
    });
    const catWidth = fontBold.widthOfTextAtSize(`• ${item.cat}: `, 9.5);
    page.drawText(item.skills, {
      x: 45 + catWidth,
      y: y,
      size: 9,
      font: fontRegular,
      color: darkTextColor,
    });
    y -= 14;
  }

  // 4. PROJECTS
  drawSectionHeading("Projects & Work Experience");

  // Project 1
  page.drawText("1. Personal Interactive Portfolio Website", {
    x: 40,
    y: y,
    size: 10.5,
    font: fontBold,
    color: darkTextColor,
  });
  page.drawText("Next.js, React, Tailwind CSS, Framer Motion", {
    x: width - 230,
    y: y,
    size: 8.5,
    font: fontOblique,
    color: primaryColor,
  });
  y -= 14;

  const proj1Bullets = [
    "• Developed an interactive 3D scrollytelling web application utilizing Next.js, HTML5 canvas frame sequences, and Framer Motion.",
    "• Implemented responsive, glassmorphism UI components with dark aesthetics, dynamic navigation, and smooth scroll mechanics.",
    "• Integrated interactive sections for Skills, Experience, Work showcase, and direct PDF Resume viewing and downloading."
  ];

  for (const line of proj1Bullets) {
    page.drawText(line, {
      x: 50,
      y: y,
      size: 9,
      font: fontRegular,
      color: darkTextColor,
    });
    y -= 13;
  }
  y -= 4;

  // Project 2
  page.drawText("2. Java & Spring Boot RESTful Microservices", {
    x: 40,
    y: y,
    size: 10.5,
    font: fontBold,
    color: darkTextColor,
  });
  page.drawText("Java, Spring Boot, MySQL, REST APIs", {
    x: width - 215,
    y: y,
    size: 8.5,
    font: fontOblique,
    color: primaryColor,
  });
  y -= 14;

  const proj2Bullets = [
    "• Architected RESTful endpoints using Java and Spring Boot framework following standard MVC pattern and layered architecture.",
    "• Designed and managed relational MySQL database schemas, writing efficient queries and ensuring data persistence & validation.",
    "• Built modular backend components ready for scalability, automated testing, and integration with modern frontend interfaces."
  ];

  for (const line of proj2Bullets) {
    page.drawText(line, {
      x: 50,
      y: y,
      size: 9,
      font: fontRegular,
      color: darkTextColor,
    });
    y -= 13;
  }

  // 5. STRENGTHS & KEY COMPETENCIES
  drawSectionHeading("Key Strengths & Competencies");

  const competencyBullets = [
    "• Problem-Solving Mindset: Actively solving Data Structures & Algorithms challenges to write clean, time-efficient code.",
    "• Rapid Learner: Adaptable to new developer tools, frameworks, and modern AI-assisted engineering environments.",
    "• Effective Collaboration: Strong team communication, Git version control discipline, and passion for software engineering excellence."
  ];

  for (const line of competencyBullets) {
    page.drawText(line, {
      x: 45,
      y: y,
      size: 9,
      font: fontRegular,
      color: darkTextColor,
    });
    y -= 13;
  }

  // Footer Note
  page.drawRectangle({
    x: 0,
    y: 0,
    width: width,
    height: 20,
    color: rgb(0.97, 0.97, 0.98),
  });
  page.drawText("Deepanshu Singh — Resume PDF  |  Generated for Portfolio Website", {
    x: 40,
    y: 6,
    size: 8,
    font: fontOblique,
    color: grayTextColor,
  });

  // Ensure output directory exists
  const publicDir = path.join(__dirname, "..", "public");
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const pdfBytes = await pdfDoc.save();

  // Save to both Deepanshu_Singh_Resume.pdf and resume.pdf for maximum compatibility
  const pdfPath1 = path.join(publicDir, "Deepanshu_Singh_Resume.pdf");
  const pdfPath2 = path.join(publicDir, "resume.pdf");

  fs.writeFileSync(pdfPath1, pdfBytes);
  fs.writeFileSync(pdfPath2, pdfBytes);

  console.log("PDF Resume generated successfully at:");
  console.log("- " + pdfPath1);
  console.log("- " + pdfPath2);
}

generatePDF().catch((err) => {
  console.error("Error generating PDF:", err);
  process.exit(1);
});

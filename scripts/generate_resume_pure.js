const fs = require("fs");
const path = require("path");

function buildPDF() {
  const streamOps = [];

  // Helper stream commands
  const rgbColor = (r, g, b) => `${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)}`;

  // Draw rectangle
  const drawRect = (x, y, w, h, fillRgb, strokeRgb = null, lineWidth = 1) => {
    streamOps.push("q");
    if (fillRgb) {
      streamOps.push(`${rgbColor(...fillRgb)} rg`);
    }
    if (strokeRgb) {
      streamOps.push(`${rgbColor(...strokeRgb)} RG`);
      streamOps.push(`${lineWidth} w`);
    }
    streamOps.push(`${x.toFixed(2)} ${y.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re`);
    if (fillRgb && strokeRgb) {
      streamOps.push("B");
    } else if (fillRgb) {
      streamOps.push("f");
    } else if (strokeRgb) {
      streamOps.push("S");
    }
    streamOps.push("Q");
  };

  // Draw line
  const drawLine = (x1, y1, x2, y2, strokeRgb, lineWidth = 1) => {
    streamOps.push("q");
    streamOps.push(`${rgbColor(...strokeRgb)} RG`);
    streamOps.push(`${lineWidth} w`);
    streamOps.push(`${x1.toFixed(2)} ${y1.toFixed(2)} m`);
    streamOps.push(`${x2.toFixed(2)} ${y2.toFixed(2)} l`);
    streamOps.push("S");
    streamOps.push("Q");
  };

  // Escape special chars in PDF string
  const escapePdfStr = (str) => {
    return str.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
  };

  // Draw text
  const drawText = (text, x, y, font, size, fillRgb) => {
    streamOps.push("BT");
    streamOps.push(`/${font} ${size} Tf`);
    streamOps.push(`${rgbColor(...fillRgb)} rg`);
    streamOps.push(`${x.toFixed(2)} ${y.toFixed(2)} Td`);
    streamOps.push(`(${escapePdfStr(text)}) Tj`);
    streamOps.push("ET");
  };

  const width = 595.28;
  const height = 841.89;

  const PRIMARY = [0.31, 0.27, 0.90]; // #4F46E5 Indigo
  const DARK = [0.09, 0.09, 0.11]; // #171717 Dark text
  const GRAY = [0.35, 0.35, 0.40]; // #595966 Gray
  const LIGHT_BG = [0.95, 0.96, 1.00]; // Accent container
  const BORDER_COLOR = [0.82, 0.84, 0.92];

  let y = height - 40;

  // Header Banner Top Accent
  drawRect(0, height - 10, width, 10, PRIMARY);

  // Name Header
  drawText("DEEPANSHU SINGH", 40, y - 12, "F2", 24, DARK);
  y -= 32;

  // Tagline
  drawText("Java Full Stack Developer | Computer Science Undergraduate", 40, y, "F2", 10.5, PRIMARY);
  y -= 20;

  // Contact info bar
  drawRect(40, y - 14, width - 80, 24, LIGHT_BG, BORDER_COLOR, 0.75);
  drawText("Email: learnerdeepanshu@gmail.com   |   LinkedIn: linkedin.com/in/deepxanshu   |   Location: Gurugram, India", 48, y - 6, "F1", 8.5, DARK);
  y -= 34;

  // Helper Section Header
  const addSection = (title) => {
    y -= 10;
    drawText(title.toUpperCase(), 40, y, "F2", 11.5, PRIMARY);
    drawLine(40, y - 4, width - 40, y - 4, BORDER_COLOR, 1);
    y -= 18;
  };

  // 1. SUMMARY
  addSection("Professional Summary");
  const summaryLines = [
    "Motivated Computer Science student at Gurugram University with a strong foundation in backend development,",
    "object-oriented programming, and web technologies. Passionate about building robust RESTful APIs using Java and",
    "Spring Boot, backed by efficient MySQL relational databases. Proven capability in modern web workflows, seeking an",
    "entry-level Software Engineering or Java Developer role to build scalable systems and high-impact applications."
  ];

  for (const line of summaryLines) {
    drawText(line, 40, y, "F1", 9.2, DARK);
    y -= 13;
  }

  // 2. EDUCATION
  addSection("Education");
  drawText("Bachelor of Technology (B.Tech) - Computer Science & Engineering", 40, y, "F2", 10.5, DARK);
  drawText("Gurugram, Haryana", width - 135, y, "F1", 9, GRAY);
  y -= 14;

  drawText("Gurugram University", 40, y, "F3", 9.5, PRIMARY);
  drawText("Pursuing (Fresher)", width - 135, y, "F2", 9, DARK);
  y -= 15;

  drawText("- Coursework: Data Structures & Algorithms, Object-Oriented Programming (Java), Database Management (DBMS), Operating Systems, Web Development.", 45, y, "F1", 8.8, DARK);
  y -= 14;

  // 3. TECHNICAL SKILLS
  addSection("Technical Skills");
  const skills = [
    { cat: "Languages", val: "Java (Working Knowledge), C++, Python, SQL, JavaScript, HTML5/CSS3" },
    { cat: "Frameworks & Backend", val: "Spring Boot, REST APIs, Microservices Architecture, Next.js / React" },
    { cat: "Databases & Storage", val: "MySQL, Relational Database Modeling, Schema Design & Query Optimization" },
    { cat: "Version Control & Tools", val: "Git, GitHub, VS Code, Cursor AI, Antigravity, Replit" },
    { cat: "Core Concepts", val: "OOP (Object-Oriented Programming), Data Structures & Algorithms (DSA), System Design Basics" }
  ];

  for (const s of skills) {
    drawText(`- ${s.cat}: `, 45, y, "F2", 9.2, DARK);
    // Offset text slightly for category
    drawText(s.val, 175, y, "F1", 8.8, DARK);
    y -= 14;
  }

  // 4. PROJECTS
  addSection("Projects & Practical Experience");

  // Project 1
  drawText("1. Student Management System - REST API", 40, y, "F2", 10.5, DARK);
  drawText("Java, Spring Boot, Spring Data JPA, MySQL", width - 230, y, "F3", 8.5, PRIMARY);
  y -= 14;

  const proj1 = [
    "- Built a RESTful CRUD API for managing student records with Spring Boot, Spring Data JPA, and MySQL.",
    "- Implemented DTO-based request handling, Bean Validation, and centralized Global Exception Handling.",
    "- Integrated and tested full data flow: Postman -> REST API -> JPA/Hibernate -> MySQL (verified via DBeaver).",
    "- GitHub: github.com/deepu93101/StudentManagementCrudAPI"
  ];
  for (const p of proj1) {
    drawText(p, 50, y, "F1", 8.8, DARK);
    y -= 13;
  }
  y -= 3;

  // Project 2
  drawText("2. Personal Interactive Portfolio Website", 40, y, "F2", 10.5, DARK);
  drawText("Next.js, React, Tailwind CSS, Framer Motion", width - 230, y, "F3", 8.5, PRIMARY);
  y -= 14;

  const proj2 = [
    "- Developed an interactive 3D scrollytelling web application utilizing Next.js, HTML5 canvas frame sequences, and Framer Motion.",
    "- Implemented responsive, glassmorphism UI components with dark aesthetics, dynamic navigation, and smooth scroll mechanics.",
    "- Integrated interactive sections for Skills, Projects showcase, and direct PDF Resume viewing and downloading."
  ];
  for (const p of proj2) {
    drawText(p, 50, y, "F1", 8.8, DARK);
    y -= 13;
  }

  // 5. STRENGTHS
  addSection("Key Strengths & Competencies");
  const strengths = [
    "- Problem-Solving Mindset: Actively solving Data Structures & Algorithms challenges to write clean, time-efficient code.",
    "- Rapid Learner: Adaptable to new developer tools, frameworks, and modern AI-assisted engineering environments.",
    "- Effective Collaboration: Strong team communication, Git version control discipline, and passion for software engineering excellence."
  ];
  for (const str of strengths) {
    drawText(str, 45, y, "F1", 8.8, DARK);
    y -= 13;
  }

  // Footer bar
  drawRect(0, 0, width, 22, [0.96, 0.96, 0.98]);
  drawLine(0, 22, width, 22, BORDER_COLOR, 0.5);
  drawText("Deepanshu Singh - Resume PDF | Portfolio Website", 40, 7, "F3", 8, GRAY);

  // Combine stream content
  const contentStream = streamOps.join("\n");

  // Construct PDF Document string/buffer
  const pdfHeader = "%PDF-1.4\n";

  const obj1 = "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n";
  const obj2 = "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n";
  const obj3 = `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources 4 0 R /Contents 5 0 R >>\nendobj\n`;
  const obj4 = `4 0 obj\n<< /Font << /F1 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> /F2 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> /F3 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique >> >> >>\nendobj\n`;
  const obj5 = `5 0 obj\n<< /Length ${Buffer.byteLength(contentStream, "utf8")} >>\nstream\n${contentStream}\nendstream\nendobj\n`;

  const objects = [obj1, obj2, obj3, obj4, obj5];

  let body = pdfHeader;
  const offsets = [0];

  for (let i = 0; i < objects.length; i++) {
    offsets.push(Buffer.byteLength(body, "utf8"));
    body += objects[i];
  }

  const xrefOffset = Buffer.byteLength(body, "utf8");
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;

  for (let i = 1; i <= objects.length; i++) {
    const offStr = String(offsets[i]).padStart(10, "0");
    xref += `${offStr} 00000 n \n`;
  }

  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  const pdfFull = body + xref + trailer;

  // Output paths
  const publicDir = path.join(__dirname, "..", "public");
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const path1 = path.join(publicDir, "Deepanshu_Singh_Resume.pdf");
  const path2 = path.join(publicDir, "resume.pdf");

  fs.writeFileSync(path1, pdfFull, "utf8");
  fs.writeFileSync(path2, pdfFull, "utf8");

  console.log("PDF generated successfully!");
  console.log("File 1:", path1);
  console.log("File 2:", path2);
}

buildPDF();

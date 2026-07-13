import PDFDocument from 'pdfkit';

export function generateResumePdf(stream: any): Promise<void> {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({
        size: 'A4',
        margins: {
          top: 36,
          bottom: 36,
          left: 45,
          right: 45,
        },
      });

      // Stream the doc to the response
      doc.pipe(stream);

      // --- COLORS ---
      const PRIMARY_COLOR = '#000000';
      const SECONDARY_COLOR = '#333333';
      const LIGHT_COLOR = '#666666';
      const BORDER_COLOR = '#cccccc';

      // --- HELPER DRAW LINE ---
      const drawDivider = () => {
        doc.moveDown(0.3);
        doc
          .moveTo(45, doc.y)
          .lineTo(doc.page.width - 45, doc.y)
          .strokeColor(BORDER_COLOR)
          .lineWidth(0.5)
          .stroke();
        doc.moveDown(0.4);
      };

      // --- HEADER ---
      doc.font('Helvetica-Bold').fontSize(22).fillColor(PRIMARY_COLOR).text('OSSAMA MAJID', { align: 'center' });
      doc.moveDown(0.2);

      // Contact Info
      doc
        .font('Helvetica')
        .fontSize(9.5)
        .fillColor(SECONDARY_COLOR)
        .text('Lahore, Pakistan   |   +923200410250   |   osamamajid143@gmail.com', { align: 'center' });
      
      doc.moveDown(0.15);

      // Links
      doc
        .font('Helvetica')
        .fontSize(9)
        .fillColor(SECONDARY_COLOR)
        .text('GitHub: github.com/Ossamamajid143   |   LinkedIn: linkedin.com/in/ossama-majid-431779308   |   X: x.com/osamaxmajid?s=21', { align: 'center' });

      drawDivider();

      // --- SUMMARY ---
      doc.font('Helvetica-Bold').fontSize(11).fillColor(PRIMARY_COLOR).text('SUMMARY');
      doc.moveDown(0.25);
      doc
        .font('Helvetica')
        .fontSize(9)
        .fillColor(SECONDARY_COLOR)
        .text(
          'Motivated Full-Stack Developer with hands-on experience in building scalable web applications and full stack systems. Strong expertise in React.js, Node.js, and modern front-end frameworks with a focus on performance optimization and clean architecture. Passionate about developing real-world solutions, including e-Commerce platforms and enterprise systems, while continuously improving technical and problem-solving skills.',
          { align: 'justify', lineGap: 1.5 }
        );

      drawDivider();

      // --- WORK EXPERIENCE ---
      doc.font('Helvetica-Bold').fontSize(11).fillColor(PRIMARY_COLOR).text('WORK EXPERIENCE');
      doc.moveDown(0.4);

      // Job 1
      const renderJobHeader = (title: string, date: string, company: string, location: string) => {
        const startY = doc.y;
        doc.font('Helvetica-Bold').fontSize(9.5).fillColor(PRIMARY_COLOR).text(title, 45, startY);
        doc.font('Helvetica-Bold').fontSize(9).fillColor(SECONDARY_COLOR).text(date, doc.page.width - 45 - 100, startY, { align: 'right', width: 100 });
        
        doc.moveDown(0.1);
        const companyY = doc.y;
        doc.font('Helvetica-Oblique').fontSize(9).fillColor(SECONDARY_COLOR).text(`${company} - ${location}`, 45, companyY);
        doc.moveDown(0.25);
      };

      const renderBullet = (text: string) => {
        doc.font('Helvetica').fontSize(9).fillColor(SECONDARY_COLOR).text('•', 55, doc.y, { continued: true });
        doc.text(`  ${text}`, 65, doc.y, { align: 'justify', lineGap: 1 });
        doc.moveDown(0.12);
      };

      // Job 1: Full-Stack Developer
      renderJobHeader('Full-Stack Developer', '07/2025 - 05/2026', 'Xnerds Solutions', 'Lahore, Pakistan');
      renderBullet('Designed and developed a full-stack HRMS (Human Resource Management System) with role-based access, employee management, and performance tracking features.');
      renderBullet('Collaborated with team members to deliver secure, efficient, and maintainable solutions following best development practices.');
      renderBullet('Developed and deployed Trade-mate brokerage app with role-based access of admin and other users having different roles and authentication with proper folder structure.');
      renderBullet('Built and Designed Propfirm-Reviews web app using shadcn UI for dashboard and enhanced AI for custom reviews generation.');
      renderBullet('Skills: React.js, Hooks, AWS, Drizzle ORM, PostgreSQL, JWT Authentication, Tailwind CSS, Node.js, JavaScript, Problem Solving, API Handling');
      renderBullet('Projects: HRMS-dev, Trade-Mate app, Propfirm Reviews');
      doc.moveDown(0.4);

      // Job 2: Web Developer
      renderJobHeader('Web Developer', '05/2025 - 07/2025', 'Xnerds Solutions', 'Lahore, Pakistan');
      renderBullet('Developed and deployed a production-ready inventory management store using React.js, Tailwind CSS, and Node.js, handling real-world user interactions.');
      renderBullet('Improved application performance and responsiveness by building optimized, reusable UI components.');
      renderBullet('Build Business Intelligence AI-dashboard web application that aggregates the most important metrics into one simple, daily "health check" view using Next.js, shadcn, husky.');
      renderBullet('Developed and deployed GTA-6 pre-order Hub unique-AI web application using React.js, mobile responsive design.');
      renderBullet('Skills: React.js, Vite, Tailwind CSS, JavaScript, Problem Solving, API Handling, React Native, Expo, Node.js');
      renderBullet('Projects: Eco. e-Commerce Store');
      doc.moveDown(0.4);

      // Job 3: MERN Stack Intern
      renderJobHeader('MERN Stack Intern', '02/2025 - 04/2025', 'IFFA Tech', 'Lahore, Pakistan');
      renderBullet('Improved coding efficiency by 25% by developing reusable UI components based on custom design specifications.');
      renderBullet('Developed scalable REST API endpoints using Node.js and integrated them into React.js and React Native applications.');
      renderBullet('Implemented code modularization techniques for scalability and maintainability.');

      drawDivider();

      // --- SKILLS ---
      doc.font('Helvetica-Bold').fontSize(11).fillColor(PRIMARY_COLOR).text('SKILLS');
      doc.moveDown(0.25);
      
      doc.font('Helvetica-Bold').fontSize(9).fillColor(PRIMARY_COLOR).text('Technologies & Frameworks: ', 45, doc.y, { continued: true });
      doc.font('Helvetica').fontSize(9).fillColor(SECONDARY_COLOR).text('Javascript, React.js, Node.js, Express, Tailwind CSS, REST APIs, HTML/CSS, MongoDB, PostgreSQL, React Router, Redux toolkit, Zustand');
      doc.moveDown(0.2);
      
      doc.font('Helvetica-Bold').fontSize(9).fillColor(PRIMARY_COLOR).text('Professional Competencies: ', 45, doc.y, { continued: true });
      doc.font('Helvetica').fontSize(9).fillColor(SECONDARY_COLOR).text('Communication, Problem Solving, Testing, UI/UX Design, API Integration, AWS Cloud Deployment');

      drawDivider();

      // --- EDUCATION ---
      doc.font('Helvetica-Bold').fontSize(11).fillColor(PRIMARY_COLOR).text('EDUCATION');
      doc.moveDown(0.3);

      const renderEducation = (degree: string, school: string, location: string) => {
        const startY = doc.y;
        doc.font('Helvetica-Bold').fontSize(9).fillColor(PRIMARY_COLOR).text(degree, 45, startY);
        doc.font('Helvetica').fontSize(9).fillColor(SECONDARY_COLOR).text(`${school} - ${location}`, 45, doc.y + 1);
        doc.moveDown(0.25);
      };

      renderEducation("Bachelor's Degree: Bachelor of Computer Science", 'Forman Christian College University', 'Lahore, Pakistan');
      renderEducation('Intermediate: Pre-Engineering', 'Forman Christian College University', 'Lahore, Pakistan');
      renderEducation('Matric', 'The Educators Jinnah Campus', 'Lahore, Pakistan');

      doc.end();
      resolve();
    } catch (err) {
      reject(err);
    }
  });
}

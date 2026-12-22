import React from 'react';

const items = [
  {
    title: 'Responsive Webpage Development',
    type: 'Web development practice',
    description: 'Designed responsive webpages using HTML and CSS layout techniques as part of academic and practical learning.'
  },
  {
    title: 'Python Programming Exercises',
    type: 'Programming practice',
    description: 'Worked through programming exercises, solved logical problems and built small software tools using Python.'
  },
  {
    title: 'Java Programming Exercises',
    type: 'Programming practice',
    description: 'Practised problem-solving and core programming concepts by completing exercises and building small tools in Java.'
  },
  {
    title: 'Palash & Med Shop',
    type: 'E-commerce web application',
    description: 'A web-based commerce project developed with a focus on product browsing, customer orders and administration. The project has involved React, JavaScript, Cloudflare D1 and web application workflows.'
  },
  {
    title: 'Palash Pizza',
    type: 'OIBSIP internship project',
    description: 'A full-stack pizza ordering and delivery application built as part of the Oasis Infobyte Student Internship Program (OIBSIP). It includes a responsive customer storefront, pizza customization, product browsing, search and category filtering, favourites, shopping cart, checkout, customer accounts and saved addresses, order history and tracking, plus an admin dashboard for orders and inventory. Checkout supports cash on delivery and simulated online payment. Order creation and stock reservation are handled together, with request-key protection to reduce duplicate orders.',
    technologies: ['MongoDB', 'MongoDB Atlas', 'Mongoose', 'Express.js', 'React', 'Node.js', 'Vite', 'Tailwind CSS', 'React Router', 'Axios', 'JWT', 'bcryptjs', 'Nodemailer', 'Brevo', 'node-cron', 'Git', 'GitHub', 'Render'],
    engineering: ['REST API development', 'Authentication and authorization', 'Email verification and password-reset flows', 'MongoDB transactions', 'Stock reservation', 'Duplicate-request protection', 'Automated testing', 'Production builds and deployment']
  },
  {
    title: 'Research & Technical Documentation',
    type: 'Academic and practical work',
    description: 'Reviewed software development models, maintained structured records and managed technical files with attention to accuracy.'
  }
];

const Projects = () => (
  <main className="projectsPage">
    <h1 className="projectHeading">Academic &amp; Practical <b>Work</b></h1>
    <p className="projectsIntro">Academic &amp; Practical Coding Projects · Njala University &amp; GTI Labs · 2023–Present<br/>A selection of academic, personal and internship projects. Project descriptions reflect the work and learning areas undertaken; they are not claims of commercial deployment.</p>
    <div className="project">
      {items.map(item => (
        <article className="projectBox projectTextCard" key={item.title}>
          <span className="projectType">{item.type}</span>
          <h2>{item.title}</h2>
          <p>{item.description}</p>
          {item.technologies && <><h3 className="projectSubheading">Technologies used</h3><div className="skillTags projectTags">{item.technologies.map(tech => <span key={tech}>{tech}</span>)}</div></>}
          {item.engineering && <><h3 className="projectSubheading">Engineering work</h3><div className="skillTags projectTags">{item.engineering.map(skill => <span key={skill}>{skill}</span>)}</div></>}
        </article>
      ))}
    </div>
    <section className="experienceSection">
      <h2>Community &amp; Leadership <b>Experience</b></h2>
      <div className="experienceItem">
        <h3>Children Forum Network  Advocacy Volunteer</h3>
        <p>Kailahun, Sierra Leone · 2021–Present</p>
        <p>Participated in community initiatives promoting children's rights, education and equal opportunities.</p>
      </div>
      <div className="experienceItem">
        <h3>Methodist Secondary School  Member, Prefectorial Board</h3>
        <p>2022–2023</p>
        <p>Supported student leadership, guided younger students and assisted school staff with event administration and coordination.</p>
      </div>
    </section>
  </main>
);

export default Projects;

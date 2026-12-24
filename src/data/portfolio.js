// src/data/portfolio.js
// All portfolio content lives here. Edit this file to update the site,
// then commit and push to main; GitHub Actions redeploys the site.

const portfolio = {
  name: "Elysha Sophia Ridzuan",
  fullName: "Elysha Sophia Binti Ridzuan",
  role: "Final-year Software Engineering student graduating Feb 2027",
  focus: "Software Development · Cloud · DevOps",
  location: "Semenyih, Selangor",
  summary:
    "I build and ship web applications, with Python as my main language. I have worked across design, development, testing and containerised delivery, and was mentored in Linux and CI/CD basics while interning with an enterprise infrastructure team. I'm looking for a junior software, cloud support or DevOps role where I can keep growing across the delivery lifecycle. Available to start from mid-March 2027.",
  photo: "/profile.jpg",
  introVideo: "/about-me.mp4",
  resume: "/Elysha_Sophia_Ridzuan–Resume.pdf",

  contact: {
    email: "elyshasophia.ridzuan@gmail.com",
    phone: "+60 13-277 0302",
    phoneHref: "tel:+60132770302",
    linkedin: "https://www.linkedin.com/in/elysha-sophia-ridzuan-612777316/",
    github: "https://github.com/elly-02",
  },

  experience: [
    {
      title: "Intern, Solutions Design & Innovation",
      company: "Systemizer Technic",
      location: "Subang Jaya",
      period: "Jan 2026 – Apr 2026",
      note: "Enterprise IT integrator: hybrid cloud, data centre and automation solutions",
      points: [
        "Designed Figma mock-ups for a product microsite and built the selected design in React, with a responsive layout and light/dark theme; the microsite has been adopted by the team and is being extended for use",
        "Ran QA on a development build of the company's client-customised monitoring product and fixed frontend defects (scrollbar behaviour, colour palette, spacing)",
        "Learned Linux basics, Git version control and CI/CD concepts under the guidance of senior engineers; committed work and wrote README documentation in the team's GitLab repository",
      ],
    },
    // Hidden for now — uncomment to show the RTS freelance work again.
    // {
    //   title: "Freelance Web Developer",
    //   company: "RTS (Penang branch)",
    //   location: "Remote",
    //   period: "2026",
    //   points: [
    //     "Designed a milestone-tracking dashboard embedded in Google Sites for office TV displays and mobile, fed live from a published Google Sheet",
    //   ],
    // },
    {
      title: "Frontend & Backend Programmer Intern",
      company: "Map2U Sdn Bhd",
      location: "Nilai",
      period: "Oct 2024 – Nov 2024",
      points: [
        "Built CRUD modules, a blog and authentication features in Laravel with MySQL; tested APIs with Postman",
      ],
    },
  ],

  projects: [
    {
      title: "OrbitKu",
      subtitle: "Workforce coordination platform for Malaysian SMEs · Final Year Project",
      stack: ["React", "FastAPI", "PostgreSQL", "Docker Compose", "GitHub Actions"],
      points: [
        "Policy-driven approval engine for leave and claims, routing requests to supervisors with audit logging and in-app notifications",
        "Payroll with EPF/SOCSO/EIS/PCB calculations, PDF payslips, a plain-language payslip explainer and a readiness check that blocks finalisation until issues are resolved",
        "Single-developer Kanban in Jira, feature, dev and main branches, PR merges and automated API tests in CI",
      ],
      links: [],
      note: "Private repository. Walkthrough available on request",
    },
    {
      title: "AI Diabetes Risk Assessment",
      subtitle: "Rocheston RCAI project",
      stack: ["Python", "scikit-learn", "Streamlit"],
      points: [
        "Trained and compared four classifiers on the Pima diabetes dataset, adapting an open-source Kaggle pipeline; KNN selected at 74% test accuracy",
        "Streamlit interface with risk-level results and a model-comparison tab, deployed on Streamlit Community Cloud with limitations (52% recall, dataset bias) documented",
      ],
      links: [
        { label: "Live demo", href: "https://ai-diabetes-risk-app-hpxaem7qmmmdqouiezntqe.streamlit.app/" },
        { label: "GitHub", href: "https://github.com/elly-02/ai-diabetes-risk-app" },
      ],
    },
    {
      title: "Smart Waste Monitoring System",
      subtitle: "APU Green Campus Initiative · Project Manager, 7 members",
      stack: ["Project management", "Milestone tracking", "Risk & issue logs"],
      points: [
        "Led planning and coordination over 13 weeks and delivered all ten charter milestones",
        "Led an Instagram awareness campaign that beat its post and follower targets (15 posts, 89 followers), and oversaw prototype testing (16 of 16 test cases passed)",
      ],
      links: [],
    },
  ],

  skills: [
    { group: "Main language", items: ["Python", "FastAPI", "pytest"] },
    { group: "Also used", items: ["JavaScript", "React", "PostgreSQL", "MySQL"] },
    { group: "DevOps (foundational)", items: ["Git", "GitHub Actions", "Docker Compose", "Linux CLI"] },
    { group: "Tools", items: ["Postman", "Jira (Kanban)", "Figma", "VS Code"] },
  ],

  certifications: [
    { name: "Rocheston Certified AI Engineer (RCAI)", status: "2026" },
    { name: "Microsoft AI-901 Azure AI Fundamentals", status: "Expected Jan 2027" },
    { name: "AWS Certified AI Practitioner", status: "Expected Jan 2027" },
  ],

  education: [
    {
      title: "BSc (Hons) Software Engineering",
      school: "Asia Pacific University (APU)",
      period: "Feb 2025 – Feb 2027",
    },
    {
      title: "Diploma in ICT (Software Engineering)",
      school: "Asia Pacific University (APU)",
      period: "Aug 2022 – Jan 2025",
    },
  ],
};

export default portfolio;

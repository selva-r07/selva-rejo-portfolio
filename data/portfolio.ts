export const portfolio = {
  name: "R. Selva Rejo",
  shortName: "Selva Rejo",
  initials: "SR",
  role: "M.Sc. Data Science Student",
  headline: "Python Developer · Aspiring Data Analyst",
  location: "Chennai, Tamil Nadu, India",
  introduction:
    "I enjoy working with Python, exploring data, and building practical analytical and software solutions. I am currently developing my foundation in data science while applying my computer science background to real-world projects.",
  about:
    "I am a Computer Science graduate currently pursuing an M.Sc. in Data Science at Loyola College, Chennai. I am interested in Python programming, data analysis, statistics, and machine learning. I like understanding how data can help explain problems and support better decisions. Alongside data science, I have explored full-stack development and enjoy building useful applications from idea to implementation.",
  availability:
    "Available after 7:00 PM on weekdays and on weekends. Open to paid remote, hybrid, and flexible opportunities.",
  education: [
    {
      degree: "M.Sc. Data Science",
      institution: "Loyola College, Chennai",
      status: "Currently pursuing",
      period: "Present"
    },
    {
      degree: "B.Sc. Computer Science",
      institution: "Bharathidasan University",
      status: "Completed",
      period: "Completed"
    }
  ],
  experience: [
    {
      company: "LETSIFY SIGMA4SOLUTIONS",
      role: "Full Stack Developer Intern",
      period: "May 2025 – June 2025",
      location: "Karaikudi",
      note: "Internship experience. A detailed responsibilities summary can be added after confirming the work completed."
    }
  ],
  social: {
    github: "https://github.com/selva-r07",
    linkedin: "https://www.linkedin.com/in/r-selva-rejo-b-sc-5609a22a1"
  },
  resume: {
    path: "/R_Selva_Rejo_Resume.pdf",
    available: true
  },
  contactEmail: "selvarejo118@gmail.com",
  skills: [
    { title: "Programming", items: ["Python", "Java", "TypeScript", "JavaScript"] },
    { title: "Data Science", items: ["Pandas", "NumPy", "Matplotlib", "Scikit-learn", "Data Analysis", "Exploratory Data Analysis", "Statistics Fundamentals"] },
    { title: "Database", items: ["SQL", "PostgreSQL", "Supabase"] },
    { title: "Development", items: ["FastAPI", "Next.js", "Node.js", "React", "Git", "GitHub"] },
    { title: "Tools", items: ["Jupyter Notebook", "VS Code", "Render"] }
  ],
  projects: [
    {
      slug: "student-academic-analytics",
      featured: true,
      name: "Student Academic Performance & Analytics Management System",
      category: "Data Analytics · Python · Backend",
      description:
        "A student-focused analytics application built around academic records, data processing, performance analysis, and risk assessment.",
      overview:
        "The project explores how student academic records can be organized and analysed through a Python-based application. It brings together data handling, backend APIs, and a database layer to support an academic analytics workflow.",
      problem:
        "Academic information can be spread across records and spreadsheets, making it harder to review performance consistently. This project focuses on creating a structured workflow for managing and analysing those records.",
      technologies: ["Python", "Pandas", "NumPy", "FastAPI", "Supabase", "PostgreSQL", "Render"],
      repository: "https://github.com/selva-r07/student-analytics",
      demo: "",
      status: "Project showcase",
      verifiedFeatures: [
        "Python-based academic data processing",
        "Pandas and NumPy for working with structured data",
        "FastAPI backend",
        "Supabase / PostgreSQL database integration",
        "Backend deployment using Render"
      ],
      note:
        "Review the repository and update this feature list with the exact implemented functionality before using it as a final technical case study."
    }
  ]
} as const;

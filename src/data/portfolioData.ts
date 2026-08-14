export const profile = {
  name: "Sushil Kumar Swain",
  role: "Full Stack Web Developer",
  headline: "Full Stack Developer specialized in building scalable web applications",
  subheadline:
    "MCA candidate at Lovely Professional University with hands-on experience shipping responsive full-stack products across PHP, MySQL, JavaScript and Python — plus a strong foundation in network security.",
  location: "Cuttack, Odisha, India 754221",
  email: "sushilswain045@gmail.com",
  phone: "+91 7849089629",
  linkedin: "https://linkedin.com/in/sushil-swain",
  github: "https://github.com/Sushil-Swain",
  resumeUrl: "/resume.pdf",
};

export const experience = [
  {
    company: "Freelance",
    role: "Full Stack Web Developer",
    period: "May 2025 – Jul 2025",
    location: "Remote",
    points: [
      "Developed responsive full-stack web applications using HTML, CSS, JavaScript, PHP and MySQL, integrating frontend interfaces with backend functionality.",
      "Implemented user authentication, form validation, database connectivity and CRUD operations for reliable application workflows.",
      "Optimized SQL queries and backend processes while performing testing and debugging to improve application performance and reliability.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
  },
  {
    company: "RAJ Technical Services",
    role: "Intern | Web Developer",
    period: "Jan 2025 – Apr 2025",
    location: "Odisha, India",
    points: [
      "Developed and maintained responsive web applications with a focus on usability, performance and cross-device compatibility.",
      "Integrated REST APIs and backend services to enable dynamic data exchange and application functionality.",
      "Performed application testing, debugging and issue resolution to improve stability and user experience.",
      "Collaborated with team members using Git/GitHub throughout the development lifecycle.",
    ],
    stack: ["REST APIs", "JavaScript", "Git", "GitHub"],
  },
];

export const projects = [
  {
    title: "NetScanPro",
    category: "Security",
    period: "June 2026 – July 2026",
    description:
      "GUI-based network scanning tool built on Python and Nmap for host discovery and port scanning, automating reconnaissance to identify live hosts, open ports and running services with structured vulnerability reports.",
    tags: ["Python", "Nmap", "Tkinter", "Linux", "Networking"],
    repo: "https://github.com/Sushil-Swaim/NetScanPro",
    live: "",
  },
  {
    title: "LetsChill",
    category: "Web",
    period: "May 2025 – June 2025",
    description:
      "Responsive business website with product showcase, inquiry forms and dynamic content management, backed by PHP and MySQL for form handling and data storage, optimized for mobile responsiveness and cross-browser compatibility.",
    tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    repo: "",
    live: "http://letschill.io/",
  },
];

export const projectFilters = ["All", "Web", "Security"];

export const techStack = [
  { category: "Programming", items: ["Java", "Python", "JavaScript", "PHP"] },
  { category: "Databases", items: ["MySQL", "MongoDB", "PostgreSQL"] },
  { category: "Networking & Security", items: ["TCP/IP", "DNS", "HTTP/HTTPS", "SOC Basics", "Log Analysis", "Incident Response"] },
  { category: "Tools", items: ["Nmap", "Nessus", "Wireshark", "OpenVAS", "Kali Linux", "Git", "GitHub", "VS Code"] },
  { category: "Core Concepts", items: ["DSA", "OOP", "DBMS", "OS", "REST APIs"] },
  { category: "Systems & Soft Skills", items: ["Windows", "Linux", "Analytical Thinking", "Problem Solving", "Communication"] },
];

export const certificates = [
  { title: "Network Security & Ethical Hacking Essentials", issuer: "Lovely Professional University", date: "July 2026" },
  { title: "Hone Communication and Public Speaking Skills for Successful Career", issuer: "Lovely Professional University", date: "Mar 2026" },
  { title: "DSA With Java", issuer: "Apna College", date: "Dec 2025" },
];

export const education = [
  {
    school: "Lovely Professional University",
    degree: "Master of Computer Applications",
    score: "TGPA: 7.02",
    period: "2025 – Present",
    location: "Phagwara, Punjab",
  },
  {
    school: "Utkal University",
    degree: "Bachelor of Computer Applications",
    score: "CGPA: 8.32",
    period: "2022 – 2025",
    location: "Bhubaneswar, Odisha",
  },
  {
    school: "Salipur Higher Secondary School",
    degree: "12th (Science)",
    score: "Percentage: 68%",
    period: "2020 – 2022",
    location: "Cuttack, Odisha",
  },
  {
    school: "Nandini Nodal Bidyaniketan",
    degree: "Matriculation",
    score: "Percentage: 56%",
    period: "2019 – 2020",
    location: "Cuttack, Odisha",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

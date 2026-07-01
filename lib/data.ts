export const personalInfo = {
  name: "MHR Ahamed",
  title: "Cybersecurity Researcher & Full-Stack Developer",
  roles: [
    "Cybersecurity Researcher",
    "AI Enthusiast",
    "Full-Stack Developer",
    "IT Professional",
  ],
  email: "Rihamarh0@gmail.com",
  phone: "+94 760418618",
  location: "Ampara, Sri Lanka",
  github: "https://github.com/Rihamhanifa",
  githubName: "Ahamed MHR",
  linkedin: "https://linkedin.com/in/Riham-Hanifa",
  linkedinName: "Ahamed MHR",
  bio: "Motivated and detail-oriented undergraduate student pursuing a Bachelor of Information Technology at the University of Moratuwa, with a strong interest in Artificial Intelligence, Cybersecurity, and Full-Stack Development. Skilled in programming with hands-on experience in machine learning and cybersecurity at MARSTECH. Seeking opportunities to apply technical expertise in IT, software development, and cybersecurity.",
  cvPath: "/Rihams-CV.pdf",
};

export const stats = [
  { value: "3+", label: "Years Experience" },
  { value: "10+", label: "Certifications" },
  { value: "2", label: "Degrees Ongoing" },
];

export const education = [
  {
    degree: "Bachelor of Information Technology (External)",
    institution: "University of Moratuwa",
    location: "Moratuwa, Sri Lanka",
    period: "2025 – Present",
    icon: "🎓",
  },
  {
    degree: "Cyber Security Degree",
    institution: "Mars Tech International (Pvt) Ltd",
    location: "Mawanella, Sri Lanka",
    period: "2023 – Present",
    icon: "🔐",
  },
  {
    degree: "Artificial Intelligence Degree",
    institution: "Mars Tech International (Pvt) Ltd",
    location: "Mawanella, Sri Lanka",
    period: "2023 – Present",
    icon: "🤖",
  },
  {
    degree: "NVQ Level 4 – National Certificate in Professional English",
    institution: "Technical College – Sammanthurai",
    location: "Sri Lanka",
    period: "2025 – Present",
    icon: "📚",
  },
];

export const certifications = [
  { name: "CEH v11", full: "Certified Ethical Hacker", issuer: "Mars Tech International" },
  { name: "Ethical Hacker", full: "Ethical Hacker", issuer: "Cisco", date: "Jul 2025" },
  { name: "Network Defense", full: "Network Defense", issuer: "Cisco", date: "Jul 2025" },
  { name: "Network Security", full: "Network Support and Security", issuer: "Cisco", date: "Aug 2025" },
  { name: "Cyber Threats", full: "Cyber Threat Management", issuer: "Cisco", date: "Jun 2024" },
  { name: "Cybersecurity", full: "Introduction to Cybersecurity", issuer: "Cisco", date: "Jun 2024" },
  { name: "IoT", full: "Introduction to IoT", issuer: "Cisco", date: "Jul 2023" },
  { name: "Data Science", full: "Introduction to Data Science", issuer: "Cisco", date: "Jun 2024" },
  { name: "Networking Basics", full: "Networking Basics", issuer: "Cisco", date: "Jul 2025" },
  { name: "Net Addressing", full: "Network Addressing & Troubleshooting", issuer: "Cisco", date: "Jul 2025" },
];

export const projects = [
  {
    title: "POS System",
    description:
      "A fully functional Point of Sale system for small businesses enabling inventory management, sales tracking, and dynamic reporting. Features user authentication and role-based access control.",
    tech: ["Laravel", "PHP", "MySQL", "HTML5", "CSS3", "Git"],
    github: "https://github.com/Rihamhanifa/Point-Of-Sale-System",
    live: null,
    icon: "💳",
    color: "violet" as const,
  },
  {
    title: "Network Vulnerability Scanner",
    description:
      "An automated network scanning tool that identifies open ports, running services, and potential vulnerabilities across a target network. Generates detailed reports with remediation suggestions.",
    tech: ["Python", "Nmap", "Bash", "Linux", "JSON"],
    github: null,
    live: null,
    icon: "🔍",
    color: "cyan" as const,
  },
  {
    title: "AI Threat Detection System",
    description:
      "A machine learning model trained to classify network traffic as normal or malicious in real time. Uses anomaly detection algorithms to flag suspicious activity and alert administrators.",
    tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib"],
    github: null,
    live: null,
    icon: "🤖",
    color: "violet" as const,
  },
  {
    title: "Secure File Encryption Tool",
    description:
      "A desktop utility for encrypting and decrypting files using AES-256. Features a clean GUI, password-protected key management, and a secure file-shredding module.",
    tech: ["Python", "Tkinter", "Cryptography", "AES-256"],
    github: null,
    live: null,
    icon: "🔐",
    color: "cyan" as const,
  },
  {
    title: "CTF Challenge Writeups",
    description:
      "A collection of detailed write-ups for Capture The Flag challenges covering web exploitation, reverse engineering, network forensics, and privilege escalation techniques.",
    tech: ["Kali Linux", "Metasploit", "Wireshark", "Burp Suite"],
    github: null,
    live: null,
    icon: "🚩",
    color: "violet" as const,
  },
  {
    title: "Student Management System",
    description:
      "A web-based student management platform with attendance tracking, grade management, and exam scheduling. Built with a responsive interface and role-based access for admins and teachers.",
    tech: ["PHP", "MySQL", "Bootstrap", "JavaScript", "AJAX"],
    github: null,
    live: null,
    icon: "🎓",
    color: "cyan" as const,
  },
];

export const skillGroups = [
  {
    category: "Cybersecurity",
    color: "violet" as const,
    items: [
      "Ethical Hacking",
      "Vulnerability Assessment",
      "Network Defense",
      "Incident Response",
      "Penetration Testing",
      "Malware Analysis",
    ],
  },
  {
    category: "Networking",
    color: "cyan" as const,
    items: [
      "TCP/IP",
      "Subnetting",
      "Cisco Devices",
      "Secure Net Config",
      "Wireshark",
      "Nmap",
    ],
  },
  {
    category: "Programming",
    color: "violet" as const,
    items: ["Python", "Java", "PHP", "Laravel", "Bash", "PowerShell"],
  },
  {
    category: "Tools & Systems",
    color: "cyan" as const,
    items: [
      "Metasploit",
      "VMware",
      "VirtualBox",
      "Git",
      "Linux Admin",
      "Windows Admin",
    ],
  },
];

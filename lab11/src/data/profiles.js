// Developer data used by ProfileList. Profile 4 has no "skills" field and
// profile 5 has no "isAvailable" field, to prove the default prop values work.
const profiles = [
  {
    id: 1,
    name: "Ali Raza",
    role: "Front-End Developer",
    level: 80,
    isAvailable: true,
    skills: ["React", "CSS", "JavaScript"],
    email: "ali@example.com",
  },
  {
    id: 2,
    name: "Sara Khan",
    role: "Full Stack Developer",
    level: 92,
    isAvailable: false,
    skills: ["Node.js", "Express", "MongoDB", "React"],
    email: "sara@example.com",
  },
  {
    id: 3,
    name: "Usman Tariq",
    role: "Back-End Developer",
    level: 70,
    isAvailable: true,
    skills: ["Python", "Django", "PostgreSQL"],
    email: "usman@example.com",
  },
  {
    id: 4,
    name: "Ayesha Malik",
    role: "UI/UX Designer",
    level: 55,
    isAvailable: false,
    // no skills field: ProfileCard falls back to the default []
    email: "ayesha@example.com",
  },
  {
    id: 5,
    name: "Bilal Ahmed",
    role: "Mobile Developer",
    level: 65,
    // no isAvailable field: ProfileCard falls back to the default true
    skills: ["React Native", "Kotlin", "Firebase"],
    email: "bilal@example.com",
  },
];

export default profiles;

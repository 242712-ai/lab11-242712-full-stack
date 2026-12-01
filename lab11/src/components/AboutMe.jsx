import styles from "./AboutMe.module.css";

// Variables shown with { }
const name = "hamza";
const department = "Computer Science";
const semester = 5;
const startYear = 2024;
const openToWork = true; // change to false: the "Open to work" message disappears
const skills = ["HTML", "CSS", "JavaScript", "React", "Node.js", "Git"];

// Calculated outside the component function
const today = new Date().toLocaleDateString();
const currentHour = new Date().getHours();

// A function call used inside JSX
function formatName(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// Inline style object with camelCase properties
const cardStyle = {
  backgroundColor: "#ffffff",
  borderLeft: "6px solid #2563eb",
  borderRadius: "10px",
  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
  padding: "1.5rem",
};

function AboutMe() {
  return (
    <>
      {/* About Me section: demonstrates JSX expressions */}
      <section className={styles.about} style={cardStyle}>
        <h2 className={styles.heading}>About Me</h2>
        <p className={styles.greeting}>
          {currentHour < 12 ? "Good morning" : "Good afternoon"}! Today is {today}.
        </p>
        <p>
          My name is <strong>{formatName(name)}</strong>. I study{" "}
          <strong>{department}</strong> and I am in semester <strong>{semester}</strong>.
        </p>
        <p>
          I started in {startYear}, so I will graduate in <strong>{startYear + 4}</strong>.
        </p>
        {openToWork && <p className={styles.openToWork}>Open to work</p>}
        <h3 className={styles.subheading}>My skills</h3>
        <ul className={styles.skills}>
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>
    </>
  );
}

export default AboutMe;

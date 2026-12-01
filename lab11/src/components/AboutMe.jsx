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
  borderRadius: "20px",
  boxShadow: "0 20px 40px rgba(49, 46, 129, 0.12)",
  padding: "2rem",
};

function AboutMe() {
  return (
    <>
      {/* About Me section: demonstrates JSX expressions */}
      <section className={styles.about} style={cardStyle}>
        <div className={styles.avatar}>{formatName(name).charAt(0)}</div>

        <div className={styles.content}>
          <p className={styles.greeting}>
            {currentHour < 12 ? "Good morning" : "Good afternoon"}! · {today}
          </p>
          <h2 className={styles.heading}>About Me</h2>
          <p className={styles.text}>
            My name is <strong>{formatName(name)}</strong>. I study{" "}
            <strong>{department}</strong> and I am in semester <strong>{semester}</strong>.
          </p>

          <div className={styles.facts}>
            <div className={styles.fact}>
              <span className={styles.factValue}>{startYear}</span>
              <span className={styles.factLabel}>Started</span>
            </div>
            <div className={styles.fact}>
              <span className={styles.factValue}>{startYear + 4}</span>
              <span className={styles.factLabel}>Graduation</span>
            </div>
            <div className={styles.fact}>
              <span className={styles.factValue}>{semester}</span>
              <span className={styles.factLabel}>Semester</span>
            </div>
          </div>

          {openToWork && <p className={styles.openToWork}>● Open to work</p>}

          <h3 className={styles.subheading}>My skills</h3>
          <ul className={styles.skills}>
            {skills.map((skill) => (
              <li key={skill} className={styles.skill}>
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export default AboutMe;

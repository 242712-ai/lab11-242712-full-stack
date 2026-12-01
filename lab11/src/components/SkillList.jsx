import SkillBadge from "./SkillBadge";
import styles from "./SkillList.module.css";

function SkillList({ skills, badgeColor }) {
  if (skills.length === 0) {
    return <p className={styles.empty}>No skills listed</p>;
  }

  return (
    <ul className={styles.list}>
      {skills.map((skill) => (
        <li key={skill}>
          <SkillBadge label={skill} color={badgeColor} />
        </li>
      ))}
    </ul>
  );
}

export default SkillList;

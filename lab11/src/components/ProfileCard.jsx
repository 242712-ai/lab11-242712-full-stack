import SkillList from "./SkillList";
import styles from "./ProfileCard.module.css";

function ProfileCard({
  name,
  role,
  level,
  isAvailable = true,
  skills = [],
  email,
  onContact,
  children,
}) {
  // Conditional class names: base card class + available / unavailable accent
  const cardClass = `${styles.card} ${isAvailable ? styles.available : styles.unavailable}`;

  return (
    <article className={cardClass}>
      <h3 className={styles.name}>{name}</h3>
      <p className={styles.role}>{role}</p>
      <p className={styles.email}>{email}</p>

      <div className={styles.levelLabel}>
        <span>Skill level</span>
        <span>{level}%</span>
      </div>
      <div className={styles.levelTrack}>
        {/* Inline style: the width depends on the level prop */}
        <div className={styles.levelBar} style={{ width: `${level}%` }} />
      </div>

      {/* Grey badges for unavailable developers, default colour otherwise */}
      <SkillList skills={skills} badgeColor={isAvailable ? undefined : "#94a3b8"} />

      {children && <div className={styles.extra}>{children}</div>}

      {!isAvailable && <p className={styles.status}>Not available</p>}

      <button
        className={styles.button}
        onClick={() => onContact(name)}
        disabled={!isAvailable}
      >
        Contact
      </button>
    </article>
  );
}

export default ProfileCard;

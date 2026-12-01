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
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <article className={cardClass}>
      <div className={styles.top}>
        <div className={styles.avatar}>{initials}</div>
        <span className={styles.status}>{isAvailable ? "Available" : "Not available"}</span>
      </div>

      <div>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.role}>{role}</p>
        <a className={styles.email} href={`mailto:${email}`}>
          {email}
        </a>
      </div>

      <div>
        <div className={styles.levelLabel}>
          <span>Skill level</span>
          <span className={styles.levelValue}>{level}%</span>
        </div>
        <div className={styles.levelTrack}>
          {/* Inline style: the width depends on the level prop */}
          <div className={styles.levelBar} style={{ width: `${level}%` }} />
        </div>
      </div>

      {/* Grey badges for unavailable developers, default colour otherwise */}
      <SkillList skills={skills} badgeColor={isAvailable ? undefined : "#9ca3af"} />

      {children && <div className={styles.extra}>{children}</div>}

      <button
        className={styles.button}
        onClick={() => onContact(name)}
        disabled={!isAvailable}
      >
        {isAvailable ? "Contact" : "Unavailable"}
      </button>
    </article>
  );
}

export default ProfileCard;

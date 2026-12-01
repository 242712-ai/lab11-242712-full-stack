import ProfileCard from "./ProfileCard";
import styles from "./ProfileList.module.css";

function ProfileList({ profiles, mentorId, onContact }) {
  return (
    <section className={styles.wrapper}>
      <h2 className={styles.heading}>Our Developers</h2>
      <div className={styles.grid}>
        {profiles.map((profile) => (
          <ProfileCard
            key={profile.id}
            name={profile.name}
            role={profile.role}
            level={profile.level}
            isAvailable={profile.isAvailable}
            skills={profile.skills}
            email={profile.email}
            onContact={onContact}
          >
            {profile.id === mentorId && <p>🏆 Mentor of the month</p>}
          </ProfileCard>
        ))}
      </div>
    </section>
  );
}

export default ProfileList;

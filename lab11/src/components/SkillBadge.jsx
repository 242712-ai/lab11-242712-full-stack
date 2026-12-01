// Reusable badge. Its colour comes from a prop with a default value,
// and is applied with an inline style.
function SkillBadge({ label, color = "#2563eb" }) {
  const badgeStyle = {
    display: "inline-block",
    backgroundColor: color,
    color: "#ffffff",
    borderRadius: "999px",
    padding: "0.15rem 0.65rem",
    fontSize: "0.8rem",
  };

  return <span style={badgeStyle}>{label}</span>;
}

export default SkillBadge;

// Reusable badge. Its colour comes from a prop with a default value,
// and is applied with an inline style.
function SkillBadge({ label, color = "#4f46e5" }) {
  const badgeStyle = {
    display: "inline-block",
    backgroundColor: `${color}1a`,
    color: color,
    border: `1px solid ${color}40`,
    borderRadius: "8px",
    padding: "0.2rem 0.65rem",
    fontSize: "0.78rem",
    fontWeight: 500,
  };

  return <span style={badgeStyle}>{label}</span>;
}

export default SkillBadge;

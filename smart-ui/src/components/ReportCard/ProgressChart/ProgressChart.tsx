import "./ProgressChart.css";

export const ProgressChart = ({
  percentage,
  size,
}: {
  percentage: number;
  size: number;
}) => {
  // Calculate the dash offset to represent the progress
  const dashOffset = 251.2 - (251.2 * percentage) / 100;

  // Color ranges for the progress circle
  // 0 - 40% red
  // 40 - 70% yellow
  // 70 - 100% green

  const mainColor =
    percentage < 40 ? "#FBD7D7" : percentage < 70 ? "#F8FBD7" : "#E2FBD7";

  const progressColor =
    percentage < 40 ? "#B53434" : percentage < 70 ? "#B59134" : "#34B53A";

  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      {/* Main circle */}
      <circle cx="50" cy="50" r="40" fill={mainColor} />

      {/* Progress circle */}
      <circle
        cx="50"
        cy="50"
        r="40"
        fill="none"
        strokeWidth="10"
        stroke={progressColor}
        strokeLinecap="round"
        strokeDasharray="251.2"
        strokeDashoffset={dashOffset}
        transform="rotate(-90, 50, 50)"
      />

      {/* Percentage text */}
      <text
        x="50"
        y="50"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="20"
        fill={progressColor}
        fontWeight={500}
      >
        {percentage}%
      </text>
    </svg>
  );
};

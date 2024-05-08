export const ProgressChart = ({
  percentage,
  size,
  color,
}: {
  percentage: number;
  size: number;
  color: string;
}) => {
  const radius = size / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <svg
      width={size + 20}
      height={size + 20}
      className="flex items-center justify-center text-center"
    >
      <circle
        cx={radius}
        cy={radius}
        r={radius}
        fill="transparent"
        stroke={color}
        strokeWidth="4"
        strokeDasharray={strokeDasharray}
        strokeDashoffset={strokeDashoffset}
      />
    </svg>
  );
};

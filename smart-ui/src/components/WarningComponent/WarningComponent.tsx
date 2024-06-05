import { useState } from "react";
import "./WarningComponent.css";

interface WarningComponentProps {
  fontsDetected: number;
  warningDescription: string;
  suggestedColors: number[][];
}

const WarningComponent: React.FC<WarningComponentProps> = ({
  fontsDetected,
  warningDescription,
  suggestedColors,
}) => {
  const [hoveredColor, setHoveredColor] = useState<number[]>([]);
  const [toolTipText, setToolTipText] = useState("");

  const handleMouseEnter = (color: number[]) => {
    setHoveredColor(color);
    setToolTipText(`RGB(${color[0]}, ${color[1]}, ${color[2]})`);
  };

  const handleMouseLeave = () => {
    setHoveredColor([]);
    setToolTipText("");
  };

  return (
    <div className="warning-container">
      {fontsDetected > 0 && (
        <p className="mb-[10px]">
          Fonts detected: <span className="font-bold">{fontsDetected}</span>
        </p>
      )}
      {fontsDetected < 4 && fontsDetected > 1 && (
        <p className="mb-[10px]">
          Great! Having a variety from one to three fonts is a great option for
          your design.
        </p>
      )}
      <p>{warningDescription}</p>
      {suggestedColors && suggestedColors.length > 0 && (
        <div className="color-suggestion">
          <p>Suggested colors:</p>
          {suggestedColors.map((color, index) => (
            <div
              key={index}
              className="color-box"
              onMouseEnter={() => handleMouseEnter(color)}
              onMouseLeave={handleMouseLeave}
              style={{
                backgroundColor: `rgb(${color[0]}, ${color[1]}, ${color[2]})`,
              }}
            >
              {hoveredColor.toString() === color.toString() && (
                <div className="color-suggestion-tool-tip">{toolTipText}</div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WarningComponent;

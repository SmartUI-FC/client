import React, { useRef, useEffect } from "react";
import "./ImageReview.css";

interface Coordinate {
  x: number;
  y: number;
}

interface DrawXOnImageProps {
  imageUrl: string;
  coordinates: Coordinate[];
}

const DrawXOnImage: React.FC<DrawXOnImageProps> = ({
  imageUrl,
  coordinates,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;
    const img = new Image();

    img.src = imageUrl;
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      context.drawImage(img, 0, 0);

      // Set styles for the circle
      context.strokeStyle = "red";
      context.lineWidth = 2;
      context.globalAlpha = 0.5; // Set opacity

      // Draw a circle at each coordinate
      coordinates.forEach(({ x, y }) => {
        context.beginPath();
        context.fillStyle = "red"; // Set fill style to red
        context.arc(x, y, 50, 0, 2 * Math.PI); // Draw a circle with a radius of 50
        context.fill();
      });

      context.globalAlpha = 1; // Reset opacity
    };
  }, [imageUrl, coordinates]);

  return <canvas ref={canvasRef} className="canvas-fit-parent" />;
};

export default DrawXOnImage;

import React from "react";
import "./ImageReview.css";
import DrawXOnImage from "./DrawXOnImage";

interface ImageReviewProps {
  image: any;
  locations: number[][];
}

const ImageReview: React.FC<ImageReviewProps> = ({ image, locations }) => {
  const coordinates = locations.map((location: number[]) => {
    return { x: location[0], y: location[1] };
  });

  return (
    <div className="image-review">
      <div className="image-review-inner shadow-md">
        <DrawXOnImage imageUrl={image} coordinates={coordinates} />{" "}
      </div>
    </div>
  );
};

export default ImageReview;

import React from "react";
import "./ImageReview.css";

interface ImageReviewProps {
  image: any;
}

const ImageReview: React.FC<ImageReviewProps> = ({ image }) => {
  return (
    <div className="image-review">
      <div className="image-review-inner shadow-md">
        <img src={image} alt="Review Image" />
      </div>
    </div>
  );
};

export default ImageReview;

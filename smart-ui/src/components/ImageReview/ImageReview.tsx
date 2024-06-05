import React from "react";
import "./ImageReview.css";
import DrawXOnImage from "./DrawXOnImage";

interface ImageReviewProps {
  image: any;
}

const ImageReview: React.FC<ImageReviewProps> = ({ image }) => {
  return (
    <div className="image-review">
      <div className="image-review-inner shadow-md">
        <DrawXOnImage
          imageUrl={image}
          coordinates={[
            { x: 500, y: 100 },
            { x: 200, y: 300 },
            { x: 400, y: 600 },
            // add more coordinates as needed
          ]}
        />{" "}
      </div>
    </div>
  );
};

export default ImageReview;

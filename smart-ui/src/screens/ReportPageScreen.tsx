import React from "react";
import TopBar from "../components/TopBar/TopBar";
import { CardsGroup } from "../components/CardsGroup/CardsGroup";
import ImageReview from "../components/ImageReview/ImageReview";
import "./ReportPageScreen.css";

export const ReportPageScreen = () => {
  const [image, setImage] = React.useState<string | null>(null);

  React.useEffect(() => {
    setImage(sessionStorage.getItem("selectedImage"));
  }, []);

  return (
    <div className="report-page-container">
      <TopBar />
      <div className="card-image-container">
        <CardsGroup />
        <ImageReview image={image} />
      </div>
    </div>
  );
};

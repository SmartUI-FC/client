import React from "react";
import TopBar from "../components/TopBar/TopBar";
import { CardsGroup } from "../components/CardsGroup/CardsGroup";
import ImageReview from "../components/ImageReview/ImageReview";
import "./ReportPageScreen.css";
import image from "./imgonline-com-ua-Compressed-1ZK1OktF5BP6.jpg";

export const ReportPageScreen = () => {
  // const [image, setImage] = React.useState<string | null>(null);

  // React.useEffect(() => {
  //   setImage(sessionStorage.getItem("selectedImage"));

  //   const timer = setTimeout(() => {
  //     document
  //       .getElementById("cards-group")
  //       ?.scrollIntoView({ behavior: "smooth" });
  //   }, 1000);
  //   return () => clearTimeout(timer);
  // }, []);

  return (
    <div className="report-page-container">
      <TopBar />
      <div className="card-image-container">
        <ImageReview image={image} />
        <div id="cards-group" className="mt-9 mx-10">
          {/* <CardsGroup /> */}
        </div>
      </div>
    </div>
  );
};

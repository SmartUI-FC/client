import { useLocation } from "react-router-dom";
import { ReportCard } from "../ReportCard/ReportCard";
import "./CardsGroup.css";

export const CardsGroup = () => {
  const location = useLocation();
  const data = location.state?.data;

  const cardsInfo = [
    {
      reportHeader: "Components visual alignment",
      reportSuggestions:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore et magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      progress: 50,
    },
    {
      reportHeader: "Color consistency",
      reportSuggestions:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore et magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      progress: 100,
    },
    {
      reportHeader: "Font consistency",
      reportSuggestions:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore et magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      progress: 25,
    },
  ];

  console.log(data);

  return (
    <div className="cards-group-container">
      {cardsInfo.map((cardInfo, index) => {
        return (
          <ReportCard
            key={index}
            reportHeader={cardInfo.reportHeader}
            reportSuggestions={cardInfo.reportSuggestions}
            progress={cardInfo.progress}
          />
        );
      })}
    </div>
  );
};

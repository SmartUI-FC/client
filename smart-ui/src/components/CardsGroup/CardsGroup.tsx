import { useLocation } from "react-router-dom";
import { ReportCard } from "../ReportCard/ReportCard";
import "./CardsGroup.css";

export const CardsGroup = () => {
  const location = useLocation();
  const data = location.state?.data;

  console.log(data);

  return (
    <div className="cards-group-container">
      {data.modular_scores.map((modular_score: any, index: number) => {
        // Create variables inside the map method
        const reportHeader = modular_score.name;
        const spacedReportHeader = reportHeader
          .replace(/([A-Z])/g, " $1")
          .trim();

        const reportSuggestions = modular_score.warnings;
        console.log(reportSuggestions);

        const progress = modular_score.score * 100; // Assuming you need to scale the score
        const roundedScore = Math.round(progress);

        return (
          <ReportCard
            key={index}
            reportHeader={spacedReportHeader}
            reportSuggestions={reportSuggestions}
            progress={roundedScore}
          />
        );
      })}
    </div>
  );
};

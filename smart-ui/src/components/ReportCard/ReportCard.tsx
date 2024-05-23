import { useState } from "react";
import { ProgressChart } from "./ProgressChart/ProgressChart";
import "./ReportCard.css";

export const ReportCard = ({
  reportHeader,
  reportSuggestions,
  progress,
}: {
  reportHeader: string;
  reportSuggestions: any[];
  progress: number;
}) => {
  const [showReportSuggestions, setShowReportSuggestions] =
    useState<boolean>(false);

  const handleShowReportSuggestions = () => {
    setShowReportSuggestions(!showReportSuggestions);
  };

  console.log(reportSuggestions);

  return (
    <button
      className="report-card hover shadow-md"
      onClick={handleShowReportSuggestions}
    >
      <div className="report-card-inner">
        <div className="report-info-top">
          <h2>{reportHeader}</h2>
          <ProgressChart percentage={progress} size={50} />
        </div>
        <div
          className={`report-info-suggestions ${
            showReportSuggestions ? "show" : ""
          }`}
        >
          {showReportSuggestions ? (
            <ul>
              {reportSuggestions.map((suggestion: any, index: number) => (
                <li key={index}>{reportSuggestions[index].description}</li>
              ))}
            </ul>
          ) : (
            ""
          )}
        </div>
      </div>
    </button>
  );
};

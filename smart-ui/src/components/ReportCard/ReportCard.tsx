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
              {(() => {
                const seenDescriptions = new Set();
                return reportSuggestions.map(
                  (suggestion: any, index: number) => {
                    if (
                      reportHeader === "Visual Alignment Scorer" &&
                      index > 2
                    ) {
                      return null;
                    }
                    if (!seenDescriptions.has(suggestion.description)) {
                      seenDescriptions.add(suggestion.description);
                      return <li key={index}>{suggestion.description}</li>;
                    }
                    return null;
                  }
                );
              })()}
            </ul>
          ) : (
            ""
          )}
        </div>
      </div>
    </button>
  );
};

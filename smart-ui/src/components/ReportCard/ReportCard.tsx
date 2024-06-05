import { useState } from "react";
import { ProgressChart } from "./ProgressChart/ProgressChart";
import "./ReportCard.css";
import WarningComponent from "../WarningComponent/WarningComponent";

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
          <h2 className="text-[#0049AD] font-bold">{reportHeader}</h2>
          <ProgressChart percentage={progress} size={50} />
        </div>
        <div
          className={`report-info-suggestions ${
            showReportSuggestions ? "show" : ""
          }`}
        >
          {showReportSuggestions ? (
            reportSuggestions && reportSuggestions.length > 0 ? (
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
                        return (
                          <WarningComponent
                            key={suggestion.index}
                            warningDescription={suggestion.description}
                            suggestedColors={suggestion?.colors_suggested}
                            fontsDetected={suggestion?.fonts_detected}
                          />
                        );
                      }
                      return null;
                    }
                  );
                })()}
              </ul>
            ) : (
              <p>No suggestions given</p>
            )
          ) : (
            ""
          )}
        </div>
      </div>
    </button>
  );
};

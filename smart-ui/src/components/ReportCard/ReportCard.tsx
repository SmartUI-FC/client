import React, { useState } from "react";
import { ProgressChart } from "./ProgressChart/ProgressChart";
import "./ReportCard.css";

export const ReportCard = ({
  reportHeader,
  reportSuggestions,
  progress,
}: {
  reportHeader: string;
  reportSuggestions: string;
  progress: number;
}) => {
  const [showReportSuggestions, setShowReportSuggestions] =
    useState<boolean>(false);

  const handleShowReportSuggestions = () => {
    setShowReportSuggestions(!showReportSuggestions);
  };

  return (
    <div
      className="report-card hover shadow-md"
      onClick={handleShowReportSuggestions}
    >
      <div className="report-card-inner">
        <div className="report-info-top">
          <h2>{reportHeader}</h2>
          <ProgressChart percentage={progress} size={20} color="red" />
        </div>
        <div
          className={`report-info-suggestions ${
            showReportSuggestions ? "show" : ""
          }`}
        >
          {showReportSuggestions ? <p>{reportSuggestions}</p> : ""}
        </div>
      </div>
    </div>
  );
};

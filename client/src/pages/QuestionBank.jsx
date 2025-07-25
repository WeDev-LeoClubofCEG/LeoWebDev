import React from "react";
import "./QuestionBank.css";

const QuestionBank = () => {
  const folderLinks = {
    "AC TECH": "https://drive.google.com/drive/folders/1PZucjQPj3xVLGoLI17WNHjiMJFZ1AYzX",
    "CEG": "https://drive.google.com/drive/folders/1tkB5ivu1IVQsf3YlFZZSfkq3SoUKky4h",
    "SAP": "https://drive.google.com/drive/folders/1I83MfLzv3IVmYsCekXtQlTlXNdQ-kio2"
  };

  return (
    <div className="question-bank">
      <h1 className="qb-title">Question Bank</h1>
      <div className="folder-grid">
        {Object.entries(folderLinks).map(([name, url]) => (
          <a
            key={name}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="folder-card"
          >
            <span className="folder-name">{name}</span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default QuestionBank;

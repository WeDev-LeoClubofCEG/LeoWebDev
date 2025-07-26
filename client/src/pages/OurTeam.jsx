import React from "react";
import "./OurTeam.css";

// Load Board of Directors images
const boardImages = import.meta.glob(
  "../assets/LEO BOARD OF DIRECTORS 2025-26/*.{jpg,jpeg,JPG,JPEG,png,PNG}",
  {
    eager: true,
    import: "default",
    query: "?url",
  }
);

// Load Deputy Directors images
const deputyImages = import.meta.glob(
  "../assets/LEO DEPUTY DIRECTORS 2025-26/*.{jpg,jpeg,JPG,JPEG,png,PNG}",
  {
    eager: true,
    import: "default",
    query: "?url",
  }
);

// Common parser for filename: "1_KAVIYA SANTHANAM_PRESIDENT.JPG"
const parseImageData = (imageModules) =>
  Object.entries(imageModules)
    .map(([path, src]) => {
      const fileName = path.split("/").pop();

      const match = fileName.match(
        /^(\d+)_([\w\s]+)_([\w\s]+)_?\.(jpg|jpeg|png)$/i
      );
      if (!match) return null;

      const position = parseInt(match[1], 10);
      const name = match[2].trim();
      const role = match[3].trim();

      return {
        src,
        position,
        name,
        role,
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.position - b.position);

const boardMembers = parseImageData(boardImages);
const deputyDirectors = parseImageData(deputyImages);

const OurTeam = () => {
  return (
    <div className="our-team-container">
      <h1 className="team-heading">Board of Directors 2025-26</h1>
      <div className="team-grid">
        {boardMembers.map((member, index) => (
          <div className="team-card" key={index}>
            <img src={member.src} alt={member.name} className="team-img" />
            <h3 className="team-name">LEO {member.name}</h3>
            <p className="team-role">{member.role}</p>
          </div>
        ))}
      </div>

      <h1 className="team-heading">Deputy Directors 2025-26</h1>
      <div className="team-grid">
        {deputyDirectors.map((member, index) => (
          <div className="team-card" key={index}>
            <img src={member.src} alt={member.name} className="team-img" />
            <h3 className="team-name">LEO {member.name}</h3>
            <p className="team-role">{member.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurTeam;

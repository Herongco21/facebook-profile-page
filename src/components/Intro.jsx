import React from 'react';
import '../styles/App.css';

function Intro({ details }) {
  return (
    <div className="card">
      <h2>Intro</h2>
      <p>{details.location}</p>
      <p>{details.work}</p>
      <p>{details.education}</p>
    </div>
  );
}

export default Intro;
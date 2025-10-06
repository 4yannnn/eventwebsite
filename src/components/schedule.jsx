import React from "react";
function schedule({ schedule }) {
  return (
    <div className="schedule">
        <h2>Event Schedule</h2>
        <ul>
            {schedule.map((item, index) => (
                <li key={index}>
                    <strong>{item.time}</strong>: {item.activity}
                </li>
            ))}
        </ul>
        <ul>
            {schedule.map((item, index) => (
                <li key={index}>
                    <strong>{item.time}</strong>: {item.activity}
                </li>
            ))}
        </ul>
    </div>
  );
}

export default schedule;
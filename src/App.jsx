import React from "react";
import Header from "./components/header";
import Footer from "./components/footer";
import EventDetails from "./components/eventdetails";
import Schedule from "./components/schedule";

function App() {
  const eventSchedule = [
    { time: "09:00 AM", activity: "Registration & Breakfast" },
    { time: "10:00 AM", activity: "Opening Keynote" },
    { time: "11:00 AM", activity: "Tech Trends Panel" },
    { time: "12:30 PM", activity: "Lunch Break" },
    { time: "01:30 PM", activity: "Workshops" },
    { time: "03:00 PM", activity: "Networking Session" },
    { time: "04:00 PM", activity: "Closing Remarks" },
  ];

  return (
    <div className="App">
      <Header />
      <main>
        <EventDetails />
        <Schedule schedule={eventSchedule} />
      </main>
      <Footer />
    </div>
  );
}

export default App;     
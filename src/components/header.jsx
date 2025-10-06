import React from "react";
function Header() {
  return (
    <header className="header">
      <h1>Event Management System</h1>
        <nav>       
            <a href="/">Home</a> |
            <a href="/about"> About</a> |
            <a href="/events"> Events</a> |
            <a href="/contact"> Contact</a>
        </nav>  
    </header>
  );
}           

export default Header;
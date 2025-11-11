import React from "react";

export default function Navbar() {
  return (
    <nav>
      <div>
        <a href="/"><img src="/media/mixlr.jpg" alt="Mixlr logo" height="35" /></a>
      </div>

      <div className="links">
        <a href="#" className="solutions">Solutions</a>
        <a href="#" className="solutions">Use cases</a>
        <a href="#" className="solutions">Customers</a>
        <a href="#" className="solutions">Listen</a>
        <a href="#" className="solutions">Pricing</a>
        <a href="#" className="solutions">Login</a>

        <div className="started">
          <a href="#"><i className="fa-solid fa-plus past" aria-hidden="true"></i></a>
          <a href="#" className="get">Get Started</a>
        </div>
      </div>
 </nav>
  );
}
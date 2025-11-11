import React from "react";

export default function Footer() {
  return (
    <section>
      <footer>
        <div><img src="/media/image.png" alt="Mixlr footer logo" height="100" /></div>

        <div className="get2">
          <div className="desk">
            <a href="#"><i className="fa-brands fa-facebook-f face" aria-hidden="true"></i></a>
            <a href="#"><i className="fa-brands fa-x-twitter face1" aria-hidden="true"></i></a>
            <a href="#"><i className="fa-brands fa-instagram face1" aria-hidden="true"></i></a>
          </div>

          <div className="script">
            <a href="#" className="solutions">Pricing</a>
            <a href="#" className="solutions">Blog</a>
            <a href="#" className="solutions">Support</a>
            <a href="#" className="solutions">Careers</a>
            <a href="#" className="solutions">Terms of Use</a>
            <a href="#" className="solutions">Privacy Policy</a>
          </div>

          <div className="many">© Mixlr Ltd 2025 - All rights reserved</div>
        </div>
      </footer>
    </section>
  );
}
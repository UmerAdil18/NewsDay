import React from "react";
import { Link } from "react-router-dom";

const Sidebar = (props) => {
  return (
    <div
      className="offcanvas offcanvas-start show text-bg-dark border-top border-light"
      tabIndex="-1"
      id="offcanvasDark"
      aria-labelledby="offcanvasDarkLabel"
      style={{ width: "17%", top: "56px" }}
      data-bs-backdrop="false"
      data-bs-scroll="true"
    >
      <div className="offcanvas-header">
        <h5 className="offcanvas-title" id="offcanvasDarkLabel">
          {props.heading}
        </h5>
      </div>
      <div className="offcanvas-body">
        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
          <li className="nav-item">
            <Link className="nav-link" to="/sports">
              Sports
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/entertainment">
              Entertainment
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/health">
              Health
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/business">
              Business
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/science">
              Science
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link" to="/technology">
              Technology
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;

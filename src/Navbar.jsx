import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div>
      <h1>Welcome to Vehicle App</h1>
      <nav>
        <ul>
          <li>
            <Link to="/bikes">Bikes</Link>
          </li>
          <li>
            <Link to="/trucks">Trucks</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Navbar;

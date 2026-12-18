import React from "react";
import { Link, Outlet } from "react-router-dom";
import PageNav from "../components/PageNav";

function Women() {
  const womenItems = ["Grooming", "Shirt", "Trouser", "Jewellery"];

  return (
    <div>
      <PageNav />

      <h3>Women Items:</h3>

      <ul>
        {womenItems.map((item, index) => (
          <li key={index}>
            <Link to={`/women/${item}`}>{item}</Link>
          </li>
        ))}
      </ul>

      <Outlet />
    </div>
  );
}

export default Women;

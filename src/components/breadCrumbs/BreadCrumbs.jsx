import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function BreadCrumbs() {
  const { pathname } = useLocation();

  return (
    <div className="breed flex items-center justify-center">
      <div className="flex z-10 text-4xl">
        <Link to={"/"}>
          <h2 className="text-white">Home-</h2>
        </Link>

        <p className="text-gray-400">{pathname.slice(1)}</p>
      </div>
    </div>
  );
}

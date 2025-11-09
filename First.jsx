import React from "react";
import Second from "./Second";

export default function First() {
  return (
    <div className="context">
      First component
      <Second />
    </div>
  );
}
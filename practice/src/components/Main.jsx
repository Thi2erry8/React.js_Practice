import React from "react";
import StudentCard from "./props/StudentCard";

export default function () {
  return (
    <div>
      <StudentCard name="Jonathan" age={23} formation="React.js" />
      <StudentCard name="Thierry" age={21} formation="Symfony" />
      <StudentCard name="Augustin" age={18} formation="Angular" />
    </div>
  );
}

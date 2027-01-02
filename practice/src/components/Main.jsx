import React from "react";
import StudentCard from "./props/StudentCard";

export default function Main() {
  return (
    <div>
      <StudentCard
        name="Jonathan"
        age={23}
        formation="React.js"
        isActive={true}
      />
      <StudentCard
        name="Thierry"
        age={21}
        formation="Symfony"
        isActive={false}
      />
      <StudentCard
        name="Augustin"
        age={18}
        formation="Angular"
        isActive={true}
      />
    </div>
  );
}

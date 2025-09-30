"use client"

import { useState } from "react";
import { Button } from "./ui/button";

const CustomButton = (props: any) => {
  const [selected, setSelected] = useState(false);

  const handleClick = () => {
    setSelected(!selected);
  };
  return (
    <Button
      variant={selected ? "ghost" : "secondary"}
      size="sm"
      className="w-full justify-start"
    >
      {props.name}
    </Button>
  );
};

export default CustomButton;


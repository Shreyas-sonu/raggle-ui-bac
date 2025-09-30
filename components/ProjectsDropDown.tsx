"use client"

import React from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Project } from "@/components/types/ProjectTypes";

interface RagDropDownProps {
  projects: Project[];
  defaultProject: Project | null;
  handleSelectProject: (projectName: string) => void;
}

const RagsDropDown: React.FC<RagDropDownProps> = ({
  projects,
  defaultProject,
  handleSelectProject,
}) => {
  return (
    <Select
      defaultValue={defaultProject?.name}
      onValueChange={(value: string) => handleSelectProject(value)}
    >
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Select chatbot" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Select Project</SelectLabel>
          {projects.map(item => (
            <SelectItem
              key={item.id}
              value={item.name}
              className="flex flex-row space-x-2"
            >
              {item.icon ? <item.icon className="w-4 h-4" /> : null}
              {item.name}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

export default RagsDropDown;


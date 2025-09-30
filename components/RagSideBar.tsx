"use client"

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import Link from "next/link";
import {
  GlobeIcon,
  MixerHorizontalIcon,
  GearIcon,
  RocketIcon,
  MagicWandIcon,
} from "@radix-ui/react-icons";
import RagsDropDown from "./ProjectsDropDown";
import { loadProjects } from "@/lib/services/projects";
import { Project } from "@/components/types/ProjectTypes";
import { useRouter } from "next/navigation";
import { PlusIcon } from "@radix-ui/react-icons";
const sideBarConstans = {
  DETAILS: "details",
  DATAFILES: "datafiles",
  APPEARANCE: "appearance",
  CONFIGURE: "configure",
  ACTIONS: "actions",
  SETTINGS: "settings",
};

const menuItems = [
  {
    label: "Builder",
    icon: MixerHorizontalIcon,
    route: "configure",
    constant: sideBarConstans.CONFIGURE,
  },
  {
    label: "Knowledge Base",
    icon: GlobeIcon,
    route: "datafiles",
    constant: sideBarConstans.DATAFILES,
  },
  {
    label: "Appearance",
    icon: MagicWandIcon,
    route: "appearance",
    constant: sideBarConstans.APPEARANCE,
  },
  {
    label: "Actions",
    icon: RocketIcon,
    route: "actions",
    constant: sideBarConstans.ACTIONS,
  },
  {
    label: "Settings",
    icon: GearIcon,
    route: "settings",
    constant: sideBarConstans.SETTINGS,
  },
];

type selectedOptionType =
  | "details"
  | "datafiles"
  | "configure"
  | "actions"
  | "settings"
  | "appearance";

const RenderProjects = ({ projectId }: { projectId: number }) => {
  const router = useRouter();
  const { data: session } = useSession<any>();
  const [projects, setProjects] = useState<any[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const loadProjectsWrapper = async () => {
    if (!session) return;
    try {
      const res = await loadProjects(session);
      setProjects([{ id: "create", name: "Create", icon: PlusIcon }, ...res]); // Add "Create Project" option
    } catch (err) {
      console.error("Error loading projects:", err);
    }
  };

  const handleSelectProject = (projectName: string): void => {
    const project = projects.find(proj => proj.name === projectName) || null;
    if (project && project.id === "create") {
      router.push("/rag/new"); // Navigate to project creation page
    } else if (project) {
      setSelectedProject(project);
      router.push(`/rag/manage/configure/${project.id}`);
    }
  };

  useEffect(() => {
    loadProjectsWrapper();
  }, [session]);

  useEffect(() => {
    const currentProject =
      projects.find((proj: Project) => proj.id == projectId) || null;
    setSelectedProject(currentProject);
  }, [projects.length, projectId]);

  return (
    <div className="mx-4 mt-4">
      {projects.length > 0 && selectedProject && (
        <RagsDropDown
          projects={projects}
          defaultProject={selectedProject}
          handleSelectProject={handleSelectProject}
        />
      )}
    </div>
  );
};

interface RagSideBarProps {
  selectedOption: selectedOptionType;
  projectId: number;
}

export function RagSideBar({ selectedOption, projectId }: RagSideBarProps) {
  const renderMenuItem = (item: any) => (
    <Link key={item.route} href={`/rag/manage/${item.route}/${projectId}`}>
      <Button
        variant="ghost"
        size="lg"
        className={cn(
          "w-full justify-start font-semibold text-lg mb-2",
          selectedOption === item.constant
            ? "bg-black text-white"
            : "hover:bg-black hover:text-white"
        )}
      >
        <item.icon className="w-4 h-4 mr-2" />
        {item.label}
      </Button>
    </Link>
  );

  return (
    <div className={cn("pb-12")}>
      <RenderProjects projectId={projectId} />
      <div className="space-y-16 py-2 min-h-screen">
        <div className="px-4 py-2">
          <div className="font-bold text-lg">Chatbot</div>
          <div className="space-y-8 py-2">
            {menuItems.map(item => renderMenuItem(item))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default RagSideBar;


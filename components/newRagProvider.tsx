
import React, { createContext, useContext, useState, ReactNode } from "react";

interface Project {
  id: number;
  name: string;
}

interface ProjectContextType {
  projects: Project[];
  currentProject: Project | null;
  addProject: (project: Project) => void;
  removeProject: (projectId: number) => void;
  updateProject: (updatedProject: Project) => void;
  selectProject: (projectId: number) => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

interface ProjectProviderProps {
  children: ReactNode;
}

export const ProjectProvider: React.FC<ProjectProviderProps> = ({
  children,
}) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);

  const addProject = (project: Project) => {
    setProjects([...projects, project]);
  };

  const removeProject = (projectId: number) => {
    setProjects(projects.filter(project => project.id !== projectId));
  };

  const updateProject = (updatedProject: Project) => {
    setProjects(
      projects.map(project =>
        project.id === updatedProject.id ? updatedProject : project
      )
    );
  };

  const selectProject = (projectId: number) => {
    const project = projects.find(project => project.id === projectId) || null;
    setCurrentProject(project);
  };

  return (
    <ProjectContext.Provider
      value={{
        projects,
        currentProject,
        addProject,
        removeProject,
        updateProject,
        selectProject,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

export const useProject = (): ProjectContextType => {
  const context = useContext(ProjectContext);
  if (context === undefined) {
    throw new Error("useProject must be used within a ProjectProvider");
  }
  return context;
};


"use client";

import React from "react";
import { useState, useEffect } from "react";
import { Label } from "@radix-ui/react-label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import {
  LayersIcon,
  PlayIcon,
  StopIcon,
  RocketIcon,
  TrashIcon,
} from "@radix-ui/react-icons";

import RagsDropDown from "@/components/ProjectsDropDown";
import { loadProjects } from "@/lib/services/projects";
import { Project } from "@/components/types/ProjectTypes";
import { useSession } from "next-auth/react";
import { loadChatbots } from "@/lib/services/chatbots";
import { RagConfigType } from "@/components/types/ProjectTypes";
import { prepareRagTask, isRagTrainingReady } from "@/lib/services/rag";
import ChatWindow from "@/components/ChatWindow";
import { ChatInterface } from "@/components/ChatWindow";
import Packager from "./Packager";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useToast } from "@/components/ui/use-toast";
import { Toaster } from "@/components/ui/toaster";
const ChatBotDrawer = () => {
  return (
    <DrawerContent>
      <DrawerHeader>
        <DrawerTitle>Are you absolutely sure?</DrawerTitle>
        <DrawerDescription>This action cannot be undone.</DrawerDescription>
      </DrawerHeader>
      <DrawerFooter>
        <Button>Submit</Button>
        <DrawerClose>
          <Button variant="outline">Cancel</Button>
        </DrawerClose>
      </DrawerFooter>
    </DrawerContent>
  );
};

const ChatBotSelect = ({ ragConfig }: { ragConfig: RagConfigType }) => {
  return (
    <SheetContent
      side="bottom"
      className="w-[800px] sm:w-[800px] bg-gray-100 dark:bg-gray-900 p-6 rounded-lg shadow-lg mx-[50%]"
    >
      <div className="border-b border-gray-300 dark:border-gray-700 pb-4 mb-4">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          {ragConfig.agent_name}
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Chat with {ragConfig.agent_name}
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-md p-4 shadow-inner">
        <ChatInterface chatbotId={ragConfig.id} />
      </div>
    </SheetContent>
  );
};
const ChatBotActions = ({
  ragConfig,
  trainingReady,
}: {
  ragConfig: RagConfigType;
  trainingReady: boolean;
}) => {
  const { toast } = useToast();
  const { data: session } = useSession<any>();
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const hours = date.getHours().toString();
    const minutes = date.getMinutes().toString();

    return `${hours.padStart(2, "0")}:${minutes.padStart(2, "0")}`; // Converts to 24-hour format without seconds
  };

  const prepareRagTaskWrapper = async () => {
    try {
      if (!trainingReady) {
        console.log("its not training readys");
        return;
      }
      const res = await prepareRagTask(session, {
        projectId: ragConfig.project_id,
        ragId: ragConfig.id,
      });
      console.log(res);
      toast({
        title: "Training Initiated",
        description: "you will receive a notification when training is complete",
      });
    } catch (err) {
      if (err.status == 409) {
        console.log("hello");
        toast({
          variant: "destructive",
          title: "Uh oh! Action Failed!",
          description: "Chatbot already in Training",
        });
      }
      console.log("error", err);
    }
  };

  return (
    <div>
      <Toaster />
      <div className="flex flex-col border-b-4">
        <div className="flex flex-row justify-between  mb-2">
          <div>
            <Label htmlFor="title">Agent Name</Label>
            <div className="text-3xl font-bold" id="title">
              {ragConfig.agent_name}
            </div>
          </div>
          <div className="text-xs flex flex-row space-x-4 font-semibold">
            <div>
              Created
              <br />
              Updated
            </div>
            <div>
              {formatDate(ragConfig.timestamp)}
              <br />
              {formatDate(ragConfig.updated_at)}
            </div>
          </div>
        </div>
        <div className="flex flex-row flex-wrap justify-start text-sm space-x-4 [&>*]:my-2">
          <Badge>Top K - {ragConfig.top_k}</Badge>
          <Badge>Chunk Size - {ragConfig.chunk_size}</Badge>
          <Badge>Retriever - {ragConfig.retriever_id}</Badge>
          <Badge>Filter - {ragConfig.filter_id}</Badge>
          <Badge>LLM - {ragConfig.llm_id}</Badge>
        </div>
      </div>
      <div>
        <div className="flex flex-row space-x-4 mt-3 text-l font-normal justify-around hover:cursor-pointer">
          <div
            className={`flex flex-row px-2 rounded-xl items-center space-x-1 ${
              trainingReady
                ? "hover:bg-slate-50 cursor-pointer text-black"
                : "bg-gray-200 cursor-not-allowed text-gray-400"
            } transition-colors duration-300 ease-in-out font-bold py-2`}
            onClick={trainingReady ? prepareRagTaskWrapper : () => {}}
          >
            <div>
              <PlayIcon />
            </div>
            <div>Prepare</div>
          </div>
          <div className="flex flex-row px-2 rounded-xl items-center space-x-1 hover:bg-slate-50 cursor-pointer transition-colors duration-300 ease-in-out  font-bold py-2">
            <div className="hover:cursor-pointer transform active:scale-75 transition-transform hover:scale-125">
              <RocketIcon />{" "}
            </div>
            <div>
              {" "}
              <Sheet>
                <SheetTrigger>Test</SheetTrigger>
                <div className="">
                  {/* <ChatBotDrawer/> */}
                  <ChatBotSelect ragConfig={ragConfig} />
                </div>
              </Sheet>
            </div>
          </div>
          {/* <div className="flex flex-row px-2 rounded-xl items-center space-x-1 hover:bg-slate-50 cursor-pointer transition-colors duration-300 ease-in-out  font-bold py-2">
            <div className="hover:cursor-pointer transform active:scale-75 transition-transform hover:scale-125"><TrashIcon/> </div>
            <div>delete</div>
          </div> */}
        </div>
      </div>
    </div>
  );
};

const Actions = ({ projectId }: { projectId: number }) => {
  const { data: session } = useSession<any>();
  const [projects, setProjects] = useState<Project[] | []>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [chatbot, setChatbot] = useState<RagConfigType>();
  const [trainingReady, setTrainingReady] = useState<boolean>(true);
  const loadProjectsWrapper = async () => {
    try {
      const res = await loadProjects(session);
      setProjects(res);
    } catch (err) {
      console.log(err);
    }
  };

  const loadChatbotsWrapper = async () => {
    try {
      const res = await loadChatbots(session, projectId);
      setChatbot(res);
    } catch (err) {
      console.log(err);
    }
  };

  const isRagTrainingReadyWrapper = async () => {
    try {
      const res = await isRagTrainingReady(session, projectId);
      setTrainingReady(res.ready);
    } catch (err) {
      console.log("error in getting training ready", err);
    }
  };

  const handleSelectProject = (projectName: string): void => {
    const project =
      projects.find((project) => project.name == projectName) || null;
    console.log(project);
    setSelectedProject(project);
  };

  useEffect(() => {
    if (!session) return;
    loadProjectsWrapper();
  }, [session]);

  useEffect(() => {
    if (!projects) return;
    const res =
      projects.find((project: Project) => project.id == projectId) || null;
    setSelectedProject(res);
    console.log("selected project", selectedProject);
  }, [projects]);

  useEffect(() => {
    if (!selectedProject) return;
    loadChatbotsWrapper();
    // isRagTrainingReadyWrapper();
  }, [selectedProject]);

  return (
    <div className="space-y-8">
      <div className="flex flex-row justify-between">
        <div>
          <div>Project: {selectedProject?.name}</div>
          <div className="text-sm opacity-50 ">{selectedProject?.app_id}</div>
        </div>
        {/* <div>
          {selectedProject && (
            <RagsDropDown
              projects={projects}
              defaultProject={selectedProject}
              handleSelectProject={handleSelectProject}
            />
          )}
        </div> */}
      </div>
      <div
  className="p-4 rounded-xl border border-gray-300 dark:border-gray-700 shadow-lg"
>
        {/* ux design by maithili */}
        {chatbot && (
          <ChatBotActions ragConfig={chatbot} trainingReady={trainingReady} />
        )}
      </div>
      <div>{chatbot && <Packager ragConfig={chatbot} />}</div>
    </div>
  );
};

export default Actions;


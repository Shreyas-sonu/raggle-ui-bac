"use client";

import React, { use } from "react";
import { set, z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "../../../../../components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import RagsDropDown from "@/components/ProjectsDropDown";
import { Skeleton } from "@/components/ui/skeleton"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Project, RagConfigType } from "@/components/types/ProjectTypes";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";
import { useAxiosInterceptor, axiosInstance } from "@/lib/axiosInstance";
import { useToast } from "@/components/ui/use-toast";
import PreviewChatWindow from "./PreviewChatWindow";
const formSchema = z.object({
    theme: z.string().min(2).max(50),
    position: z.string().min(2).max(200),
    size: z.string().min(2).max(200),
});

const ChatWidget = ({ projectId,setAppearance }: { projectId: number ,setAppearance:any}) => {
  useAxiosInterceptor();
  const { toast } = useToast();
  const router = useRouter();
  const { data: session, status } = useSession<any>();
  const [projects, setProjects] = useState<Project[] | []>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [ragConfig, setRagConfig] = useState<RagConfigType | null>(null);
  const [chatwidget, setChatWidget] = useState<any | null>(null);
  const [originalRagConfig, setOriginalRagConfig] =
    useState<RagConfigType | null>(null);
  const [originalChatWidget, setOriginalChatWidget] = useState<any | null>(null);
  const [metadata, setMetadata] = useState<{themes:Array<string>, positions: Array<string>, sizes: Array<string> } | null>(null);
  const handleAuthenticationFailed = () => {
    // router.push("/auth/signin")
  };
  const handleSelectProject = (projectName: string): void => {
    const project =
      projects.find((project) => project.name == projectName) || null;
    console.log(project);
    setSelectedProject(project);
  };
  const loadProjects = async () => {
    try {
      const res = await axiosInstance.get("/projects");
      console.log("res", res.data);
      setProjects(res.data);
    } catch (error) {
      console.error(error);
      handleAuthenticationFailed();
    }
  };
  const loadMetadata = async () => {
    try {
      const res = await axiosInstance.get("/metadata");
      console.log("metadata", res.data.chatwidget);
      setMetadata(res.data.chatwidget);
    } catch (error) {
      console.error(error);
      handleAuthenticationFailed();
    }
  };
  const loadRagConfig = async (projectId: number) => {
    try {
      const res = await axiosInstance.get(`ragconfig?project_id=${projectId}`);
      console.log("rag-config", res.data);
      setRagConfig(res.data);
      setOriginalRagConfig(res.data);
    } catch (error) {
      console.error(error);
      handleAuthenticationFailed();
    }
  };

    const loadChatWidget = async (projectId: number) => {
        try {
        const res = await axiosInstance.get(`ragconfig/chatwidget?project_id=${projectId}`);
        console.log("chat-widget", res.data);
        setChatWidget(res.data);
        setAppearance({...res.data});
        setOriginalChatWidget(res.data);
        } catch (error) {
        console.error(error);
        handleAuthenticationFailed();
        }
    };

  const resetConfigRag = () => {
    console.log("reset", originalRagConfig);
    // setRagConfig({...originalRagConfig})
  };
  const resetChatWidget = () => {
    console.log("reset", originalChatWidget);
    setChatWidget(originalChatWidget);
    setChatWidget({...originalChatWidget})
  }

  useEffect(() => {
    if (!session) return;
    loadProjects();
  }, [session, projectId]);

  useEffect(() => {
    const project = projects.find((project) => project.id == projectId) || null;
    console.log("selected", project);
    setSelectedProject(project);
  }, [projects]);

  useEffect(() => {
    if (selectedProject) {
      loadRagConfig(selectedProject.id);
      loadChatWidget(selectedProject.id);
    }
  }, [selectedProject]);
  useEffect(() => {
    if (projects.length > 0) loadMetadata();
    console.log("metadata", metadata);
  }, [projects]);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      // agentName: ragConfig?.agent_name,
      // systemPrompt: "",
      // topK: ragConfig?.top_k,
      // chunkSize: 512,
      // chatHistory: true
    },
  });
  async function handleChange(values: z.infer<typeof formSchema>) {
    //change keys values between form and api
    const data = {
      theme: values.theme,
        position: values.position,
        size: values.size,
    };
    //make patch call endpoint ragconfig
    setAppearance(data)
  }

  async function onSubmit(values: z.infer<typeof formSchema>) {
    //change keys values between form and api
    const data = {
      theme: values.theme,
        position: values.position,
        size: values.size,
    };
    //make patch call endpoint ragconfig
    try {
      const res = await axiosInstance.patch(
        `ragconfig/chatwidget?chat_widget_id=${chatwidget?.id}`,
        data
      );
      console.log("rag-config", res.data);
      toast({
        title: "Chatbot Configuration",
        description: "updated successfully",
      });
    } catch (error: any) {
      if (error?.response?.status == 401) {
        handleAuthenticationFailed();
      }
    }
  }
  return (
    <div className="space-y-4">
      <div className="flex flex-row justify-between">
        <div>
          <div>Project: {selectedProject?.name}</div>
          <div className="text-sm opacity-50 ">{selectedProject?.app_id}</div>
        </div>
       
      </div>
      {!chatwidget ?<div className="flex flex-col space-y-3">
      <Skeleton className="h-[125px] w-[250px] rounded-xl" />
      <div className="space-y-2">
        <Skeleton className="h-8 w-[250px]" />
        <Skeleton className="h-8 w-[200px]" />
        <Skeleton className="h-8 w-[250px]" />
        <Skeleton className="h-8 w-[200px]" />
      </div>
    </div> : (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} onMouseDown={form.handleSubmit(handleChange)} className="space-y-4">
           
            <div className="flex flex-col justify-between">
              <FormField
                control={form.control}
                name="theme"
                defaultValue={chatwidget?.theme}
                render={({ field: { value, onChange } }) => (
                  <FormItem>
                    <FormLabel>Select Theme</FormLabel>
                    <FormControl>
                      {/* <Input placeholder="chatgpt" {...field} /> */}
                      <Select defaultValue={value} onValueChange={onChange}>
                        <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Theme" />
                        </SelectTrigger>
                        <SelectContent>
                          {metadata?.themes.map((theme: any, index) => (
                            <SelectItem
                              key={index}
                              value={theme}
                            >
                              {theme}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                   
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="position"
                defaultValue={chatwidget?.position}
                render={({ field: { value, onChange } }) => (
                  <FormItem>
                    <FormLabel>Select Position</FormLabel>
                    <FormControl>
                      {/* <Input placeholder="chatgpt" {...field} /> */}
                      <Select defaultValue={value} onValueChange={onChange}>
                        <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Theme" />
                        </SelectTrigger>
                        <SelectContent>
                          {metadata?.positions.map((position: any,index) => (
                            <SelectItem key={index} value={position}>
                              {position}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="size"
                defaultValue={chatwidget?.size}      
                render={({ field: { value, onChange } }) => (
                  <FormItem>
                    <FormLabel>Select size</FormLabel>
                    <FormControl>
                      {/* <Input placeholder="chatgpt" {...field} /> */}
                      <Select defaultValue={value} onValueChange={onChange}>
                        <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Theme" />
                        </SelectTrigger>
                        <SelectContent>
                          {metadata?.sizes.map((size: any) => (
                            <SelectItem key={size} value={size}>
                              {size}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex justify-start space-x-4">
              <Button type="submit">Submit</Button>
              <Button type="reset" onClick={form.handleSubmit(handleChange)}>
                Preview
              </Button>
            </div>
          </form>
        </Form>
      )}
    </div>
  );
};


interface AppearanceProps {
  theme: 'dark' | 'light' | 'blue' | 'red';
  position: 'bottom-right' | 'bottom-left';
  size: 'small' | 'medium' | 'large';
}

const ChatWidgetWrapper = ({ projectId }: { projectId: number }) => {
  const [appearance, setAppearance] = useState<AppearanceProps>({
    theme: "light",
    position: "bottom-right",
    size: "medium",
  });
  return (
    <div className="flex flex-row h-screen">
  <ChatWidget projectId={projectId} setAppearance={setAppearance} />
  <div className="ml-20 border-l-4 px-4 h-full">
    <PreviewChatWindow appearance={appearance} />
  </div>
</div>
  )
}

export default ChatWidgetWrapper;



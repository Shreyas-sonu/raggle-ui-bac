"use client";

import React, { use } from "react";
import { z } from "zod";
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

const formSchema = z.object({
  agentName: z.string().min(2).max(50),
  systemPrompt: z.string().min(0).max(200),
  topK: z.number().min(1).max(10),
  chunkSize: z.number().min(1024).max(8192),
  chatHistory: z.string(),
  retriever: z.string(),
  filter: z.string(),
  llm: z.string(),
});

const RagConfigure = ({ projectId }: { projectId: number }) => {
  useAxiosInterceptor();
  const { toast } = useToast();
  const router = useRouter();
  const { data: session, status } = useSession<any>();
  const [projects, setProjects] = useState<Project[] | []>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [ragConfig, setRagConfig] = useState<RagConfigType | null>(null);
  const [originalRagConfig, setOriginalRagConfig] =
    useState<RagConfigType | null>(null);
  const [metadata, setMetadata] = useState<any | null>(null);
  const handleAuthenticationFailed = () => {
    router.push("/auth/signin")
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
      console.log("metadata", res.data);
      setMetadata(res.data);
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
  const resetConfigRag = () => {
    console.log("reset", originalRagConfig);
    // setRagConfig({...originalRagConfig})
  };
  const saveRagConfig = async (
    projectId: number,
    ragConfig: RagConfigType
  ) => {};
  useEffect(() => {
    if (!session) return;
    loadProjects();
  }, [session, projectId]);

  useEffect(() => {
    const project = projects.find((project) => project.id == projectId) || null;
    console.log("selected", project);
    if (projects.length > 0  && !project){
      router.push("/rag/manage/projects")
    }
    setSelectedProject(project);
  }, [projects]);

  useEffect(() => {
    if (selectedProject) {
      loadRagConfig(selectedProject.id);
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

  async function onSubmit(values: z.infer<typeof formSchema>) {
    //change keys values between form and api
    const data = {
      agent_name: values.agentName,
      system_prompt: values.systemPrompt,
      top_k: values.topK,
      chunk_size: values.chunkSize,
      chat_history: values.chatHistory,
      retriever_id: values.retriever,
      filter_id: values.filter,
      llm_id: values.llm,
    };
    //make patch call endpoint ragconfig
    try {
      const res = await axiosInstance.patch(
        `ragconfig?project_id=${selectedProject?.id}`,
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
        <div>
          {" "}
          {projects && (
            <RagsDropDown
              projects={projects}
              defaultProject={selectedProject}
              handleSelectProject={handleSelectProject}
            />
          )}
        </div>
      </div>
      {ragConfig && (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="agentName"
              defaultValue={ragConfig?.agent_name}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Agent Name</FormLabel>
                  <FormControl>
                    <Input placeholder="alexa" {...field} />
                  </FormControl>
                  <FormDescription>This is your Agent name.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="systemPrompt"
              defaultValue={ragConfig?.system_prompt}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>System Prompt</FormLabel>
                  <FormControl>
                    {/* <Input placeholder="chatgpt" {...field} /> */}
                    <Textarea placeholder="Custom System prompt" {...field} />
                  </FormControl>
                  <FormDescription>
                    This is your System Prompt (optional).
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex flex-row justify-between">
              <FormField
                control={form.control}
                name="retriever"
                defaultValue={ragConfig?.retriever_id}
                render={({ field: { value, onChange } }) => (
                  <FormItem>
                    <FormLabel>Select Retriever</FormLabel>
                    <FormControl>
                      {/* <Input placeholder="chatgpt" {...field} /> */}
                      <Select defaultValue={value} onValueChange={onChange}>
                        <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Theme" />
                        </SelectTrigger>
                        <SelectContent>
                          {metadata?.retrievers.map((retriever: any) => (
                            <SelectItem
                              key={retriever?.id}
                              value={retriever?.id}
                            >
                              {retriever?.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormDescription>
                      This is your Retriever Type
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="filter"
                defaultValue={ragConfig?.filter_id}
                render={({ field: { value, onChange } }) => (
                  <FormItem>
                    <FormLabel>Select Filter</FormLabel>
                    <FormControl>
                      {/* <Input placeholder="chatgpt" {...field} /> */}
                      <Select defaultValue={value} onValueChange={onChange}>
                        <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Theme" />
                        </SelectTrigger>
                        <SelectContent>
                          {metadata?.filters.map((filter: any) => (
                            <SelectItem key={filter?.id} value={filter?.id}>
                              {filter?.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormDescription>
                      This is your Chatbot Filter
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="llm"
                defaultValue={ragConfig?.llm_id}
                render={({ field: { value, onChange } }) => (
                  <FormItem>
                    <FormLabel>Select LLM</FormLabel>
                    <FormControl>
                      {/* <Input placeholder="chatgpt" {...field} /> */}
                      <Select defaultValue={value} onValueChange={onChange}>
                        <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Theme" />
                        </SelectTrigger>
                        <SelectContent>
                          {metadata?.llms.map((llm: any) => (
                            <SelectItem key={llm?.id} value={llm?.id}>
                              {llm?.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormDescription>
                      This is your LLM to power chatbot
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="topK"
              defaultValue={ragConfig?.top_k}
              render={({ field: { value, onChange } }) => (
                <FormItem>
                  <FormLabel>Top K : {value}</FormLabel>
                  <FormControl>
                    <Slider
                      min={1}
                      max={10}
                      step={1}
                      defaultValue={[value]}
                      onValueChange={(e) => {
                        onChange(e[0]);
                      }}
                    />
                  </FormControl>
                  <FormDescription>
                    This is a description for the price.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="chunkSize"
              defaultValue={ragConfig?.chunk_size}
              render={({ field: { value, onChange } }) => (
                <FormItem>
                  <FormLabel>Chunk Size : {value}</FormLabel>
                  <FormControl>
                    <Slider
                      min={1024}
                      max={1024*8}
                      step={1024}
                      defaultValue={[value]}
                      onValueChange={(e) => onChange(e[0])}
                    />
                  </FormControl>
                  <FormDescription>
                    This is a description for the price.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="chatHistory"
              defaultValue="yes"
              render={({ field: { value, onChange } }) => (
                <FormItem>
                  <FormLabel>Chat History</FormLabel>
                  <FormControl>
                    <RadioGroup
                      defaultValue={value}
                      onValueChange={onChange}
                      className="flex flex-row space-x-8"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="yes" id="option-one" />
                        <Label htmlFor="option-one">yes</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="no" id="option-two" />
                        <Label htmlFor="option-two">no</Label>
                      </div>
                    </RadioGroup>
                  </FormControl>
                  <FormDescription>
                    This is a description for the price.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex flex-row justify-between">
              <Button type="submit">Submit</Button>
              <Button type="reset" onClick={resetConfigRag}>
                Reset
              </Button>
            </div>
          </form>
        </Form>
      )}
    </div>
  );
};

export default RagConfigure;



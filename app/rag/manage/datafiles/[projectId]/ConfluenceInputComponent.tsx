"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { axiosInstance, useAxiosInterceptor } from "@/lib/axiosInstance";
import { useToast } from "@/components/ui/use-toast";  // Import useToast hook

const ConfluenceInputComponent = ({ projectId }: { projectId: number }) => {
  useAxiosInterceptor();
  const { toast } = useToast();  // Using the useToast hook
  const [space, setSpace] = useState({
    url: "",
    username: "",
    token: "",
    spaceName: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setSpace({ ...space, [field]: value });
  };

  const handleSubmit = async () => {
    try {
      console.log("Submitting space:", space);
      const data = {
        project_id: projectId,
        confl_url: space.url,
        confl_token: space.token,
        confl_space: space.spaceName,
        confl_uname: space.username,
      };

      const response = await axiosInstance.post(`/datasource/uploadconfl`, data);
      console.log(response.data);

      // Reset space state
      setSpace({
        url: "",
        username: "",
        token: "",
        spaceName: "",
      });

      // Show success toast using useToast
      toast({
        title: "Success",
        description: "Space added successfully!",
        
      });
    } catch (error) {
      console.error("Error adding space:", error);
      toast({
        title: "Error",
        description: "Failed to add space. Please try again.",
      
      });
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Configure Confluence Space</h2>

      <div className="border p-4 rounded-lg space-y-2">
        <Input
          placeholder="Confluence URL"
          value={space.url}
          onChange={(e) => handleInputChange("url", e.target.value)}
        />
        <Input
          placeholder="Username"
          value={space.username}
          onChange={(e) => handleInputChange("username", e.target.value)}
        />
        <Input
          type="password"
          placeholder="Token"
          value={space.token}
          onChange={(e) => handleInputChange("token", e.target.value)}
        />
        <Input
          placeholder="Space Name"
          value={space.spaceName}
          onChange={(e) => handleInputChange("spaceName", e.target.value)}
        />
      </div>

      <Button onClick={handleSubmit}>Save</Button>
      
    
    </div>
  );
};

export default ConfluenceInputComponent;



"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { TrashIcon } from "@radix-ui/react-icons";
import { axiosInstance, useAxiosInterceptor } from "@/lib/axiosInstance";
import { deleteDataFile } from "@/lib/services/datafiles";
import { DataFileProps } from "@/components/types/DatafilesTypes";
import { useToast } from "@/components/ui/use-toast";
import { useSession } from "next-auth/react";
const ConfluenceView = ({ projectId }: { projectId: number }) => {
  useAxiosInterceptor();
  
const { data: session } = useSession();
  const {toast }= useToast(); // Using the useToast hook
  const [spaces, setSpaces] = useState<any[]>([]); // Initially empty array

  useEffect(() => {
    const fetchSpaces = async () => {
      try {
        const response = await axiosInstance.get(`/datasource/confl/project?project_id=${projectId}`);
        console.log("Fetched spaces:", response.data);
        setSpaces(response.data); // Set fetched spaces into state
      } catch (error) {
        console.error("Error fetching spaces:", error);
      }
    };

    fetchSpaces();
  }, [projectId]); // Dependency array includes projectId to refetch on change

   const handleDelete = async(id: number) => {
    try {
        const res:DataFileProps = await deleteDataFile(session,id);
        setSpaces(spaces.filter((space) => space.id !== id));
        toast({
          title: "Message",
          description: `Space ${res.confl_space} has been deleted successfully`,
        })
      } catch (err) {
        console.log(err)
      }
    
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Confluence Spaces</h2>

      {spaces.length === 0 ? (
        <p className="text-gray-500">No Confluence spaces added.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-2 text-left font-semibold">Space Name</th>
                <th className="px-4 py-2 text-left font-semibold">Username</th>
                <th className="px-4 py-2 text-left font-semibold">URL</th>
                <th className="px-4 py-2 text-left font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {spaces.map((space) => (
                <tr key={space.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-2">{space.confl_space}</td>
                  <td className="px-4 py-2">{space.confl_uname}</td>
                  <td className="px-4 py-2 text-blue-500 truncate max-w-xs">{space.confl_url}</td>
                  <td className="px-4 py-2">
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => handleDelete(space.id)}
                    >
                      <TrashIcon />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ConfluenceView;




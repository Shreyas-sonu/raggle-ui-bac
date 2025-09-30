"use client"

import React, { useState } from 'react';
import { useSession } from "next-auth/react";
import RagSideBar from '@/components/RagSideBar';
import GeneralNavBar from '@/components/GeneralNavBar';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { deleteProject } from '@/lib/services/projects';
import { useAxiosInterceptor } from '@/lib/axiosInstance';

const Settings = ({ params }: { params: { projectId: number } }) => {
  useAxiosInterceptor();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [message, setMessage] = useState('');
  const { data: session } = useSession<any>();

  const handleDelete = async () => {
    setIsDeleting(true);
    setMessage('');

    try {
      // Call deleteProject with projectId
      const response = await deleteProject(session,params.projectId);

      if (response.status === 204) {  // No Content status
        setMessage('Chatbot deleted successfully.');
        setIsDialogOpen(false);
      } else {
        setMessage(`Failed to delete chatbot: ${response.data?.message || 'Unknown error'}`);
      }
    } catch (error) {
      setMessage('An error occurred while trying to delete the chatbot.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div>
      <div className="sticky top-0 z-50">
        <GeneralNavBar />
      </div>
      
      <div className="fixed flex flex-row w-screen h-screen">
        <div className="w-80">
          <RagSideBar selectedOption="settings" projectId={params.projectId} />
        </div>
        <div className="flex-grow mx-10 my-4">
          <div className="text-2xl font-bold border-b-2 pb-4">Delete Chatbot</div>
          
          <div className="mt-4">
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <button className="bg-red-500 text-white font-semibold px-4 py-2 rounded hover:bg-red-600">
                  Delete Chatbot
                </button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Confirm Deletion</DialogTitle>
                  <DialogDescription>
                    Are you sure you want to delete this chatbot? This action cannot be undone.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <button
                    className="bg-gray-300 text-gray-700 font-semibold px-4 py-2 rounded hover:bg-gray-400"
                    onClick={() => setIsDialogOpen(false)}
                    disabled={isDeleting}
                  >
                    Cancel
                  </button>
                  <button
                    className="bg-red-500 text-white font-semibold px-4 py-2 rounded hover:bg-red-600"
                    onClick={handleDelete}
                    disabled={isDeleting}
                  >
                    {isDeleting ? 'Deleting...' : 'Confirm Delete'}
                  </button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
          
          {message && <p className="mt-4 text-red-600">{message}</p>}
        </div>
      </div>
    </div>
  );
};

export default Settings;



"use client"

import React from 'react'
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from "@/components/ui/button"
import { ArrowUpIcon } from '@radix-ui/react-icons'
import DataFilesTable from './DataFilesTable'
import { useToast } from "@/components/ui/use-toast";
import { Toaster } from "@/components/ui/toaster";

import { axiosInstance,useAxiosInterceptor } from '@/lib/axiosInstance'

const DataManage = ({projectId}:{projectId:number}) => {
  useAxiosInterceptor()
  const [file, setFile] = useState<File | null>(null)
  const { toast } = useToast()
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setFile(event.target.files[0]);
    }
  };

  const handleUpload = async() => {
    if (!file) {
      toast({
        variant: "destructive",
        title: "Uh oh! Action Failed!",
        description: "Please select file to upload",
      });
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axiosInstance.post(`/datasource/uploadzip?project_id=${projectId}`, formData,{
        headers: {
            'Content-Type': 'multipart/form-data',
            'Access-Control-Allow-Origin': '*',
        }
    });

      if (response.status === 200) {
        toast({
          variant: "default",
          title: "Sucess",
          description: "File Uploaded successfully",
        });
      
      } else {
        toast({
          variant: "destructive",
          title: "Uh oh! Action Failed!",
          description: "Something went wrong try again later!",
        });
      
      }
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('An error occurred while uploading the file.');
    }
  }
  return (
    <div className='space-y-8 my-2'>
   
          <div className='flex flex-row space-x-4'>
            <div className="grid w-full max-w-lg items-center gap-1.5">
                <Label htmlFor="picture">Upload Files</Label>
                <Input 
                id="picture" 
                type="file" 
                className='hover:cursor-pointer' 
                accept='.zip'
                onChange={handleFileChange}
                />
                <p className='text-xs antialiased opacity-70'>upload zip files only(max 100mb).</p>
            </div>
            <div className='flex items-center'>
                <Button onClick={handleUpload}><ArrowUpIcon /> Upload</Button>
            </div>
         </div>
         {/* <div className='w-6/12'>
            <h2 className='text-xl font-bold'>Upload Files</h2>
            <p className='text-sm antialiased opacity-70'>All your uploaded data is below.</p>
          <DataFilesTable projectId={projectId}/>
         </div> */}
    </div>
  )
}

export default DataManage


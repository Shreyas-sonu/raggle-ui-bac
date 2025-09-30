"use client"

import React, { use } from 'react'
import { useState } from 'react'

import RagDetails from '../details/RagDetails'
import { SkeletonCard } from '@/components/SkeletonCard'

import GeneralNavBar from '@/components/GeneralNavBar'
import { useAxiosInterceptor,axiosInstance } from '@/lib/axiosInstance'
import { useSession } from 'next-auth/react';
import { useToast } from "@/components/ui/use-toast"
import { useRouter } from 'next/navigation'
import { set } from 'zod'


interface NewRagProps {
  name: string;
  description: string;
  owner_id: number;
}


const NewRag = () => {
  const router = useRouter();
  const { toast } = useToast()
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(false);
  useAxiosInterceptor();
  const handleRagCreate = async (newRag:NewRagProps) => {  
    setLoading(true);
    newRag.owner_id = session?.user?.id;
    console.log(newRag);
    try {
      const res = await axiosInstance.post('/projects', newRag);
      toast({
        title: `Project ${newRag.name} created successfully`,
        description: `App code: ${res.data.app_id}`,
      })
      setTimeout(() => {
        // Redirect to the desired page
        router.push('/manage/projects');
      }, 1000); // 1000 milliseconds = 1 second
      console.log(res);
    } catch (error) {
      console.error(error);
    }
    finally{
      setLoading(false);
    }
  }
  return (
    <div>
      <GeneralNavBar/>
      <div className='mx-4 w-screen flex flex-row justify-center'>
        {loading && <div className='my-10 w-6/12'><SkeletonCard/></div>}
        {!loading && <div className='my-10 w-6/12'><RagDetails handleRagCreate={handleRagCreate}/></div>}
      
      </div>
      
    </div>
    
  );
};

export default NewRag;


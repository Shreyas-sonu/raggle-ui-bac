"use client"

import React from 'react'
import { axiosInstance,useAxiosInterceptor } from '@/lib/axiosInstance'
import { useSession } from "next-auth/react"
import { useRouter } from 'next/navigation'
import { useState,useEffect } from 'react'
import { set } from 'zod'
import { loadProjects } from '@/lib/services/projects'
import {Project }from '@/components/types/ProjectTypes'
import { loadDataFiles } from '@/lib/services/datafiles'
import { DataTable } from './data-table'
import { columns } from "./columns"
import { DataFileProps } from '@/components/types/DatafilesTypes'
import { convertSize } from '@/lib/services/utils'

const DataFilesTable = ({projectId}:{projectId:number}) => {
  useAxiosInterceptor();
  const [projects,setProjects] = useState<Project[] | []>([]);
  const [selectedProject,setSelectedProject] = useState<Project | null>(null)
  const [datafiles,setDataFiles] = useState<DataFileProps[]>([]);
  const { data: session } = useSession<any>();
  const router = useRouter();
  const loadProjectsData = async() =>{
    try{
      const res =await loadProjects(session)
      setProjects(res)
    }
    catch(err){
      console.log(err)
    }
  }
  const loadDataFilesWrapper = async() =>{
    try{
      const res = await loadDataFiles(session,projectId)
      
      setDataFiles(res)
    }
    catch(err){
      console.log(err)
    }
  }

  useEffect(() => {
    if (!session) return;
    loadProjectsData()
  }
  , [axiosInstance,session])
  useEffect(() => {
    if(!projects) return;
    const res = projects.find((project:Project) => project.id == projectId) || null;
    setSelectedProject(res)
    },[projects])
  useEffect(() => {
    if (!selectedProject) return;
    loadDataFilesWrapper()
  },[selectedProject])
  return (
    <div>
      <DataTable columns={columns} data={datafiles}/>
    </div>
  )
}

export default DataFilesTable


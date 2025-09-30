"use client"

import { Payment, columns } from "./columns"
import { DataTable } from "./data-table"
import { Project } from "@/components/types/ProjectTypes"
import { useAxiosInterceptor, axiosInstance } from '@/lib/axiosInstance'
import { useState, useEffect } from "react"
import GeneralNavBar from "@/components/GeneralNavBar"
import Sidebar from "@/components/SideBar"
import { useSession } from "next-auth/react"
import { useRouter } from 'next/navigation'

const ProjectTable = () => {
  const router = useRouter();
  useAxiosInterceptor();
  const [data, setData] = useState<Project[] | []>([]);
  const { data: session } = useSession<any>();

  const getData = async () => {
    if (!session) return;
    const res = await axiosInstance.get('/projects')
    console.log(res.data)
    setData(res.data)
  }

  useEffect(() => {
    getData()
  }, [session])

  return (
    <div className="h-screen">
      <GeneralNavBar />
      
      <div className="flex flex-row">
        {/* Sidebar (Fixed) */}
        <div className="fixed h-full w-1/12">
          <Sidebar selectedOption={"manage"} />
        </div>

        {/* Data Table (Scrollable) */}
        <div className="ml-4/12 w-full overflow-y-auto py-10 h-[calc(100vh-4rem)]"> {/* Adjust height and width */}
          <div className="container mx-auto">
            <DataTable columns={columns} data={data} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectTable;



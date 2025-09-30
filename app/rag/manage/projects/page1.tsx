
import React from 'react'
import ProjectTable from './page'
import GeneralNavBar from '@/components/GeneralNavBar'
import Sidebar from '@/components/SideBar'
const ManageProjects = () => {
  return (
    <div className="fixed w-screen">
        <GeneralNavBar />
        <div className="flex flex-row">
            <div className="w-3/12">
            <Sidebar selectedOption={"manage"}/>
            </div>
            
        <div className="container mx-auto py-10 overflow-y-scroll">
            <ProjectTable/>
        </div>
        </div>
       
    </div>
  )
}

export default ManageProjects


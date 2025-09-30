
import React from 'react'
import RagSideBar from '@/components/RagSideBar'
import GeneralNavBar from '@/components/GeneralNavBar'
import KnowledgeBase from './KnowledgeBase'

const DataFiles = ({ params }: { params: { projectId: number } }) => {
  return (
    <div>
      <div className='sticky top-0 z-50'>
        <GeneralNavBar />
      </div>
      
      <div className='fixed flex flex-row w-screen h-screen'>
        <div className='w-80'>
          <RagSideBar selectedOption='datafiles' projectId={params.projectId} />
        </div>
        <div className='flex-grow mx-10 my-4'>
          <KnowledgeBase projectId={params.projectId} />
          {/* <DataManage projectId={params.projectId}/> */}
        </div>
      </div>
    </div>
  )
}

export default DataFiles



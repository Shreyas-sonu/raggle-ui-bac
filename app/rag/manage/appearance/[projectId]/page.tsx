
import React from 'react'
import RagSideBar from '@/components/RagSideBar'
import ChatWidgetWrapper from './ChatWidget'
import GeneralNavBar from '@/components/GeneralNavBar'
import PreviewChatWindow from './PreviewChatWindow'

const Appearance = ({ params }: { params: { projectId: number } }) => {
  return (
    <div className="fixed inset-0 flex flex-col h-screen w-screen overflow-hidden">
      <div className="sticky top-0 z-50">
        <GeneralNavBar />
      </div>

      <div className="flex flex-row w-full h-full">
        <div className="w-80">
          <RagSideBar selectedOption="appearance" projectId={params.projectId} />
        </div>
        <div className="w-6/12 mx-10 my-4 h-full">
          <ChatWidgetWrapper projectId={params.projectId} />
        </div>
      </div>
    </div>
  )
}

export default Appearance


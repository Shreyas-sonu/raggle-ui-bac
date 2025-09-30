"use client"

import React, { useState } from 'react'
import { GlobeIcon, FileTextIcon, Link2Icon, TextAlignLeftIcon,PlusIcon, ArchiveIcon, CubeIcon} from '@radix-ui/react-icons'
import DataManage from './DataManage'
import DataSourceView from './DataSourceView'
import { Button } from '@/components/ui/button'
import ConfluenceInputComponent from './ConfluenceInputComponent'
// Dummy components for different menu items

const WebsiteComponent = () => <div>Website Component Loaded</div>
const UrlListComponent = () => <div>URL List Component Loaded</div>
const TextComponent = () => <div>Text Component Loaded</div>

const KnowledgeBase = ({ projectId }: { projectId: number }) => {
  const [activeItem, setActiveItem] = useState<string | null>("document")
  const [showDataSourceView, setShowDataSourceView] = useState<boolean>(true)

  const handleItemClick = (item: string) => {
    setActiveItem(item)
  }

  const menuItems = [
    { icon: <FileTextIcon />, label: 'Document', value: 'document' },
    { icon: <CubeIcon />, label: 'Confluence', value: 'confluence' }, 
    { icon: <GlobeIcon />, label: 'Website', value: 'website' },
    { icon: <Link2Icon />, label: 'URL list', value: 'urllist' },
    { icon: <TextAlignLeftIcon />, label: 'Text', value: 'text' },
   // Add Confluence item here
  ]

  // Function to load corresponding component based on active item
  const renderComponent = (projectId:number) => {
    switch (activeItem) {
      case 'document':
        return <DataManage projectId={projectId} />
      case 'website':
        return <WebsiteComponent />
      case 'urllist':
        return <UrlListComponent />
      case 'text':
        return <TextComponent />
      case 'confluence':
        return <ConfluenceInputComponent projectId={projectId} />
      default:
        return <div>Please select an option from the menu.</div>
    }
  }

  const renderDataSources = (projectId:number) => {
   return ( <div className='flex'>
    <div className='flex flex-col text-left w-3/12 text-xl '>
      {menuItems.map((item) => (
        <div
          key={item.value}
          className={`flex flex-row items-center p-2 cursor-pointer ${
            activeItem === item.value ? 'bg-slate-300' : 'hover:bg-slate-300'
          }`}
          onClick={() => handleItemClick(item.value)}
        >
          <div className='mr-2'>{item.icon}</div>
          <div>{item.label}</div>
        </div>
      ))}
    </div>

    {/* Render corresponding component on the right side */}
    <div className='flex-grow p-4'>
      {renderComponent(projectId)}
    </div>
  </div>
   )
  }

  return (
    <div>
    <div className="text-4xl font-semibold mb-4">Knowledge Base</div>
    <div className='text-lg mb-4'>Add and manage data sources that form the AI's knowledge base. These data are used by the AI to respond to user queries.</div>
    <div className='flex flex-row-reverse font-bold text-xl'>
        <Button variant='outline' className=' font-semibold text-xl px-8 py-6' onClick={() => setShowDataSourceView(false)}> <PlusIcon  className='mr-4'/>New Data Source</Button>
        <Button variant="outline" className='font-semibold text-xl px-8 py-6 mx-4' onClick={() => setShowDataSourceView(true)}> <ArchiveIcon  className='mr-4'/>View</Button>

    </div>
    <div>
        {!showDataSourceView ? renderDataSources(projectId): <DataSourceView projectId={projectId}/>}
    </div>
   
    </div>
  )
}

export default KnowledgeBase


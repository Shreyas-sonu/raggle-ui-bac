"use client"

import React, { useState } from 'react'
import { FileTextIcon, GlobeIcon, TextAlignLeftIcon, Link2Icon, CubeIcon } from '@radix-ui/react-icons'
import DataFilesTable from './DataFilesTable'
import ConfluenceView from './views/ConfluenceView'

const DataSourceView = ({ projectId }: { projectId: number }) => {
    const [activeItem, setActiveItem] = useState<string | null>('documents')

    const handleItemClick = (item: { value: string }) => {
        setActiveItem(item.value)
    }

    const items = [
        { icon: <FileTextIcon />, label: 'Documents', value: 'documents' },
        { icon: <CubeIcon />, label: 'Confluence', value: 'confluence' }, 
        { icon: <GlobeIcon />, label: 'Website', value: 'website' },
        { icon: <TextAlignLeftIcon />, label: 'Text', value: 'text' },
        { icon: <Link2Icon />, label: 'URL List', value: 'urllist' },
    ]

    const renderDataSourceView = (projectId: number) => {
        switch (activeItem) {
            case 'documents':
                return <DataFilesTable projectId={projectId} />
            case 'website':
                return <div>Website Component Loaded</div>
            case 'text':
                return <div>Text Component Loaded</div>
            case 'urllist':
                return <div>URL List Component Loaded</div>
            case 'confluence':
                return <ConfluenceView projectId={projectId}/>
            default:
                return <div>Please select an option from the menu.</div>
        }
    }

    return (
        <div>
            <div className='flex flex-row items-center text-xl'>
                {items.map((item) => (
                    <div
                        key={item.value}
                        className={`flex flex-row items-center justify-center cursor-pointer px-8 hover:border-b-2 py-4 border-blue-500 w-2/12 ${activeItem === item.value ? 'border-b-2' : 'border-b-0'}`}
                        onClick={() => handleItemClick(item)}
                    >
                        <div className='mr-2'>{item.icon}</div>
                        <div>{item.label}</div>
                    </div>
                ))}
            </div>
            <div className='mt-4'>
                {renderDataSourceView(projectId)}
            </div>
        </div>
    )
}

export default DataSourceView


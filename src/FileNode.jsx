import React, {useState} from 'react'

export default function FileNode({node, onDelete}) {

    const [isOpened, setIsOpened] = useState(false)


    const handleClick = () => {
        if(node.isFolder)  {
            setIsOpened((prev) => !prev)
            console.log('deleted')
        }
    }

    return (
        <div>
            <div style = {{cursor: 'pointer'}}>
                <span onClick = {handleClick}>
                {node?.isFolder ? (isOpened ? '-'+ node.name : '+' + node.name) : '$' + node.name}
                </span>
                <span>
                    <button onClick = {() => onDelete(node)}>
                        Delete node
                    </button> 
                </span>
            </div>
            {
                isOpened && node.children?.map((child, index) => (
                    <FileNode key = {index} node = {child} onDelete = {onDelete} />
                ))
            }
        </div>
    )
}
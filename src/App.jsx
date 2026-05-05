import { useState } from 'react'
import React from 'react'
import FileNode from './FileNode'
import {data} from './sampleData'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [tree, setTree]  = useState(data)

  const deleteNode = (targetNode) => {
    console.log('deleteNode')
    const removeNode = (node) => {
      if(!node.children) return node;

      console.log("Testing")
      return {
        ...node, 
      children: node.children.filter((child) => child != targetNode).map(removeNode)
      }
    }
    setTree((prev) => {
      console.log(prev, removeNode(prev))
      removeNode(prev)
    })
   
  }

  

  return (
    <div>
            <h3>File Explorer</h3>
            <FileNode node={tree} onDelete={deleteNode} />
        </div>
  )
}

export default App

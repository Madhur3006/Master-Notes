/*Explain before coding
Data structure
todoList: [{
id: number;
todoContent: string
}, {}]
State shape

todo, setTodo
input, setInput 
editId, setEditId
ref for auto focus

Component breakdown
Header
Input Bar + Add/update button
list Items
 - todo
  --todoContent + Edit + delete 


Code in phases
Basic working version
Then optimize
*/

import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
  memo,
} from 'react'

/** Row component: memo avoids re-rendering every row when unrelated state (e.g. input) changes. */
const TodoItem = memo(function TodoItem({ todo, onEdit, onDelete }) {
  const handleEdit = useCallback(() => onEdit(todo), [onEdit, todo])
  const handleDelete = useCallback(() => onDelete(todo.id), [onDelete, todo.id])

  return (
    <li>
      <span>{todo.text}</span>
      <div>
        <button type="button" onClick={handleEdit}>
          Edit
        </button>
        <button type="button" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </li>
  )
})

export default function Todo() {
  const [todos, setTodos] = useState([])
  const [editId, setEditId] = useState(null)
  const [input, setInput] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current.focus()
  }, [])

  /** Stable identity for list children: keeps TodoItem from seeing new props every parent render when deps unchanged. */
  const handleUpdateAddTodo = useCallback(() => {
    if (!input.trim()) return

    if (editId !== null) {
      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === editId ? { ...todo, text: input } : todo,
        ),
      )
      setEditId(null)
    } else {
      setTodos((prev) => [...prev, { id: Date.now(), text: input }])
    }
    setInput('')
    inputRef.current.focus()
  }, [input, editId])

  const handleEditTodo = useCallback((todo) => {
    setInput(todo.text)
    setEditId(todo.id)
    inputRef.current.focus()
  }, [])

  const handleDeleteTodo = useCallback((id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
    inputRef.current.focus()
  }, [])

  /** Derived flag: only recomputed when `input` changes; avoids redundant trim work on unrelated renders. */
  const canSubmit = useMemo(() => input.trim().length > 0, [input])

  const handleInputChange = useCallback((e) => {
    setInput(e.target.value)
  }, [])

  return (
    <div>
      <h2>TodoList</h2>
      <div>
        <input
          ref={inputRef}
          type="text"
          placeholder="enter here "
          value={input}
          onChange={handleInputChange}
        />
        <button type="button" onClick={handleUpdateAddTodo} disabled={!canSubmit}>
          {editId ? 'Update' : 'Add'}
        </button>
      </div>
      <div>
        <ul>
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onEdit={handleEditTodo}
              onDelete={handleDeleteTodo}
            />
          ))}
        </ul>
      </div>
    </div>
  )
}

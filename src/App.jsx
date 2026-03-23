import { useState } from 'react'

export default function App() {
  const [text, setText] = useState('')
  const [todos, setTodos] = useState([])

  // Add a new todo item and clear the input field.
  const add = () => {
    if (!text.trim()) return
    setTodos((t) => [...t, { id: Date.now(), text, done: false }])
    setText('')
  }

  return (
    <div className="container">
      <h1>Simple Todo App</h1>
      <div className="row">
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add task" />
        <button onClick={add}>Add</button>
      </div>
      {todos.map((t) => (
        <div className="card" key={t.id}>
          <input type="checkbox" checked={t.done} onChange={() => setTodos((all) => all.map((x) => x.id === t.id ? { ...x, done: !x.done } : x))} />
          <span style={{ marginLeft: 8, textDecoration: t.done ? 'line-through' : 'none' }}>{t.text}</span>
          <button style={{ marginLeft: 8 }} onClick={() => setTodos((all) => all.filter((x) => x.id !== t.id))}>Delete</button>
        </div>
      ))}
    </div>
  )
}

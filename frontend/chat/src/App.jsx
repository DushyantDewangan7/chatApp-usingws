import { useState } from 'react'
import Chat from './components/chatBox.jsx'
import Login from './components/login.jsx';


function App() {
  // const [count, setCount] = useState(0)
  // const currentUserId = "688e7ce2cfd9f6dd0b963a43"; 
  const [users, setUsers] = useState(null);

  return users ? (
    <Chat currentUserId={users._id} />
  ) : (
    <Login onLogin={setUsers} />
  )
  
}

export default App

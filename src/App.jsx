import TaskCard from "./TaskCard"
import { useState, useEffect} from "react"
import { Routes, Route, Link } from "react-router-dom"
function App(){
  // React hooks useState and useEffect 
  const [count, setstate] = useState(0)
  const [task, setTask] = useState("")
  const [tasks, setTasks] = useState([])
  const [users, setUsers] = useState([])
  const isLoggedIn = true;
  // Submit Button handling
  const handleSubmit = (e) => {
    // prevents reloading of the page
    e.preventDefault()
    setTasks([...tasks, task])
    setTask("")
  }
  // On every rendering useEffect does this
useEffect(() =>{
  alert("Component Loaded")
})

// API call for the useEffect
useEffect(()=> {
  fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => response.json())
  .then((data) => setUsers(data))
}, [])
return (

<>
{
  users.map((user) => (
    <div key={user.id}>
      <h3>{user.name}</h3>
      <p>{user.email}</p>
    </div>
  ))
}

<form onSubmit={handleSubmit}>
  <button type="submit">Add Task</button>
  <input value={task} onChange={(e) => setTask(e.target.value)}/>
</form>


  {
  isLoggedIn ? <>Welcome to Web</> :<>Not loggedIn</>
    }
     <nav>
  <Link to="/">Home</Link>
  <Link to="/about">About 

  </Link>
// Routing 
</nav>

    <Routes>
      <Route path="/" element={<h1>Home Page</h1>} />
      <Route path="/about" element={<h1>About Page</h1>} />
    </Routes>
    {tasks.map((task, index) => (<h3 key={index}>{task}</h3>))}

    
    <p>{task}</p>

    <h3>{count}</h3>
    <button onClick={() => setstate(count+1)}>Increase</button>

<h1>Task Mangaer</h1>

// Reusing the TaskCard component
<TaskCard
title="This is first title"
description= "This is description"
/>
<TaskCard
title= "This is the second title"
description = "This is second description"
/>
<TaskCard
title = "This is the third title"
description = "This is the third description"
/>

    </>
  )

}

export default App
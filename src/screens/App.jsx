import { useState, useEffect } from 'react'
import './App.css'
import axios from 'axios'
import Row from '../components/Row'
import { useUser } from '../context/useUser'

const url = import.meta.env.VITE_API_URL;

function App() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState([])
  const { user } = useUser()

  useEffect(() => {
    axios.get(url + "/tasks")
      .then(response => setTasks(response.data))
      .catch(error => {
        const message = error.response?.data?.error?.message || error.message;
        alert(message);
      })
  }, [])

  const addTask = () => {
    const headers = {headers: {Authorization: user.token}}
    const newTask = { description: task };

    axios.post(url + "/tasks/create", newTask, headers)
      .then(response => {
        setTasks([...tasks, response.data]);
        setTask('');
      })
      .catch(error => {
        const message = error.response?.data?.error?.message || error.message;
        alert(message);
      });
  }

  const deleteTask = (id) => {
    const headers = {headers: {Authorization: user.token}}
    console.log(headers)
    axios.delete(url + "/tasks/delete/" + id, headers)
      .then(() => {
        setTasks(prev => prev.filter(item => item.id !== id));
      })
      .catch(error => {
        const message = error.response?.data?.error?.message || error.message;
        alert(message);
      });
  }


  return (
    <div id="container">
      <h3>Todos</h3>
      <form>
        <input 
          placeholder='Add new task'
          value={task}
          onChange={e => setTask(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') {
              e.preventDefault()
              addTask()
            }
          }}
        />
      </form>
      <ul>
        {
          tasks.map(item => (
          <Row item={item} key={item.id} deleteTask={deleteTask}/>
        ))}
      </ul> 
    </div>
  )
}

export default App

//Remember to start backend server again, when working again (npm run dev).

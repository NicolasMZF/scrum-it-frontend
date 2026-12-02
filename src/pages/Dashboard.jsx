import {useEffect, useState} from 'react';
import { useNavigate } from "react-router-dom";
import axiosClient from "../api/axiosClient";

export default function Dashboard() {
    const navigate = useNavigate();
    const [tasks, setTasks] = useState([]); // Here tasks will save
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    const handleCreateTask = async (e) => {
        e.preventDefault();

        const token = localStorage.getItem('token'); // Get the token
        try{
            // Send the POST to Spring Boot
            await axiosClient.post('/api/tasks',
                { title, description },
                { headers: {Authorization: `Bearer ${token}`} } // Send the token to the api
            );
            // If post is correct, refresh the list to see the new task
            fetchTasks();
            setTitle('');
            setDescription('');
        } catch (error) {
            console.error('Error creating task:', error)
        }
    };

    const handleDeleteTask = async (id) => {
        const token = localStorage.getItem('token');
        try {
            await axiosClient.delete(`/api/tasks/${id}`, {
                headers: { Authorization:`Bearer ${token}` }
            });
            fetchTasks();
        } catch (error) {
            console.error('Error deleting task:', error);
        }
    };

    const handleUpdateTask = async (task) => {
        const token = localStorage.getItem('token');
        try {
            await axiosClient.put(`/api/tasks/${task.id}`,{
                title: task.title,
                description: task.description,
                completed: !task.completed // Invert the status (true to false, false to true)
            },
            { headers: { Authorization: `Bearer ${token}` } }
        );
        fetchTasks();
        } catch (error) {
            console.error('Error updating task:', error);
        }
    };

    // Function to bring tasks from springboot
    const fetchTasks = async () => {
        const token = localStorage.getItem('token');
        try {
            const response = await axiosClient.get('/api/tasks',{
                headers: { Authorization: `Bearer ${token}`} // Send the token to the api
            });
            setTasks(response.data); // Save tasks
        } catch (error) {
            console.error('Error fetching tasks:', error);
        }
    };

    useEffect(() => {
        const token = localStorage.getItem('token');

        // If there's no token, kick to the login
        if(!token){
            navigate('/');
            return;
        }
        fetchTasks();    
    },[navigate]);

    return (
        <div className="min-h-screen bg-gray-900 text-white p-8">
            <div className="max-w-4xl msx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold">My Tasks</h1>
                    <button onClick={()=>{
                        localStorage.removeItem('token');
                        navigate('/');
                    }} 
                    className="bg-red-600 px-4 py-2 rounded hover:bg-red-700"
                    >
                        Logout
                    </button>
                </div>

                {/* Here the tasks can be created*/}
                <form className='mb-8 bg-gray-800 p-4 rounded-lg' onSubmit={handleCreateTask}>
                    <div className='flex flex-col gap-4'>
                        <input 
                            type="text" 
                            placeholder='Task title' 
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className='bg-gray-700 p-2 rounded text-white'
                            required
                        />
                        <input 
                            type="text" 
                            placeholder='Task description'
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className='bg-gray-700 p-2 rounded text-white'                                
                        />
                        <button type='submit' className='bg-indigo-600 p-2 rounded font-bold hover:bg-indigo-500'>
                            Add Task
                        </button>
                    </div>
                </form>

                {/* Here the tasks will show */}
                <div className="space-y-4">
                    {tasks.length === 0 ? (
                        <p className="text-gray-400">No tasks found. Create One!</p>
                    ) : (
                        tasks.map((task)=>(
                            <div key={task.id} className="bg-gray-800 p-4 rounded-lg shadow flex justify-between items-center">
                                <div>
                                    <h3 className= {`text-xl font-semibold ${task.completed ? 'line-through text-gray-500':''}`}>
                                        {task.title}
                                    </h3>
                                    <p className="text-gray-400">{task.description}</p>
                                </div>
                                {/* Update task button */}
                                <button
                                onClick={()=> handleUpdateTask(task)}
                                className="bg-green-600 px-3 py-1 rounded text-white hover:bg-green-700 text-sm"
                                >
                                    Complete
                                </button>
                                {/* Delete task button */}
                                <button
                                    onClick={() => handleDeleteTask(task.id)}
                                    className="bg-red-600 px-3 py-1 rounded text-white hover:bg-red-700 text-sm"
                                >
                                    Delete
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
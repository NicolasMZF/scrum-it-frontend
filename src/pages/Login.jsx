import { useState } from "react";
import axiosClient from "../api/axiosClient";
import { useNavigate } from 'react-router-dom';

export default function Login(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try{
            const response = await axiosClient.post('/api/auth/login',{
                email: email,
                password: password
            });

        //If the login is succesfull, save the token in the browser and move to the dashboard
        localStorage.setItem('token', response.data.token);
        navigate('/dashboard'); 
        } catch (error){
            console.error('Login error', error);
            alert('Wrong credentials or error in the server');
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-900 px-4" >
            <div className="w-full max-w-md space-y-8 rounded-xl bg-gray-800 p-8 shadow-lg">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-white" >
                        Sign in to Scrum It
                    </h2>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4 rounded-md shadow-sm">
                        <div>
                            <label htmlFor="email" className="sr-only">Email Address</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                className="relative block w-full rounded-md border-0 bg-gray-700 p-3 text-white 
                                placeholder-gray-400 focus:z-10 focus:ring-2 focus:ring-indigo-500 sm:text-sm"
                                placeholder="Email address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div>
                            <label htmlFor="password" className="sr-only">Password</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                className="relative block w-full rounded-md border-0 bg-gray-700 p-3 text-white 
                                placeholder-gray-400 focus:z-10 focus:ring-2 focus:ring-indigo-500 sm:text-sm"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>
                    <div>
                        <button
                        type="submit"
                        className="group relative flex w-full justify-center rounded-md bg-indigo-600 px-3 py-3 text-sm 
                        font-semibold text-white hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 
                        focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                        >
                            Sign in 
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
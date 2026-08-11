import React from 'react'
import { useNavigate } from 'react-router-dom'
import useAuth from '../configurations/useAuth'

function Home() {
    const navigate = useNavigate()
    const { auth, logOut } = useAuth()

    const handleLogout = () => {
        logOut()
        navigate("/")
    }

    return (
        <div
            className="min-h-screen bg-cover bg-center relative"
            style={{
                backgroundImage: `url("https://images.unsplash.com/photo-1498050108023-c5249f4df085")`
            }}
        >
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

            <div className="relative z-10">

                <div className="flex justify-between items-center px-8 py-4 bg-white/20 backdrop-blur-md shadow-lg">
                    <h1 className="text-2xl font-bold tracking-wide text-white">
                        Task Manager
                    </h1>

                    {auth.isLogin && (
                        <button
                            onClick={handleLogout}
                            className="px-4 py-2 border border-white text-white rounded-lg hover:bg-white hover:text-black transition hover:cursor-pointer"
                        >
                            Logout
                        </button>
                    )}
                </div>

                <div className="flex items-center justify-center">
                    <div className="max-w-5xl w-full p-8">

                        <h1 className="text-4xl font-extrabold text-center mb-12 text-white">
                            Dashboard
                        </h1>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                            {/* View Tasks Card */}
                            <div className="bg-white/80 backdrop-blur-md border border-gray-200 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition transform">
                                <div className="p-8 text-center">
                                    <div className="flex items-center justify-center mb-6">
                                        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 text-4xl">
                                            👁
                                        </div>
                                    </div>
                                    <h5 className="mb-3 text-2xl font-semibold text-gray-800">
                                        View Tasks
                                    </h5>
                                    <p className="mb-6 text-gray-600">
                                        View task managers and check their current status.
                                    </p>
                                    <button
                                        onClick={() => navigate("/taskManager")}
                                        className="px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition hover:cursor-pointer"
                                    >
                                        View
                                    </button>
                                </div>
                            </div>

                            <div className="bg-white/80 backdrop-blur-md border border-gray-200 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition transform">
                                <div className="p-8 text-center">
                                    <div className="flex items-center justify-center mb-6">
                                        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-green-100 text-green-600 text-4xl">
                                            ⚙
                                        </div>
                                    </div>
                                    <h5 className="mb-3 text-2xl font-semibold text-gray-800">
                                        Add Tasks
                                    </h5>
                                    <p className="mb-6 text-gray-600">
                                        Add new tasks or update your existing task managers.
                                    </p>
                                    <button
                                        onClick={() => navigate("/taskManager/add")}
                                        className="px-6 py-2 text-white bg-green-600 rounded-lg hover:bg-green-700 transition hover:cursor-pointer"
                                    >
                                        Add
                                    </button>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Home
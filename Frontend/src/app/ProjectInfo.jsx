// src/pages/ProjectInfo.jsx

import React from "react";

const apkLink =
    "https://drive.google.com/file/d/1dtesjt85kV7tfwF6jzMExFatjjsFKq4_/view?usp=drive_link";

const features = [
    {
        title: "User Authentication",
        description:
            "Secure registration and login using JWT authentication.",
    },
    {
        title: "Task CRUD Operations",
        description:
            "Create, update, delete, and manage tasks easily.",
    },
    {
        title: "Task Status Tracking",
        description:
            "Organize tasks as Pending, In Progress, and Completed.",
    },
    {
        title: "Search & Filter",
        description:
            "Quickly find tasks using search and filtering options.",
    },
    {
        title: "Responsive Design",
        description:
            "Works seamlessly on desktop and mobile devices.",
    },
    {
        title: "Android APK",
        description:
            "Converted into a mobile app using Capacitor.",
    },
];

const techStack = [
    "React.js",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "MongoDB",
    "JWT Authentication",
    "Capacitor",
];

const ProjectInfo = () => {
    return (
        <div className="bg-gray-100 text-gray-800 min-h-screen">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        Task Manager App
                    </h1>
                    <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                        A full-stack task management application built with React, Node.js,
                        Express, and MongoDB. Manage your tasks efficiently with secure
                        authentication and a clean responsive UI.
                    </p>

                    <a
                        href={apkLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-8 bg-white text-indigo-600 font-semibold px-8 py-3 rounded-xl shadow-lg hover:bg-gray-100 transition"
                    >
                        Download APK
                    </a>
                </div>
            </section>

            {/* About Section */}
            <section className="py-16 bg-white">
                <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
                    <img
                        src="https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=900&q=80"
                        alt="Task Management"
                        className="rounded-3xl shadow-xl w-full"
                    />

                    <div>
                        <h2 className="text-3xl font-bold mb-6">About the Project</h2>
                        <p className="text-gray-600 leading-8 mb-4">
                            This application allows users to register, log in, create tasks,
                            update them, delete them, and track their status.
                        </p>
                        <p className="text-gray-600 leading-8">
                            The web application is converted into an Android APK using
                            Capacitor, making it accessible on mobile devices.
                        </p>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-16">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-3xl font-bold text-center mb-12">
                        Key Features
                    </h2>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition"
                            >
                                <h3 className="text-xl font-semibold mb-3">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-600 leading-7">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Tech Stack */}
            <section className="py-16 bg-white">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <h2 className="text-3xl font-bold mb-10">Tech Stack</h2>

                    <div className="flex flex-wrap justify-center gap-4">
                        {techStack.map((tech, index) => (
                            <span
                                key={index}
                                className="bg-indigo-100 text-indigo-700 px-5 py-2 rounded-full font-semibold"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Download Section */}
            <section className="bg-indigo-600 text-white py-20">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <h2 className="text-4xl font-bold mb-6">
                        Download the Android APK
                    </h2>
                    <p className="text-lg mb-8">
                        Install the Task Manager app on your Android device and manage your
                        daily tasks efficiently.
                    </p>

                    <a
                        href={apkLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block bg-white text-indigo-600 px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-gray-100 transition"
                    >
                        Download APK
                    </a>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-gray-300 py-6 text-center">
                <p>© 2026 Task Manager App. Developed by Falaque Seraj.</p>
            </footer>
        </div>
    );
};

export default ProjectInfo;
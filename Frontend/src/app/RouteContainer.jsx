import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ViewTaskManager from "./components/ViewTaskManager";
import AddTaskManager from "./components/AddTaskManager";
import Home from "./components/Home";
import Login from "./components/open/Login";
import useAuth from "./configurations/useAuth";

function RouteContainer() {
    const { auth } = useAuth()

    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/taskManager" element={<ViewTaskManager />} />
                <Route path="/taskManager/add" element={auth.isLogin ? <AddTaskManager /> : <Navigate to="/login" replace />}
                 />
            </Routes>
        </BrowserRouter>
    )
}

export default RouteContainer
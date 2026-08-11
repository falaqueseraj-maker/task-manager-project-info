import React, { useEffect, useState } from 'react'
import { RiDeleteBin5Fill, RiTaskFill } from 'react-icons/ri'
import { HiMiniPencilSquare } from 'react-icons/hi2'
import Modal from '../configurations/Modal'
import EditTaskManager from './EditTaskManager'
import { createAxios, createAxiosWithToken } from '../configurations/createAxios'
import { EStatusName } from '../configurations/EStatus'
import { useNavigate } from 'react-router-dom'
import useToaster from '../configurations/useToaster'
import { MdOutlineRefresh } from 'react-icons/md'
import useAuth from '../configurations/useAuth'

function ViewTaskManager() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [deleteId, setIsDeleteId] = useState("")
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [itemData, setItemData] = useState()
  const navigate = useNavigate()
  const toast = useToaster()
  const { auth } = useAuth()

  useEffect(() => {
    getTaskManager()
  }, [])

  const getTaskManager = () => {
    setLoading(true)
    createAxios.get("/TManager/GetAll")
      .then(res => {
        setData(res.data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }

  const getCompletedTask = () => {
    setLoading(true)
    createAxios.get("/TManager/GetCompletedTask")
      .then(res => {
        setData(res.data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }

  const getInCompletedTask = () => {
    setLoading(true)
    createAxios.get("/TManager/GetInCompletedTask")
      .then(res => {
        setData(res.data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }

  const deleteStudent = () => {
    setLoading(true)
    createAxiosWithToken(auth.token).post(`TManager/Delete?Id=${deleteId}`)
      .then(() => {
        toast.open("Deleted!")
        setLoading(false)
        setIsDeleteOpen(false)
        getTaskManager()
      })
      .catch(() => setLoading(false))
    toast.open("Login Required")
  }

  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage: `url("https://images.unsplash.com/photo-1498050108023-c5249f4df085")`
      }}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

      <div className="relative z-10 p-6">

        <div className="relative mb-8">
          <div className="flex flex-wrap gap-3 pr-14 md:pr-0">
            <button
              onClick={() => navigate("/")}
              className="px-4 py-2 bg-white/20 backdrop-blur rounded-lg hover:bg-white/30 cursor-pointer text-white"
            >
              ← Back
            </button>

            <button
              onClick={getCompletedTask}
              className="group relative overflow-hidden px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold shadow-lg shadow-emerald-500/30 transition-all duration-300 hover:scale-105 hover:shadow-emerald-500/50 active:scale-95"
            >
              <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></span>
              <span className="relative flex items-center gap-2">
                ✅ Completed
              </span>
            </button>

            <button
              onClick={getInCompletedTask}
              className="group relative overflow-hidden px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-white font-semibold shadow-lg shadow-orange-500/30 transition-all duration-300 hover:scale-105 hover:shadow-orange-500/50 active:scale-95"
            >
              <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></span>
              <span className="relative flex items-center gap-2">
                ⏳ Pending
              </span>
            </button>
          </div>

          <h1
            className="
      mt-4 md:mt-0
      md:absolute md:left-1/2 md:top-1/2
      md:-translate-x-1/2 md:-translate-y-1/2
      text-2xl md:text-3xl
      font-bold text-white
      flex items-center justify-center gap-2
      text-center
    "
          >
            Tasks <RiTaskFill className="text-cyan-300" />
          </h1>

          <button
            onClick={getTaskManager}
            className="
      absolute right-0 top-0
      md:top-1/2 md:-translate-y-1/2
      text-3xl text-white
      hover:rotate-180
      transition-transform duration-500
    "
          >
            <MdOutlineRefresh />
          </button>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-white">

            {/* Outer Glow Circle */}
            <div className="relative">
              {/* Pulsing Background */}
              <div className="absolute inset-0 rounded-full bg-cyan-400/30 blur-2xl animate-pulse"></div>

              {/* Rotating Border */}
              <div className="w-24 h-24 rounded-full border-4 border-white/20 border-t-cyan-400 border-r-blue-500 animate-spin"></div>

              {/* Center Icon */}
              <div className="absolute inset-0 flex items-center justify-center text-4xl text-cyan-300 animate-bounce">
                <RiTaskFill />
              </div>
            </div>

            {/* Loading Text */}
            <h2 className="mt-6 text-2xl font-bold tracking-wide">
              Loading Tasks...
            </h2>

            {/* Subtitle */}
            <p className="mt-2 text-sm text-gray-200">
              Please wait while we fetch your task manager data.
            </p>

            {/* Animated Dots */}
            <div className="flex gap-2 mt-4">
              <span className="w-2 h-2 bg-cyan-300 rounded-full animate-bounce"></span>
              <span
                className="w-2 h-2 bg-cyan-300 rounded-full animate-bounce"
                style={{ animationDelay: "0.15s" }}
              ></span>
              <span
                className="w-2 h-2 bg-cyan-300 rounded-full animate-bounce"
                style={{ animationDelay: "0.3s" }}
              ></span>
            </div>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">

            {data.map((item) => (
              <div
                key={item.id}
                className="bg-white/80 backdrop-blur-md rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition p-5"
              >

                <h2 className="text-lg font-semibold mb-1 text-gray-800">
                  {item.name}
                </h2>

                <p className="text-sm text-gray-600 mb-2">
                  {item.details}
                </p>

                <p className="text-sm mb-3">
                  <span className="font-medium">ID:</span> {item.id}
                </p>

                {/* Status */}
                <span className={`px-3 py-1 text-sm rounded-full 
                  ${item.status == 1
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                  }`}>
                  {EStatusName(item.status)}
                </span>

                {/* Actions */}
                <div className="flex justify-end gap-3 mt-4 text-xl">
                  <button
                    className="text-blue-600"
                    onClick={() => { setItemData(item); setIsEditOpen(true) }}
                  >
                    <HiMiniPencilSquare />
                  </button>

                  <button
                    className="text-red-600"
                    onClick={() => {
                      setIsDeleteId(item.id)
                      setIsDeleteOpen(true)
                    }}
                  >
                    <RiDeleteBin5Fill />
                  </button>
                </div>

              </div>
            ))}

          </div>
        )}

        {/* 🗑 Delete Modal */}
        <Modal title="Delete Task Manager" isOpen={isDeleteOpen} setIsOpen={setIsDeleteOpen}>
          <div className='my-6'>
            <h1 className='text-xl text-red-600 mb-6 text-center'>
              Are you sure to delete?
            </h1>
            <div className='flex gap-2'>
              <button className='w-full bg-red-500 text-white py-2 rounded' onClick={deleteStudent}>
                Delete
              </button>
              <button className='w-full bg-gray-300 py-2 rounded' onClick={() => setIsDeleteOpen(false)}>
                Cancel
              </button>
            </div>
          </div>
        </Modal>

        {/* ✏ Edit */}
        <EditTaskManager
          isOpen={isEditOpen}
          setIsOpen={setIsEditOpen}
          item={itemData}
          update={getTaskManager}
        />
      </div>
    </div>
  )
}

export default ViewTaskManager
import React, { useEffect, useState } from 'react'
import * as yup from 'yup'
import { useFormik } from 'formik'
import { MdOutlineDriveFileRenameOutline, MdOutlineFormatListNumbered } from 'react-icons/md'
import { useNavigate } from 'react-router-dom'
import { createAxios, createAxiosWithToken } from '../configurations/createAxios'
import Modal from '../configurations/Modal'
import Input from '../configurations/Input'
import { EStatusGetAll } from '../configurations/EStatus'
import useToaster from '../configurations/useToaster'
import useAuth from '../configurations/useAuth'
import { FaRegFileAlt, FaSave, FaTasks } from 'react-icons/fa'

function EditTaskManager({ isOpen, setIsOpen, item, update }) {
    const [isLoading, setIsLoading] = useState(false)
    const { auth } = useAuth()
    const navigate = useNavigate()
    const toast = useToaster()
    const init = {
        id: "",
        name: "",
        details: "",
        status: 1
    }
    const schema = yup.object().shape({
        name: yup.string().required("Name is required"),
        details: yup.string().required("Details is required"),
        status: yup.string().required("Status is required.")
    })

    const { handleSubmit, handleChange, handleBlur, isValid, errors, touched, values, setValues, setFieldValue } = useFormik({
        initialValues: init,
        validationSchema: schema,
        onSubmit(val) {
            editTaskManager(val)
        }
    })
    useEffect(() => {
        if (item) {
            setValues({ ...item })
        }
    }, [item])

    const editTaskManager = (val) => {
        setIsLoading(true)
        createAxiosWithToken(auth.token).post("/TManager/Update", val)
            .then(res => {
                let result = res.data
                navigate("/taskManager")
                toast.open("Updated!")
                setIsLoading(false)
                setIsOpen(false)
                update()
            }).catch(err => {
                setIsLoading(false)
                toast.open("Login Required")
            })
    }
    return (
    <Modal isOpen={isOpen} setIsOpen={setIsOpen}>
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white shadow-2xl">

        {/* Decorative Background */}
        <div className="absolute -top-20 -right-20 h-52 w-52 rounded-full bg-cyan-500/20 blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 h-52 w-52 rounded-full bg-blue-500/20 blur-3xl"></div>

        <div className="relative p-6">
          {/* Header */}
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-400 text-2xl shadow-lg">
              <FaTasks />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">
                Edit Your Task
              </h2>
              <p className="text-sm text-slate-400">
                Update task details and save changes.
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* ID */}
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-300">
                Task ID
              </label>
              <Input
                value={values.id}
                id="id"
                disabled
                Icons={<MdOutlineFormatListNumbered />}
                IsError={touched.id && errors.id}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </div>

            {/* Name */}
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-300">
                Task Name
              </label>
              <Input
                value={values.name}
                id="name"
                Icons={<MdOutlineDriveFileRenameOutline />}
                IsError={touched.name && errors.name}
                placeholder="Enter task name"
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {touched.name && errors.name && (
                <span className="mt-1 block text-xs text-red-400">
                  {errors.name}
                </span>
              )}
            </div>

            {/* Details */}
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-300">
                Task Details
              </label>
              <Input
                value={values.details}
                id="details"
                Icons={<FaRegFileAlt />}
                IsError={touched.details && errors.details}
                placeholder="Enter task details"
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {touched.details && errors.details && (
                <span className="mt-1 block text-xs text-red-400">
                  {errors.details}
                </span>
              )}
            </div>

            {/* Status */}
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-300">
                Task Status
              </label>
              <select
                id="status"
                name="status"
                value={values.status}
                onChange={(e) =>
                  setFieldValue('status', Number(e.target.value))
                }
                onBlur={handleBlur}
                className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
              >
                {EStatusGetAll.map((item) => (
                  <option
                    key={item.Id}
                    value={item.Id}
                    className="bg-slate-800"
                  >
                    {item.Name}
                  </option>
                ))}
              </select>
              {touched.status && errors.status && (
                <p className="mt-1 text-xs text-red-400">
                  {errors.status}
                </p>
              )}
            </div>

            {/* Buttons */}
            <div className="pt-2">
              {isLoading ? (
                <button
                  disabled
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-700 px-4 py-3 font-semibold text-slate-300"
                >
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-cyan-400 border-t-transparent"></span>
                  Updating Task...
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!isValid}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-3 font-semibold text-white shadow-lg transition hover:scale-[1.02] hover:shadow-cyan-500/30 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <FaSave />
                  Save Changes
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </Modal>
  )
}


export default EditTaskManager
import { useFormik } from 'formik'
import React, { useState } from 'react'
import * as yup from 'yup'
import { createAxios, createAxiosWithToken } from '../configurations/createAxios'
import { MdOutlineDriveFileRenameOutline } from 'react-icons/md'
import { EStatusGetAll } from '../configurations/EStatus'
import Input from '../configurations/Input'
import { useNavigate } from 'react-router-dom'
import useToaster from '../configurations/useToaster'
import { TbFileDescription } from 'react-icons/tb'
import { IoMdAdd } from 'react-icons/io'
import useAuth from '../configurations/useAuth'

function AddTaskManager() {
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const {auth} = useAuth()
  const toast = useToaster()
  const init = {
    name: "",
    details: "",
    status: 1
  }
  const schema = yup.object().shape({
    name: yup.string().required("Name is required"),
    details: yup.string().required("Details is required"),
    status: yup.string().required("Status is required.")
  }) 

  const { handleSubmit, handleChange, handleBlur, isValid, errors, touched, values, setFieldValue } = useFormik({
    initialValues: init,
    validationSchema: schema,
    onSubmit(val) {
      addTManager(val)
    }
  })
  const addTManager = (val) => {
    setLoading(true)
    createAxiosWithToken(auth.token).post('/TManager/Add', val)
      .then(res => {
        let reslut = res.data
        setLoading(false)
        toast.open("Added!")
        navigate("/taskManager")
      })
      .catch(err => {
        setLoading(false)
      })
  }
   return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage: `url("https://images.unsplash.com/photo-1498050108023-c5249f4df085")`
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <div className="max-w-2xl w-full">
          <div className="bg-white/85 backdrop-blur-md shadow-xl hover:shadow-2xl rounded-xl border border-gray-200 p-6">
            <div className="mb-6">
              <h2 className="flex items-center justify-center text-2xl font-semibold text-gray-800 gap-2">
                <IoMdAdd />
                Add Task Manager
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block mb-1 text-sm font-medium text-gray-700">
                  Name
                </label>
                <Input
                  id="name"
                  Icons={<MdOutlineDriveFileRenameOutline />}
                  IsError={touched.name && errors.name}
                  placeholder="Enter task name"
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {touched.name && errors.name && (
                  <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                )}
              </div>

              <div>
                <label className="block mb-1 text-sm font-medium text-gray-700">
                  Details
                </label>
                <Input
                  id="details"
                  Icons={<TbFileDescription />}
                  IsError={touched.details && errors.details}
                  placeholder="Enter task details"
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {touched.details && errors.details && (
                  <p className="mt-1 text-xs text-red-600">{errors.details}</p>
                )}
              </div>

              <div>
                <label className="block mb-1 text-sm font-medium text-gray-700">
                  Status
                </label>
                <select
                  id="status"
                  name="status"
                  value={values.status}
                  onChange={(e) =>
                    setFieldValue("status", Number(e.target.value))
                  }
                  onBlur={handleBlur}
                  className="block w-full px-3 py-2.5 bg-white border border-gray-300 rounded-md"
                >
                  {EStatusGetAll.map((item) => (
                    <option key={item.Id} value={item.Id}>
                      {item.Name}
                    </option>
                  ))}
                </select>

                {touched.status && errors.status && (
                  <p className="mt-1 text-xs text-red-600">{errors.status}</p>
                )}
              </div>

              <div className="flex justify-end gap-3 pt-6">
                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className="btn-white w-full"
                >
                  Cancel
                </button>

                {loading ? (
                  <button disabled className="btn-disabled w-full">
                    Saving...
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="btn-cyan w-full"
                    disabled={!isValid}
                  >
                    Add Task
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddTaskManager
import React from 'react'
import { IoMdCloseCircle } from "react-icons/io";
import { BsFillInfoCircleFill } from "react-icons/bs";

function Toaster({ id, text, close }) {
    return (
        <div>
            <div id={id} class="flex items-center w-full max-w-xs p-4 text-gray-500 me-4 bg-gray-500 rounded-lg shadow-sm dark:text-gray-400 dark:bg-gray-800" role="alert">
                <div class="inline-flex items-center justify-center shrink-0 w-8 h-8 text-blue-500 bg-blue-100 rounded-lg dark:bg-blue-800 dark:text-blue-200">
                    <BsFillInfoCircleFill />
                </div>
                <div class="ms-3 text-sm font-normal text-white">{text}</div>
                <button onClick={() => close(id)} className="ms-auto -mx-1.5 -my-1.5 z-40 bg-white text-gray-400 hover:text-gray-900 rounded-lg focus:ring-2 focus:ring-gray-300 p-1.5 hover:bg-gray-100 inline-flex items-center justify-center cursor-pointer h-8 w-8 dark:text-gray-500 dark:hover:text-white dark:bg-gray-800 dark:hover:bg-gray-700">
                    <IoMdCloseCircle />
                </button>
            </div>
        </div>
    )
}

export default Toaster
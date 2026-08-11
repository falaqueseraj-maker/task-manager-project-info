import React from 'react'
import { IoClose } from "react-icons/io5";
function Modal({ title, children, isOpen, setIsOpen }) {
    return (
        <>
            <div class={`${!isOpen && "hidden"} flex overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full`}>
                <div class="relative p-4 w-full max-w-xl max-h-full">
                    <div class="relative bg-white rounded-lg shadow-sm dark:bg-gray-700">
                        <div class="flex items-center justify-between p-4 md:p-5 border-b rounded-t dark:border-gray-600 border-gray-200">
                            <h3 class="text-xl font-semibold text-gray-700 dark:text-white">
                                {title}
                            </h3>
                            <button onClick={() => setIsOpen(pre => !pre)} type="button" class="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white">
                                <IoClose />
                            </button>
                        </div>
                        <div class="p-4 md:p-5 space-y-4">
                            {children}
                        </div>
                    </div>
                </div>
            </div>
            {isOpen && <div onClick={() => setIsOpen(pre => !pre)} className='bg-gray-900/50 fixed inset-0 z-40'></div>}
        </>
    )
}

export default Modal
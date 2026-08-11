import React from 'react'

function Input(props) {
    const { Icons, IsError } = props
    return (
        <div>
            <div>
                <div class="relative w-full">
                    {
                        Icons &&
                        <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                            {Icons}
                        </div>
                    }
                    <input {...props} className={`outline-none ${IsError ? "border-red-600" : "border-gray-100"} bg-gray-50 border mt-1 text-gray-900 text-sm rounded-2xl focus:ring-blue-500 focus:border-blue-500 block w-full ${Icons && "ps-10"} p-2.5 hover:bg-gray-100`} />
                </div>

            </div>
        </div>
    )
}

export default Input
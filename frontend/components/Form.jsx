import React from 'react'

const Form = ({handlesubmit}) => {
    const handlechange = (e) => {
    const { name, value } = e.target

    setInput((prev) => ({
      ...prev,
      [name]: value
    }))
  }

 

  return (
   <>
         {/* Form Section */}
        <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-6 border border-gray-200">
          <h2 className="text-2xl font-semibold text-center text-green-700 mb-4">
            AI Content Generator
          </h2>

          <form
            onSubmit={handlesubmit}
            className="flex flex-col space-y-4"
          >
            <input
              type="text"
              name="topic"
              onChange={handlechange}
              placeholder="Enter topic"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            <input
              type="text"
              name="tone"
              onChange={handlechange}
              placeholder="Enter tone (e.g., professional, friendly)"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />

            <button
              type="submit"
              className={`${
                isloading ? "bg-slate-500 py-2 rounded-lg cursor-not-allowed text-gray-300" : "bg-green-600 cursor-pointer text-white py-2 rounded-lg hover:bg-green-700 transition duration-200 "
              }`}
            >
                    {isloading ? "Generating..." : "Generate"}

            </button>
          </form>

        </div>
   </>
  )
}

export default Form

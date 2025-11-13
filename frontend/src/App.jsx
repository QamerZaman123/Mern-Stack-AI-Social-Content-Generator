import { useState, useRef } from 'react'
import PostCard from '../components/PostCard';

const App = () => {
  
  const [geminiResponse, setResponse] = useState({
    Intagram:"",
    LinkedIn:"",
    Facebook:"",
    X:""
  })
  
  const hasResponse = Object.values(geminiResponse).some(value => value.trim() !== "");

  const [input, setInput] = useState({ topic: "", tone: "" , apiKey:""})
  
  const [isloading,setIsLoading] = useState(false)
  
 

function clean(text) {
  return String(text).replace(/\\n\\n/g, "\n\n").replace(/\\n/g, "\n");
}

  const handlechange = (e) => {
    const { name, value } = e.target

    setInput((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const handlesubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true); 

    try {
      const response = await fetch("http://localhost:3000/api/all", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });

      const result = await response.json();
      const msg = await result.message 

      const Intagram = clean(msg.InstaPostFinal);
      const LinkedIn = clean(msg.LinkedInPostFinal);
      const Facebook = clean(msg.FbPostFinal);
      const X = clean(msg.XPostFinal);

      setResponse({Intagram,LinkedIn,Facebook,X})

    }catch(err) {
      console.log(err)
    }finally{
      setIsLoading(false)
    }

  }

const download = async () => {
  try {
    const insta = geminiResponse.Intagram;
    const linkedin = geminiResponse.LinkedIn;
    const facebook = geminiResponse.Facebook;
    const x = geminiResponse.X;

    const response = await fetch("http://localhost:3000/api/sheet", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ insta, linkedin, facebook, x }),
    });

    if (!response.ok) throw new Error("Failed to generate Excel file");

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "Social_Posts.xlsx"; // 🔹 Better filename
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Download failed:", error);
    alert("Something went wrong while downloading the Excel file.");
  }
};

  return (
    <>
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 py-10">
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
            <input
              type="text"
              name="apiKey"
              onChange={handlechange}
              placeholder="Enter your Gemini Api Key (Alza******)"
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

       {hasResponse &&<button onClick={download} className='bg-green-600 cursor-pointer mt-10 text-white p-2 rounded-lg hover:bg-green-700 transition duration-200 '>Export to Excel</button>}

        {/* Response Section */}
        {hasResponse && (<PostCard platform={"Instagram"} Text={geminiResponse.Intagram}/>)}
        {hasResponse && (<PostCard platform={"LinkedIn"} Text={geminiResponse.LinkedIn}/>)}
        {hasResponse && (<PostCard platform={"Facebook"} Text={geminiResponse.Facebook}/>)}
        {hasResponse && (<PostCard platform={"X"} Text={geminiResponse.X}/>)}

      </div>
    </>
  )
}

export default App

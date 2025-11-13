import React,{useState,useRef} from 'react'
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const PostCard = ({platform,Text}) => {

    const [copied, setCopied] = useState(false);
    const markdownRef = useRef(null)

    const copyToClipboard = async() => {
    if (markdownRef.current) {
      const text = markdownRef.current.innerText
      await navigator.clipboard.writeText(text);
      setCopied(true)
      setTimeout(()=>setCopied(false),2000)

    }
  };
  return (
    <>
    <div className="w-full max-w-2xl mt-10 bg-gray-50 border border-gray-200 shadow-lg rounded-2xl p-6 relative">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold text-gray-800">
                {platform}
              </h3>
              <button
                onClick={copyToClipboard}
                className="cursor-pointer text-green-700 text-sm border border-green-600 px-3 py-1 rounded-md hover:bg-green-600 hover:text-white transition duration-200"
              >
                 {copied ? "Copied!" : "Copy"}
              </button>
            </div>

            <div ref={markdownRef} className="prose prose-green max-w-none text-black overflow-auto whitespace-pre-wrap">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {Text}
              </ReactMarkdown>
            </div>
          </div>
    </>
  )
}

export default PostCard

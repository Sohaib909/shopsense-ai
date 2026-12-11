"use client"
import { useState } from "react";

export default function Home() {

  const [message,setMessage] = useState('')
 
  const [submittedMessage,setSubmittedMessage] = useState([])
  
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12 sm:px-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-10 lg:flex-row lg:gap-12">

     
        <div className="w-full space-y-6 text-center lg:w-1/2 lg:text-left">

          <h1 className="text-2xl font-extrabold text-gray-700 sm:text-3xl">
            AI-Powered Electronics Shopping
          </h1>

          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
            Find the Right Tech, Without the Guesswork.
          </h2>

          <p className="mx-auto max-w-xl text-base leading-7 text-gray-600 lg:mx-0">
            Shopping for electronics doesn't have to be confusing.
            Just tell ShopSense AI what you're looking for, your budget,
            and how you plan to use it. We'll help you discover products
            that match your needs and compare their prices, so you can
            make a smarter buying decision.
          </p>
             
                  <input
             

             value={message}
             onChange={(e)=>setMessage(e.target.value)}
              type="text"
              placeholder="I'm looking for a laptop under $1000 for programming..."
              className="w-full rounded-xl border border-gray-300 p-4 text-sm outline-none focus:border-gray-600 sm:text-base"
              
            />
               
          <div className="mx-auto w-full max-w-xl space-y-3 lg:mx-0">
            

            <button className="w-full cursor-pointer rounded-xl bg-gray-600 p-3 font-semibold text-white transition hover:bg-gray-700 sm:w-auto sm:px-8"
              onClick={() => {
             if (!message.trim()) {
              alert("Please type some product!")
              return;
                             }
                const finalMessage = {
                 id: Date.now(),
                 role: "user",
                  content: message
                                 };
                const aiResponse ={
                  id : Date.now() + 1,
                  role: "assistant",
                  content : "Sure ! I can help you find the right product.  "
                
              }
              setSubmittedMessage([...submittedMessage,finalMessage,aiResponse]);
               setMessage('');
              }}

            
            >
              Ask ShopSense AI
            </button>
            {/* {submittedMessage && (
          <div>
             <p>{submittedMessage}</p>
           </div>
)} */}
          </div>

          <div className="flex flex-col">
            <div className="flex flex-wrap justify-center gap-3 text-sm text-gray-600 lg:justify-start">
            <span className="rounded-full bg-gray-100 px-4 py-2">Laptops</span>
            <span className="rounded-full bg-gray-100 px-4 py-2">Smartphones</span>
            <span className="rounded-full bg-gray-100 px-4 py-2">Headphones</span>
          </div>
           <div className="w-full border border-gray-400 rounded-xl p-2 mt-3 ">
            {submittedMessage.map((mess)=>(
           mess.role === "user" ? (<p key={mess.id} className="text-white bg-gray-800 rounded-xl p-1 mt-2 flex justify-end pr-2 ">{mess.content}</p>) 
           : (<p key={mess.id} className="text-white bg-blue-800 rounded-xl p-1 mt-2 flex justify-start pr-2 ">{mess.content}</p>)
            ))}
           </div>

          </div>
            
        </div>
       

        
        <div className="w-full lg:w-1/2">
          <img
            src="/image.jfif"
            alt="Electronics shopping"
            className="h-auto max-h-[450px] w-full rounded-2xl object-cover"
          />
        </div>
          
      </div>
      
    </main>
  );
}

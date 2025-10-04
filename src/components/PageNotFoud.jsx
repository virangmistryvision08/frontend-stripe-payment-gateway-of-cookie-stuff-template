import React from 'react'
import notFoundImg from "../../images/notFound.jpg";
import { useNavigate } from 'react-router-dom';

const PageNotFoud = () => {
    const navigate = useNavigate();

  return (
    <div className='h-[100vh] w-[100vw] flex justify-center items-center flex-col'>
      <img className='md:h-[70%] mx-auto object-cover' src={notFoundImg} alt="" />
      <button onClick={() => navigate("/")} className='bg-[#ff9106] bg-gradient-to-tl from-[#ff910a] to-[#ffce8e] text-white hover:shadow-lg py-2 px-5 rounded-md text-lg font-bold'>Back To Home</button>
    </div>
  )
}

export default PageNotFoud

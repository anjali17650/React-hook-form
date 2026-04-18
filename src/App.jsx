import React from 'react'
import { useForm } from "react-hook-form";

const App = () => {
  const {register, handleSubmit, formState: {errors},reset} = useForm ();
  const onSubmit = (data) =>{
    console.log(data);
    reset();
    
  }

  return (
    <div className='min-h-screen w-full flex justify-center items-center p-6 bg-[#8576FF]'>
      <div className=' w-full max-w-3xl  bg-amber-100  grid grid-cols-1 md:grid-cols-[1fr_1.3fr]  overflow-hidden rounded '>
        <div className='w-full max-h-full mr-2  '>
          <img  
            src='https://img.freepik.com/free-vector/user-verification-unauthorized-access-prevention-private-account-authentication-cyber-security-people-entering-login-password-safety-measures_335657-3530.jpg?semt=ais_hybrid&w=740&q=80'
            className='w-full h-full object-fill'
            alt='form'/>
        </div>


        <div className=' bg-white  w-full  flex flex-col  p-6  '>
          <div className='flex justify-end gap-x-1.5 text-sm mb-4'>
            <p className='text-sm text-gray-400'>Already have an account ?</p>
            <button className='px-6 py-1 text-xs text-gray-600  bg-white border border-black rounded-2xl'>SIGN IN</button>
          </div>
          <h2 className='nt-4 text-2xl font-bold'>Welcome to Focus!</h2>
          <p className='mb-4 text-gray-400 text-sm'>Register your Account</p>
          <form onSubmit={handleSubmit(onSubmit)} className='mt-4'>
            <div className='flex flex-col mb-2'>
              <span className='mx-2'>Name</span>
              <input 
                className='bg-white border border-black text-gray-400 rounded mx-2 my-1 px-3 py-1 '
                type='text' 
                {...register("name",{required:"Name is required!"})}
                placeholder='First Name'/>
                {errors.name && <p className='text-red-600  text-xs'>{errors.name.message}</p>}
            </div>

            <div className='flex flex-col mb-2'>
              <span className='mx-2'>Email</span>
              <input 
                className=' bg-white border border-gray-800 text-gray-400 rounded mx-2 my-1 px-3 py-1'
                type='email' 
                {...register("email",
                  {
                  required:"Email is required!",
                  pattern:{
                  value:/^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
                  message:"Invalid Email"
                  }
                })}
                placeholder='Email'/>
              {errors.email && <p className='text-red-600  text-xs'>{errors.email.message}</p>}
            </div>
        
            <div className='flex flex-col mb-2'>
              <span className='mx-2'>Password</span>
              <input 
                className='bg-white border border-black text-gray-400 rounded mx-2 my-1 px-3 py-1 '
                type='password' 
                placeholder='Password'
                {...register("password",
                  {
                    required:"Password is required!",
                    minLength:{
                    value:6,
                    message:"Minimum 6 characters"
                  }})}/>
              {errors.password && <p className='text-red-600  text-xs'>{errors.password.message}</p>}
            </div>
            <div className='flex justify-start mt-6'>
              <button className='rounded-3xl shadow px-14 py-2 border-none  cursor-pointer bg-[#793FDF] text-white'>Login</button>
            </div>
            <div className='flex mt-4 gap-2 ml-1'>
              <p className='mt-2 text-gray-400 text-sm'>Create account with</p>
              <div className='flex justify-center items-center gap-x-1  w-40 h-10 bg-white '>
                <div className='w-12 h-12 flex justify-center'>
                   <img className='w-8 h-8 rounded-full border border-gray-500 object-contain' src='data:image/png;base64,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'/>
                </div>
                <div className='w-12 h-12 flex justify-center'>
                  <img className='w-8 h-8 rounded-full border border-gray-500 object-contain ' src='data:image/png;base64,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'/>
                </div>
                <div className='w-12 h-12 flex justify-center'>
                  <img className='w-8 h-8 rounded-full border border-gray-500 object-contain' src='https://t3.ftcdn.net/jpg/03/88/07/84/360_F_388078454_mKtbdXYF9cyQovCCTsjqI0gbfu7gCcSp.jpg'/>
                </div>
                
                
              </div>
              

            </div>
        
            
          </form>
        </div>
      </div>
    </div>
  )
}

export default App

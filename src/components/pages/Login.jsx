import React, { useEffect } from 'react'
import { Facebook, Mail, Lock, Car } from 'lucide-react'
import Logo from '../../assets/logo-phenixCar.jpeg'

import ScrollReveal from 'scrollreveal'

const Login = () => {
  //const sr = ScrollReveal();
  useEffect(() => {
    ScrollReveal().reveal('.reveal-x-alt', {
      origin: "right",
      distance: '100px',
      duration: 1500,
      easing: 'ease-in-out',
      reset: false
    })
  }, [])
  return (
    <div className='py-14 flex flex-col items-center justify-center 
      bg-gradient-to-br from-blue-500  to-blue-700 px-4'>
      {/*Logo*/}
      <div className="text-center mb-6">
        <div className=" text-orange-500 text-3xl 
        font-bold flex justify-center items-center gap-2">
          <img src={Logo} alt="logo" className='w-25 h-25' /><span></span>
        </div>
      </div>

      <div className="w-full max-w-md font-bold bg-gray-100 rounded-lg 
      shadow-lg p-8 pt-5 reveal-x-alt">
        <h2 className='text-2xl font-bold text-center text-gray-800 mb-1'>Précdent</h2>
        <p className='text-center text-gray-500 mb-6'>Connectez-vous à votre compte</p>

        <form action="">
          <div className="mb-4">
            <label className='block text-sm font-medium text-gray-700 mb-2'>
              Adresse E-mail
            </label>
            <div className="relative">
              <Mail className='absolute left-3 top-3 text-gray-400 w-5 h-5'/>
              <input type="email" className='w-full pl-10 pr-4 py-2
              bg-white border border-gray-300 rounded-md focus:outline-none
              focus:ring-2 focus:ring-blue-500' placeholder='Veuillez entrer votre adresse e-mail' />
            </div>
          </div>

          <div className="mb-4">
            <label className='block text-sm font-medium text-gray-700 mb-2'>
              Mot de Passe
            </label>
            <div className="relative">
              <Lock className='absolute left-3 top-3 text-gray-400 w-5 h-5'/>
              <input type="password" className='w-full pl-10 pr-4 py-2
              bg-white border border-gray-300 rounded-md focus:outline-none
              focus:ring-2 focus:ring-blue-500' placeholder='Veuillez entrer votre password' />
            </div>
          </div>
          <div className="flex sm:flex-row flex-col sm:items-center sm:gap-0 gap-2
          justify-between text-sm mb-6">
            <label className='flex items-center gap-1 cursor-pointer'>
              <input type="checkbox" className='cursor-pointer appearance-none
              h-4 w-4 border-gray-300 rounded-sm checked:bg-blue-500
              checked:border-transparent focus:outline-none focus:ring-2
              focus:ring-blue-400' />
              <span className='text-base'> Souvenez-vous </span>
            </label>
            <a href="#" className='text-blue-500 hover:underline'>Réinitialiser mot de passe</a>
          </div>

          <button type='submit' className='w-full cursor-pointer bg-blue-500
          hover:to-blue-700 text-white py-2 rounded-md font-medium
          transition duration-300'>Connexion</button>
        </form>
        {/*Dividder*/}
        
      </div>
    </div>
  )
}

export default Login
import React, { useEffect } from "react";
import { Facebook, Mail, Lock, Car, User } from "lucide-react";
import Logo from "../../assets/logo-phenixCar.jpeg";

import ScrollReveal from "scrollreveal";
import { Link } from "react-router-dom";

const Register = () => {
  
  useEffect(() => {
    ScrollReveal().reveal(".reveal-x-alt", {
      origin: "left",
      distance: "100px",
      duration: 1500,
      easing: "ease-in-out",
      reset: false,
    });
  }, []);

  return (
    <div
      className="py-14 flex flex-col items-center justify-center 
      bg-gradient-to-br from-blue-500  to-blue-700 px-4"
    >
      {/*Logo*/}
      <div className="text-center mb-6">
        <div
          className=" text-orange-500 text-3xl 
        font-bold flex justify-center items-center gap-2"
        >
          <img src={Logo} alt="logo" className="w-25 h-25" />
          <span></span>
        </div>
      </div>

      <div
        className="w-full max-w-md font-bold bg-gray-100 rounded-lg 
      shadow-lg p-8 pt-5 reveal-x-alt"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-1">
          Bienvenu(e) sur Phenix-Car
        </h2>
        <p className="text-center text-gray-500 mb-6">
          Création de compte
        </p>

        <form action="">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div className="relative">
              <User className="absolute left-3 top-3 text-gray-400 w-5 h-5"/>
              <input type="text" className="w-full pl-10 pr-4 py-2
              bg-white border border-gray-300 rounded-md focus:outline-none
              focus:ring-2 focus:ring-blue-500"
                placeholder="Entrer le Nom" />
            </div>
            <div className="relative">
              <User className="absolute left-3 top-3 text-gray-400 w-5 h-5"/>
              <input type="text" className="w-full pl-10 pr-4 py-2
              bg-white border border-gray-300 rounded-md focus:outline-none
              focus:ring-2 focus:ring-blue-500"
                placeholder="Entrer le Prenom" />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Adresse E-mail
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
              <input
                type="email"
                className="w-full pl-10 pr-4 py-2
              bg-white border border-gray-300 rounded-md focus:outline-none
              focus:ring-2 focus:ring-blue-500"
                placeholder="Veuillez entrer votre adresse e-mail"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mot de Passe
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
              <input
                type="password"
                className="w-full pl-10 pr-4 py-2
              bg-white border border-gray-300 rounded-md focus:outline-none
              focus:ring-2 focus:ring-blue-500"
                placeholder="Veuillez entrer votre password"
              />
            </div>
          </div>
          <button
            type="submit"
            className="w-full cursor-pointer bg-blue-500
          hover:to-blue-700 text-white py-2 rounded-md font-medium
            transition duration-300"
          >
            S'inscrire
          </button>

          <Link to={'/login'} className="text-blue-500 hover:underline ">
              Se connecter
          </Link>
        </form>
        {/*Dividder*/}
      </div>
    </div>
  );
};

export default Register;

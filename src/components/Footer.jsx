import React from 'react'
import { Link } from 'react-router-dom'
import {Car, Facebook, Instagram, Twitter , Phone, Mail, MapPin} from 'lucide-react'

const Footer = () => {
  return (
    <footer className='bg-gray-900 text-gray-300 py-16 px-4 sm:px-6 lg:px-20'>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
            <div className="">
                <Link to={'/'} className='flex items-center space-x-2'><Car
                className='w-8 h-8 text-blue-500'/><span className='text-xl font-bold'
                >Phenix-Car</span></Link>
                <p className='leading-relaxed my-4'>
                    Votre partenaire de confiance pour la location de voitures haut de
                    gamme. Profitez de la liberté de la route grâce à nos véhicules de 
                    qualité et à notre service exceptionnel.
                </p>
                <div className="flex gap-4 mt-2">
                    <Facebook className='hover:text-white cursor-pointer'/>
                    <Instagram className='hover:text-white cursor-pointer'/>
                    <Twitter className='hover:text-white cursor-pointer'/>
                </div>
            </div>

            {/* Lien Rapide*/}
            <div className="">
                <h4 className='text-white font-semibold mb-4'>Liens</h4>
                <ul className='space-y-2'>
                    <li><a href="#" className='hover:underline'>Acceuil</a></li>
                    <li><a href="#" className='hover:underline'>Nos Véhicules</a></li>
                    <li><a href="#" className='hover:underline'>Qui SOmmes-nous</a></li>
                    <li><a href="#" className='hover:underline'>Contact</a></li>
                    <li><a href="#" className='hover:underline'>Termes & Conditions</a></li>
                </ul>
            </div>
            {/* Lien Rapide*/}
            <div className="">
                <h4 className='text-white font-semibold mb-4'>Contactez-nous</h4>
                <ul className='space-y-2'>
                    <li className='flex items-center gap-2'><Phone 
                    className='text-blue-400 w-5 h-5'/> +242 06 841 24 59</li>
                    <li className='flex items-center gap-2'><Mail
                    className='text-blue-400 w-5 h-5'/> contact@phoenix-car.com</li>
                    <li className='flex items-center gap-2'><MapPin
                    className='text-blue-400 w-5 h-5'/> 24, Rue NGO - Talangaï</li>
                </ul>
            </div>
        </div>
        {/* Bottom bar*/}
        <div className="border-t border-gray-700 mt-10 py-6 text-sm flex flex-col
        sm:flex-row justify-between items-center text-gray-600">
        <p>&copy; {new Date().getFullYear()} Jerna Service Concept. Tous droits réservés</p>
            <div className="flex gap-4 mt-4 sm:mt-0">
                <a href="#" className='hover:underline'>Politique Privée</a>
                <a href="#" className='hover:underline'>Termes & Conditions</a>
            </div>
        </div>
    </footer>
  )
}

export default Footer
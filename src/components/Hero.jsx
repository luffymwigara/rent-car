import React, {useEffect} from 'react'
import { MapPin, Calendar, Search } from 'lucide-react'
// ScrollReveal
import ScrollReveal from 'scrollreveal'

const Hero = () => {

  const sr = ScrollReveal();

  useEffect(() => {
    sr.reveal('.hero-reveal', {
        distance: '50px',
        easing: 'ease-in-out',
        duration: 1000,
        origin: 'left',
        reset: false
    })
  }, [])

  useEffect(() => {
    sr.reveal('.head-reveal', {
        scale: 0.85,
        distance: '0px',
        easing: 'ease-in-out',
        duration: 1500,
        reset: false
    })
  }, [])

  useEffect(() => {
    sr.reveal('.reveal-y', {
        distance: '100px',
        easing: 'ease-in-out',
        duration: 1500,
        origin: 'bottom',
        interval: 200,
        reset: false
    })
  }, [])

  return (
    <section className='bg-gradient-to-br from-blue-500 to-blue-700
    text-white sm:py-22 py-10 text-center'>
        <h1 className='text-3xl sm:text-4xl font-bold mb-4 hero-reveal'>Trouver votre véhicule de confort chez <span
        className='text-orange-500'> Phenix-Car</span></h1>
        <p className='text-lg sm:text-xl mb-12 text-gray-200 hero-reveal'>Découvrez notre incroyable catalogue de véhicule. Reservez maintenant 
        et roulez en toute confiance.</p>

        <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 max-w-4xl mx-auto
        grid grid-cols-1 sm:grid-cols-4 gap-4 items-end text-black">
            {/*Pickup Location*/}
            <div className="">
                <label className='flex items-center gap-2 text-sm font-semibold
                text-gray-700 mb-2'><MapPin className='h-5 w-5'/><span>Lieu de location</span></label>
                <select className='w-full p-0 border-gray-300 rounded cursor-pointer' id="">
                    <option value="" disabled>Selectionnez la ville</option>
                    <option value="">Brazzaville</option>
                    <option value="">Pointe-Noire</option>
                </select>
            </div>
            {/*Date Pickup Location*/}
            <div className="">
                <label className='flex items-center gap-2 text-sm font-semibold
            text-gray-700 mb-2'>
                    <Calendar className='w-5 h-5'/><span>Date Départ</span>
                </label>
                <input type="date" className='w-full p-2 border border-gray-300 
                rounded cursor-pointer' />
            </div>
            {/*Date Return Location*/}
            <div className="">
                <label className='flex items-center gap-2 text-sm font-semibold
            text-gray-700 mb-2'>
                    <Calendar className='w-5 h-5'/><span>Date Retour</span>
                </label>
                <input type="date" className='w-full p-2 border border-gray-300 
                rounded cursor-pointer' />
            </div>
            {/*Button*/}
            <div className="">
                <button className='flex items-center justify-center gap-2 w-full
                cursor-pointer bg-blue-500 text-white p-2 rounded hover:bg-blue-700
                transition duration-300'>
                    <Search className='w-5 h-5'/> <span>Rechercher Véhicule</span>
                </button>
            </div>
        </div>

        {/*Stats*/}
        <div className="mt-16 max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8
        text-white hero-reveal">
            <div className="">
                <h2 className='sm:text-4xl text-3xl font-bold'>200+</h2>
                <p className='sm:text-lg text-gray-200'>Véhicules Prenium</p>
            </div>
            <div className="">
                <h2 className='sm:text-4xl text-3xl font-bold'>60+</h2>
                <p className='sm:text-lg text-gray-200'>Location</p>
            </div>
            <div className="">
                <h2 className='sm:text-4xl text-3xl font-bold'>24/7</h2>
                <p className='sm:text-lg text-gray-200'>Assistance</p>
            </div>
            <div className="">
                <h2 className='sm:text-4xl text-3xl font-bold'>99%</h2>
                <p className='sm:text-lg text-gray-200'>Satisfaction</p>
            </div>
        </div>
    </section>
  )
}

export default Hero
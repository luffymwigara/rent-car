import React from 'react'
import {Shield, Clock4, CreditCard, MapPin, 
    Headphones, FileBadge, Users, Zap} from 'lucide-react'

const features = [
    {
        title : "Entièrement assurée",
        description: "Tous nos véhicules sont livrés avec une couverture\
        d'assurance complète pour votre tranquilité d'esprit.",
        icon: <Shield className='w-8 h-8' />
    },
    {
        title : "Entièrement assurée",
        description: "Tous nos véhicules sont livrés avec une couverture\
        d'assurance complète pour votre tranquilité d'esprit.",
        icon: <CreditCard className='w-8 h-8' />
    },
     {
        title : "Entièrement assurée",
        description: "Tous nos véhicules sont livrés avec une couverture\
        d'assurance complète pour votre tranquilité d'esprit.",
        icon: <Headphones className='w-8 h-8' />
    },
    {
        title : "Entièrement assurée",
        description: "Tous nos véhicules sont livrés avec une couverture\
        d'assurance complète pour votre tranquilité d'esprit.",
        icon: <MapPin className='w-8 h-8' />
    },
   
    
]

const Features = () => {
  return (
    <section className='py-16 bg-gray-400 px-4 sm:px-6 lg:px-28'>
      <div className="max-w-7xl mx-auto text-center">
      <h2 className='sm:text-4xl text-3xl font-bold text-gray-800 mb-4 head-reveal'>Pourquoi faire confiance à Phénix-Car ?</h2>
        <p className='text-gray-600 mb-12 max-w-2xl mx-auto text-lg head-reveal'>
            Nous nous engageons à vous fournir la meilleure
            experience de location de voiture grâce à notre
            approche personnalisée.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((feature, index) => (
                <div className="flex flex-col bg-white items-center
                text-center border-gray-300 rounded-lg p-6 shadow-sm
                hover:shadow-md transform hover:-translate-y-2 transition duration-300 reveal-y" key={index}>
                    <div className="w-16 h-16 flex items-center justify-center rounded-full
                    bg-blue-500 mb-4 text-white">
                        {feature.icon}
                    </div>
                    <h3 className='text-lg font-semibold text-gray-800'>{feature.title}</h3>
                    <p className='text-sm text-gray-600'>{feature.description}</p>
                </div>
            ))}    
        </div> 
      </div>  
    </section>
  )
}

export default Features
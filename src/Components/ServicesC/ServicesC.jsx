import React from 'react'
import Services from '../../Json/Services.json'
import { FaGlobe } from "react-icons/fa";
import { RiMoneyRupeeCircleFill } from "react-icons/ri";
import { BsBuildingsFill } from "react-icons/bs";
import { IoIosChatbubbles } from "react-icons/io";
import { HiSpeakerphone } from "react-icons/hi";
const ServicesC = () => {
    const icon ={
        "<FaGlobe />" : <FaGlobe />,
        "<RiMoneyRupeeCircleFill />" : <RiMoneyRupeeCircleFill />,
        "<IoIosChatbubbles />" : <IoIosChatbubbles />,
        "<HiSpeakerphone />" : <HiSpeakerphone />,
        "<BsBuildingsFill />" : <BsBuildingsFill />


    }
  return (
<section className="py-16">
  <div className="container px-6 lg:px-12">
    <h3 className="text-4xl font-bold mb-3 text-secondary-blue">
      {Services.sectionTitle}
    </h3>
    <p className="text-lg md:text-xl mb-8 text-gray-600">
      {Services.sectionSubtitle}
    </p>

    {/* First row — 3 cards */}
    <div className="flex flex-wrap gap-6 mb-8">
      {Services.services.slice(0, 3).map((element, index) => (
        <div
          key={index}
          className={`${element.colorClass} w-full sm:w-[calc(50%-1.55rem)] lg:w-[calc(33.333%-1rem)] p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300`}
        >
          <span className="text-4xl mb-4 inline-block text-primary-purple">
            {icon[element.icon]}
          </span>
          <h3 className="text-2xl font-semibold mb-2">{element.title}</h3>
          <p className="text-base lg:text-lg text-gray-700">
            {element.description}
          </p>
        </div>
      ))}
    </div>

    {/* Second row — 2 cards */}
    <div className="flex flex-wrap gap-6">
      {Services.services.slice(3).map((element, index) => (
        <div
          key={index}
          className={`${element.colorClass} w-full sm:w-[calc(50%-1.5rem)] lg:w-[calc(50%-0.75rem)] p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300`}
        >
          <span className="text-4xl mb-4 inline-block text-primary-purple">
            {icon[element.icon]}
          </span>
          <h3 className="text-2xl font-semibold mb-2">{element.title}</h3>
          <p className="text-base lg:text-lg text-gray-700">
            {element.description}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>




  )
}

export default ServicesC

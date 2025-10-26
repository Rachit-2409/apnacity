import React from 'react'
import Services from '../../Json/Services.json'
import { FaGlobe } from "react-icons/fa";
import { RiMoneyRupeeCircleFill } from "react-icons/ri";
import { BsBuildingsFill } from "react-icons/bs";
import { IoIosChatbubbles } from "react-icons/io";
import { HiSpeakerphone } from "react-icons/hi";
import { IoIosArrowForward } from "react-icons/io";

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
<div className='mt-8 flex flex-wrap justify-between'>
    {Services.services.map((element, index)=>{return <div className={`${element.colorClass} m-2 p-8 ${index <= 2 ? 'lg:w-[calc(100%/3-1.1rem)]' : 'lg:w-[calc(100%/2-1rem)]'} ${index == 1 || index == 2 ? 'text-secondary-blue' : 'text-white'} rounded-xl md:w-[calc(100%/2-1rem)] w-full`}>
      <span className='text-3xl mb-2 inline-block'>{icon[element.icon]}</span>
      <h4 className={`text-lg lg:text-xl font-semibold mb-2`}>{element.title}</h4>
      <p className='text-lg mb-6'>{element.description}</p>
      <a href="#" className='flex items-center gap-2'>Know More <IoIosArrowForward />
</a>

    </div>})}
</div>
   
  </div>
</section>




  )
}

export default ServicesC

import React from 'react'
import RegisterImage from '../../src/assets/Register.png'
import RegistrationForm from '../Components/RegistrationForm/RegistrationForm'
const Register = () => {
  return (
    <div className='flex py-24'>
        <div className='lg:w-1/2 px-8'>
          <img src={RegisterImage} alt="" className='lg:w-[550px]' />
        </div>
          <div className='lg:w-1/2 px-8'>
            <RegistrationForm/>
        </div>
    </div>
  )
}

export default Register

import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    
      <div className="md:mx-10">
        {/*.............grid section.......... */}
        <div className="flex flex-col sm:grid sm:[grid-template-columns:3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
          
          {/*.............left section.......... */}
          <div>
            <img src={assets.newlogo2} alt="Logo" className="mb-5 w-40" />
            <p className='w-full md:w-2/3 text-gray-600 leading-6'>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
              Laboriosam omnis dicta molestias adipisci maxime ab officiis esse
              magni, commodi ipsum beatae soluta alias explicabo minima
              perferendis dolorum unde eum blanditiis. Veniam consequatur amet
              nemo cumque perferendis magnam expedita totam.
            </p>
          </div>

          {/*.............Center section.......... */}
          <div>
            <p className="text-xl font-medium mb-5">Company</p>
            <ul className="flex flex-col gap-2 text-gray-600">
              <li>Home</li>
              <li>About us</li>
              <li>Contact us</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          {/*.............right section.......... */}
          <div>
            <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
            <ul className="flex flex-col gap-2 text-gray-600">
              <li>+1999999999</li>
              <li>example@gmail.com</li>
            </ul>
          </div>
        </div>

        {/*............copy right........ */}
        <div className="py-5 text-sm text-center">
            <hr/>
          <p>Copyright © 2025 Prescripto - All Rights Reserved</p>
        </div>
      </div>
   
  )
}

export default Footer

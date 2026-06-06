import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <div>

      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] items-start gap-14 my-10 mt-40 text-sm'>

        {/* Brand Section */}
        <div>
          <img
            className='h-40 w-auto -ml-2 mb-3'
            src={assets.logo}
            alt="AASIF ELITE"
          />

          <p className='w-full md:w-4/5 text-gray-600 text-base'>
            AASIF ELITE is a modern fashion destination offering premium
            clothing and timeless style. We believe luxury is found in every
            detail, bringing confidence and elegance to every outfit.
          </p>
        </div>

        {/* Company Section */}
        <div className='pt-24'>
          <p className='text-xl font-medium mb-5'>COMPANY</p>

          <ul className='flex flex-col gap-2 text-gray-600'>
            <Link to='/' className='hover:text-black transition duration-300'>
              Home
            </Link>

            <Link to='/collection' className='hover:text-black transition duration-300'>
              Collections
            </Link>

            <Link to='/about' className='hover:text-black transition duration-300'>
              About AASIF ELITE
            </Link>
          </ul>
        </div>

        {/* Contact Section */}
        <div className='pt-24'>
          <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>

          <ul className='flex flex-col gap-2 text-gray-600'>
            <li>📞 +91 XXXXX XXXXX</li>
            <li>✉️ support@aasifelite.com</li>
            <li>📍 Chennai, Tamil Nadu</li>
          </ul>
        </div>

      </div>

      <div>
        <hr />

        <p className='py-5 text-sm text-center text-gray-600'>
          © 2026 AASIF ELITE. All Rights Reserved.
        </p>
      </div>

    </div>
  )
}

export default Footer
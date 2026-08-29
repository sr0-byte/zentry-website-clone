import React from 'react'
import { FaEnvelope, FaGithub, FaInstagram, FaMailBulk, FaWhatsapp } from 'react-icons/fa'
import { Link } from 'react-router-dom'
const links=[
    {href:'https://www.instagram.com/saravana.2oo6/',icon:<FaInstagram/>},
    {href:'https://github.com/sr0-byte',icon:<FaGithub/>},
    {href:'mailto:saravanan.r2857@gmail.com',icon:<FaEnvelope/>},
    {href:'https://wa.me/916381900762',icon:<FaWhatsapp/>}
]

const Footer = () => {
  return (
    <footer className='w-screen bg-violet-300 py-4  text-black'>
      <div className="container mx-auto flex flex-col justify-between gap-4 px-4 md:flex-row ">
        <p className='text-center text-sm md:text-left'>&copy;SaroXZ 2024. All rights reserved</p>
        <div className="flex justify-center gap-4 md:justify-start">
            {links.map((link)=>(
                <a key={link.href} href={link.href} target='_blank'
                   rel='noopener noreferrer' 
                   className='text-black transition-colors duration-500 ease-in-out hover:text-white'>
                    {link.icon}
                </a>
            ))}
        </div>
        <Link to="/privacy-policy"
           className='text-center text-sm hover:underline md:text-right'>Privacy Policy</Link>
      </div>
    </footer>
  )
}

export default Footer

/**
        &copy; → ©
        \00A9 → ©

        noopener → prevents the new page from being able to access the window.opener property.
                    Without it, the new page could potentially manipulate the original page (a security risk called tabnabbing).

        noreferrer → prevents the browser from sending the referrer URL (the page where the click came from) to the new site.
                    This adds privacy by not exposing your site’s URL.
 */
import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
    // function butto(){
    //     document.body.style.backgroundColor='black'
    //     document.body.style.color='white'
    // }
  return (
    <div>
      <div className='h5 d-flex justify-content-between px-4'>
        <div>
            <Link to={'/'} className='text-dark navbutton'>Sai Shubham Tours and Travels</Link>
        </div>
        <div className='middelNav'>
            <ul className='nav d-flex justify-content-between'>
                <li><Link to={'/'} className='text-dark navbutton'>Home</Link></li>
                <li><Link to={'/about'} className='text-dark navbutton'>About</Link></li>
                <li><Link to={'/gallery'} className='text-dark navbutton'>Gallery</Link></li>
                <li><Link to={'/services'} className='text-dark navbutton'>Services</Link></li>
                <li><Link to={'/contact'} className='text-dark navbutton'>Contact</Link></li>
                <li>
                    <button className='mode'>
                        <svg xmlns="http://www.w3.org/2000/svg" height={30} viewBox="0 0 640 640"><path d="M320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576C388.8 576 451.3 548.8 497.3 504.6C504.6 497.6 506.7 486.7 502.6 477.5C498.5 468.3 488.9 462.6 478.8 463.4C473.9 463.8 469 464 464 464C362.4 464 280 381.6 280 280C280 207.9 321.5 145.4 382.1 115.2C391.2 110.7 396.4 100.9 395.2 90.8C394 80.7 386.6 72.5 376.7 70.3C358.4 66.2 339.4 64 320 64z"/></svg>
                    </button>
                </li>
            </ul>
        </div>
        <div>
            <button className='bg-primary btn-outline-primary px-4 rounded-pill py-2'><Link to={'/contact'} className='text-white navbutton'>Book Now</Link></button>
        </div>
      </div>
    </div>
  )
}

export default Nav

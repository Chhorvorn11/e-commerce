import React, { useState } from 'react'
import { NavLink, Outlet } from 'react-router'
import { TiThMenu } from 'react-icons/ti'
import { Link } from 'react-router'
import { FaRegHeart } from 'react-icons/fa'
import { FaUserCircle } from 'react-icons/fa'
import { IoCartOutline } from 'react-icons/io5'
import { IoHomeOutline } from 'react-icons/io5'
import { MdOutlinePermContactCalendar } from 'react-icons/md'
import { FcAbout } from 'react-icons/fc'
import { ImCancelCircle } from 'react-icons/im'


function RootLayout() {

    const [isMenu, setMenu] = useState(false);

    const handleShowMenu = () => {
        setMenu(true);
    }
    const handleHideMenu = () => {
        setMenu(false);
    }

    return (
        <>
            <div className="bg-blue-950 text-white py-2 relative">
                <p className=" text-center" >🚚Free Shipping on order over <span className='text-red-600'>50$</span>🌟</p>
            </div>
            <div className=' flex justify-between items-center px-20 py-4 ' >
                <div className="logo flex items-center gap-4">
                    <TiThMenu className='md:hidden' onClick={handleShowMenu}/>
                    <Link className=' font-bold hover:text-blue-700'>KH</Link>
                </div>

                {/* destop navbar */}

                <div className="nav-bar hidden md:block">
                    <nav className='gap-5 flex'>

                        <NavLink to="/" className={({isActive}) =>
                        isActive ? "text-blue-700 underline" : "text-black hover:text-blue-700 hover:underline"}
                        > 
                        Home </NavLink>

                        <NavLink to="/product"  className={({isActive}) =>
                        isActive ? "text-blue-700 underline" : "text-black hover:text-blue-700 hover:underline"}
                         > Product </NavLink>

                        <NavLink to="/about" className={({isActive}) =>
                        isActive ? "text-blue-700 underline" : "text-black hover:text-blue-700 hover:underline"}
                        > About </NavLink>

                        <NavLink to="/contact"  className={({isActive}) =>
                        isActive ? "text-blue-700 underline" : "text-black hover:text-blue-700 hover:underline"}
                        > Contact </NavLink>
                    </nav>
                </div>

                {/* Mobile Navbar */}

                <div className={` ${isMenu ? 'left-0' : '-left-60'}  bg-blue-950 w-60 h-screen absolute top-0  p-5 transition-all duration-300 md:-left-60` }>
                    <div className=' w-full h-75 flex-col gap-6' >
                        <div className='flex justify-end'>
                            <ImCancelCircle className=
                            'text-white text-2xl hover:bg-slate-700  hover:cursor-pointer transition-all' onClick={handleHideMenu} />
                        </div>
                        <div className='mt-20'>
                            <div className='flex items-center gap-3 p-2 hover:bg-slate-700 rounded-xl' onClick={handleHideMenu}>
                                <IoHomeOutline className='text-white' />
                                <NavLink to="/" className='text-white'>Home</NavLink>
                            </div>
                            <div className='flex items-center gap-3 p-2  hover:bg-slate-700 rounded-xl' onClick={handleHideMenu}>
                                <IoCartOutline className='text-white' />
                                <NavLink to="/product" className='text-white'>Product</NavLink>
                            </div>
                            <div className='flex items-center gap-3 p-2  hover:bg-slate-700 rounded-xl'onClick={handleHideMenu}>
                                < FcAbout className='text-white' />
                                <NavLink to="/about" className='text-white'>About</NavLink>
                            </div>
                            <div className='flex items-center gap-3 p-2  hover:bg-slate-700 rounded-xl'onClick={handleHideMenu}>
                                <MdOutlinePermContactCalendar className='text-white' />
                                <NavLink to="/contact" className='text-white'>Contact</NavLink>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="icon  flex gap-4">
                    <FaRegHeart />
                    <FaUserCircle />
                    <IoCartOutline />
                </div>
            </div>




            <Outlet />
        </>
    )
}

export default RootLayout

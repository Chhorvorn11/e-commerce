import React from 'react'
import { Link } from 'react-router'


function Products({ id, image, title, price }) {
    return (
        <>


                < Link
                to={`/product/${id}`}
                key={id}
                    className=' w-[22%] min-w-62 p-6 rounded-xl border border-gray shadow-[0px_0px_1px_gray] hover:shadow-[0px_0px_4px_blue]  hover:-translate-y-4 transition-all duration-300'>
                    <div className=' h-80 p-7'>
                        <img src={image}
                            alt=""
                            className='w-full h-full' />
                        {/* <img src={img} alt="" /> */}
                    </div>
                    <div>
                        <p className='line-clamp-1'>{title}</p>
                        <p className='text-green-600'>{price}</p>
                    </div>
                </Link>

        
        </>
    )
}

export default Products

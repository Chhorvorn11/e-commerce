import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router'
import img from '../Image/iphone01.jpg'
import Products from '../components/Products';


function Home() {

  const [product, setProduct] = useState([]);

  useEffect(() => {
    //async and await

    async function dataFecth() {
      // const res = await fetch("https://akestoreapi.com/products")
      // const data = await res.json();
      // console.log(data)
      //axios

      await fetch('https://fakestoreapi.com/products')
        .then(response => response.json())
        .then(data => {
          console.log(data)
          setProduct(data)
        })
        .catch(err => console.log(`Error Connetions ${err.message}`))

    }
    dataFecth()



  }, [])


  return (
    <>
      <div>

        {/* Section 1 */}
        <div className='bg-slate-700 max-w-7x1 h-screen mx-auto flex justify-center items-center '>
          <div className='text-white text-center '>
            <h3 className='font-semibold text-2xl'>New Collection</h3>
            <h1 className='font-semibold text-3xl'>Luxury Without Labels</h1>
            <p>Explore new-in product and best sellers</p>
            <button className='bg-blue-400 p-2 rounded-md' to="/product">View Collection</button>
          </div>
        </div>

        {/* Section 2 */}
        <div className='bg-blue-950 text-center  mx-auto p-6'>
          <h2 className='text-2xl font-medium text-white'>Best Seller</h2>
          <p className='text-gray-300'>Explore our best seller products</p>
        </div>

        {/* Product */}
        <div className=' p-3 mt-6'>
          <div className=' flex  px-22 justify-center flex-wrap gap-6 '>

            {/* mapping card */}
            {product.map(pro => (
              <Products

                id={pro.id}
                image={pro.image}
                title={pro.title}
                price={pro.price}
              />
            ))}


          </div>
        </div>

      </div>
    </>
  )
}
export default Home
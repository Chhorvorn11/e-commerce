import React from 'react'
import Reacts, { useEffect, useState } from 'react'
import Products from '../components/Products';

function Product() {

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

    </>
  )
}

export default Product
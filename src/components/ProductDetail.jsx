import React, { useEffect, useState } from 'react'
import { FaGreaterThan } from 'react-icons/fa'
import { useParams } from 'react-router'
import { Link } from 'react-router'

function ProductDetail({ id, image, title, price }) {

    const params = useParams();
    console.log(params.id);

    const [product, setProduct] = useState([]);
    
      useEffect(() => {
        //async and await
    
        async function dataFecth() {
          // const res = await fetch("https://akestoreapi.com/products")
          // const data = await res.json();
          // console.log(data)
          //axios
    
          await fetch(`https://fakestoreapi.com/products/${params.id}`)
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
            <div className='w-7xl mx-auto h-screen'>
                <div >
                    <span className='flex items-center gap-2'>
                        <Link to='/'>Home</Link>
                        <FaGreaterThan />
                        <Link to='/Product'>Product</Link>
                        <FaGreaterThan /> Title
                    </span>
                </div>
                {/* Product detail */}
                <div className='flex justify-between p-7 gap-5'>
                    <div className='border-2 rounded-2xl w-[50%] h-125 flex justify-center items-center'>
                        <div>

                        <img className='h-120 w-90 ' src={product.image} alt="" />
                        </div>
                    </div>
                    <div className='border-2 rounded-2xl w-[50%] h-125'>
                        <div className='p-10'>
                            <h3 className='text-2xl'>men's clothing</h3>
                            <p className='text-3xl py-5'>{product.title}</p>
                            <p className='font-medium '>{product.price}</p>
                            <div className='flex gap-4 p-7'>
                                <button className='border-2 px-9 rounded-1.5xl '>- 1 +</button>
                                <button className='bg-slate-600 text text-white rounded-1.5xl px-9 '>Add to Card</button>
                            </div>
                            <p>Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing. And Solid stitched shirts with round neck made for durability and a great fit for casual fashion wear and diehard baseball fans. The Henley style round neckline includes a three-button placket.</p>
                            {/* <p className='line-clamp-1'>{title}</p>
                        <p className='text-green-600'>{price}</p> */}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ProductDetail

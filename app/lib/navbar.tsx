"use client"

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

const options:any = ["all", "electronics", "electricals", "personal development" ]
let x = "wall+paper"
let catalog = [
  {name: 'chocolate'},
  {name: 'bycycle'},
  {name: 'computer'},
  {name: 'electronics'},
  {name: 'softwares'},
  {name: 'properties'},
  {name: 'phones'},

]
const Navbar = () => {
  const [product, setProduct] = useState("")

  const router = useRouter()


  return (
    <>
        <div className='w-full h-5 bg-blue-400'></div>
        <nav className='bg-amber-200 p-2 max-[1000px]:hidden'>
            <div className="flex justify-center items-center gap-15 w-full">
              <Link href="/">Home</Link>
              <div className="flex">
              
                 {/*
                    <select className='sel capitalize text-[14px] bg-[white] max-w-[40px]' id="fruits" name="fruits" onClick={
                      () => {
              
                               }}>
                      {options.map((value:any, index:any) => (
                        <option className='opt'  key={index} value={value}>{value}</option>
              
                      ))}
                    </select>
               */}
              
              
                <input
                className='w-[500px] border-2 border-black'
                type="search"
                placeholder=' Search for products'
                onChange={(event) => setProduct(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                      console.log("product ", product)
                      router.push(`/products?cat=${product}`)
                  }
                }}
                />
                <button className='w-[35px] h-[35px] p-1 bg-red-600 cursor-pointer' onClick={() => {
              
                  console.log("product ", product)
                  router.push(`/products?cat=${product}`)
                }}>
                  <img width={'30px'} src="/icons/glass12.png" alt="search" />
                </button>
              </div>
              <div className='flex justify-center gap-3'>
                <Link href={`/cart`}>
                  Cart
                </Link>
                <Link href={`/user`}>
                  Profile
                </Link>
              </div>
            </div>
            <div className='p-2 m-2 border-t-2 border-stone-400 flex justify-center gap-10'>

              {catalog.map((value, index) => (
                <Link key={index} className='capitalize text-stone-700 hover:text-black' href={`/products?cat=${value.name}`}>{value.name}</Link>

              ))}
              

              

            </div>

        </nav>

        <nav className='bg-amber-200 p-4 min-[1000px]:hidden mobile'>
            <div className="flex flex-row justify-between">
              <button className='cursor-pointer' onClick={() => {
          

                

             let pad = document.getElementById("pad")

             console.log("pad", pad)


            pad?.classList.toggle("hidden")
          
              }}>Menu</button>
              <Link href={`/`}>Home</Link>
              <div className='flex gap-2'>
                <Link href={`/cart`}>Cart</Link>
                <div className='text-[grey]'>|</div>
                <Link href={`/user`}>Profile</Link>
              
              </div>
            </div>

          
            
            <div className='flex  bg-red-300 w-full mt-1'>
                
              <input 
              className='w-[500px] border-2 border-black w-full'
              type="search" 
              placeholder=' Search for products'
              onChange={(event) => setProduct(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                    console.log("product ", product)
                    router.push(`/products?cat=${product}`)
                }
              }}
              />
               <button className='w-[35px] h-[35px] p-1 bg-red-600 cursor-pointer' onClick={() => {
                 router.push(`/products?cat=${product}`)
                 
               }}>
                <img width={'30px'} src="/icons/glass12.png" alt="search" />
              </button>
            </div>

        </nav>

        <div id='pad' className='hidden absolute w-full h-full bg-amber-400 z-1000000 top-0'>
          <button className='absolute right-0 cursor-pointer bg-[silver] p-1 m-1 rounded-[6px] text-[grey] hover:bg-black'
          onClick={() => {

            let pad = document.getElementById("pad")
            pad?.classList.add("hidden")
          }
          }>Cancel</button>
          <br /><br />
          <div className='flex flex-col'>
            {catalog.map((value, index) => (
              <Link className='ml-4 capitalize border-b-1 border-black' key={index} href={`products?cat=${value.name}`}
              onClick={() => {
                
                let pad = document.getElementById("pad")
                pad?.classList.add("hidden")
              }}>{value.name}</Link> 
            ))}
          </div>
          
        </div>
    </>
  )
}

export default Navbar
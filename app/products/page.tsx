"use client"

import { useSearchParams } from 'next/navigation'
import React from 'react'



const Products = () => {
  let query = useSearchParams()
  let a = query.get("cat")

  

  return (
    <>
        <h1>Products {a}</h1>
    </>
  )
}

export default Products
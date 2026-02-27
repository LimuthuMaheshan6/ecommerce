"use client"

import { useParams, useSearchParams } from "next/navigation"




export default function Product() {

    const params = useParams()
    const query = useSearchParams()


    
    return (
        <>
            <h1 className="text-4xl">Products Work {params.id} </h1>
        </>
    )
}
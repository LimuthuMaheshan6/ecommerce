import React from 'react'

const Cart = () => {

  let table_att = [
    "Name", 
    "Order",
    "Index",
    "Quantity"
  ]
  return (
    <>
        <div className="h-2"></div>
        <h2 className='text-2xl max-md:text-center ml-2'>Cart</h2>

        <table>
            <thead>
               <tr>
                
                {table_att.map((value, index) => (

                    <th key={index} className='px-2'>{value}</th>
                ))}
                
              </tr> 
            </thead>
        </table>
    </>
  )
}

export default Cart
import React from 'react'

const List = ({transaction, removeTransaction, editTransaction})=>{
  return (
    
       <>
       
    

    
      <li className={transaction.amount > 0 ? " my-2 relative p-4 rouned-md shadow-lg bg-green-200 rounded-xl": " my-2 relative p-4 rouned-md shadow-lg bg-pink-200 rounded-xl"}>
        <p text-sm text-gray-300 my-2>#id:{transaction.id}</p>
        <h1 className='text-2xl font-bold my-2'>{transaction.amount}</h1>
        <h2 className='text-lg font-bold'>{transaction.text}</h2>
        <div className='absolute right-2 bottom-2'> 
          <button  onClick={() => editTransaction(transaction)} className='bg-yellow-500 hover:bg-yellow-600 cersor-pointer text-sm font-semibold text-white mx-2 p-2 rounded-md'>Edit</button>
          <button onClick={() => removeTransaction(transaction.id)} className='bg-red-500 hover:bg-red-600 cersor-pointer text-sm font-semibold text-white mx-2 p-2 rounded-md'>Delete</button>
        </div>
      </li>
    

   </>
    
  )
}

export default List

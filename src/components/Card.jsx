import React from 'react'

const Card = ({transactions}) => {

  const income = transactions.filter(transaction => transaction.amount > 0).reduce((a, c) => a + c.amount, 0)
  const expense = transactions.filter(transaction => transaction.amount < 0).reduce((a, c) => a + c.amount, 0)
  const  balance = transactions.reduce((a, c) => a + c.amount, 0)
  
  return (
    <div className='grid grid-cols-1 md:grid-cols-3 gap-4 my-6'>
      <div className='bg-green-500 text-xl text-white font-semibold p-4 rounded-md'><h1>Total Income :</h1>
      <h1 className='text-2xl font-bold text-white my-2 co'>{income}</h1>

      </div>
      <div className='bg-red-500 text-xl text-white font-semibold p-4 rounded-md'><h1>Total Expense :</h1>
      <h1 className='text-2xl font-bold text-white my-2 co'>{expense}</h1>

      </div>
      <div className='bg-yellow-500 text-xl text-white font-semibold p-4 rounded-md'><h1>Total Balance :</h1>
      <h1 className='text-2xl font-bold text-white my-2 co'>{balance}</h1>

      </div>
      </div>
      
  )
}

export default Card

import React from 'react'
import List from './List'

const ListGroup = ({transactions , removeTransaction , editTransaction}) => {

  if(transactions.length === 0){
    return(

    
       <h1 className='text-center font-semibold text-2xl'>
       No Transaction Yet !
    </h1>
    )
  }
  return (
    <>
    <h1 className='text-center font-semibold text-2xl'>
      All Transaction : 
    </h1>
    <ul className='mt-6'>
      {
        transactions.map(transaction =>{
          return (
                 <List  key={transaction.id} transaction={transaction} removeTransaction={removeTransaction} editTransaction={editTransaction}/>
          )
        })
      }
      </ul>
    </>
    
  )
}

export default ListGroup

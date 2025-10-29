import { useEffect, useState } from "react";

const Form = ({addTransaction , edit , updateTransaction}) => {

  const [text ,setText] = useState("")
  const [amount ,setAmount] = useState("")

const handleSubmit = (e) => {
   e.preventDefault()

   !edit.isEdit ? 
   addTransaction({id : crypto.randomUUID() , text , amount : parseInt(amount) }) :
   updateTransaction({id : edit.transaction.id , text , amount : +amount})

   setText("")
   setAmount("")
}


useEffect(() => {

  setText(edit.transaction.text)
  setAmount(edit.transaction.amount)

},[edit])

  return(
    <form  onSubmit = {(e) => handleSubmit(e)}className=" p-4 rounded-md">
      <h1  className="text-xl font-bold text-center  py-6">Enter Your Transaction</h1>
      <input  required value = {text} onChange={(e) => setText(e.target.value)} type="text" placeholder="Enter  Transaction " className="border border-gray-200 w-full my-2 p-2 rounded-md
      "/>
      
<input required value = {amount} onChange={(e) => setAmount(e.target.value)} type="text" placeholder="Enter Amount " className="border border-gray-200 w-full my-2 p-2 rounded-md
      "/>
      <button className="bg-green-400  hover:bg-greeen-600 w-full p-2 text-lg font-bold cursor-pointer rounded-md">Save Transaction</button>
      

                    
    </form>
  
)
};
export default Form
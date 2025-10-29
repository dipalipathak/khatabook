import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Form from "./components/Form";
import Card from "./components/Card";
import ListGroup from "./components/ListGroup";

const App = () => {
  const [transactions, setTransactions] = useState([
    // {
    //   id: 1,
    //   text: "Salary",
    //   amount: 200000
    // },
    // {
    //   id: 2,
    //   text: "Shopping",
    //   amount: -10000
    // },
    // {
    //   id: 3,
    //   text: "iphone-EMI",
    //   amount: -10000
    // },
    // {
    //   id: 4,
    //   text: "Rent",
    //   amount: -15000
    // },
    // {
    //   id:5,
    //   text: "Content-creater",
    //   amount: 25000
    // }
  ]);

  const [edit, setEdit] = useState({
    transaction: {},
    isEdit: false,
  });

  const removeTransaction = (id) => {
    setTransactions(
      transactions.filter((transaction) => transaction.id !== id)
    );
  };

  const addTransaction = (transaction) => {
    setTransactions([transaction, ...transactions]);
  };

  const editTransaction = (oldTransaction) => {
    setEdit({
      transaction: oldTransaction,
      isEdit: true,
    });
  };

  const updateTransaction = (updatedTransaction) => {
    setTransactions(
      transactions.map((transaction) =>
        transaction.id === updatedTransaction.id
          ? updatedTransaction
          : transaction
      )
    );
    setEdit({ transaction: {}, isEdit: false });
  };

  return (
    <div>
      <Navbar />
      <Form
        edit={edit}
        addTransaction={addTransaction}
        updateTransaction={updateTransaction}
      />
      <Card transactions={transactions} />

      <ListGroup
        transactions={transactions}
        removeTransaction={removeTransaction}
        editTransaction={editTransaction}
      />
    </div>
  );
};

export default App;

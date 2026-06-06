import React , {useState , useEffect, use} from 'react'
import Expense from './components/Expense'
import ExpenseList from './components/ExpenseList'
import Summary from './components/Summary'
import './App.css'

function App(){

  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = 
      localStorage.getItem("expenses")

      if(savedExpenses !== null){
        return JSON.parse(savedExpenses)
      }

      return[]
  })

  const [editingExpense , setEditingExpense] = useState(null)
    useEffect(() => {
      localStorage.setItem(
        'expenses' , 
        JSON.stringify(expenses)
      )
    }, [expenses])

  function deleteExpense(id) {

    const confirmed = window.confirm(
      "Are you sure you want to delete this expense?"
    )
    if(!confirmed){
      return
    }
    setExpenses(
      expenses.filter(expense => expense.id !== id)
    );
  }


  return(
    <div className="app-container">
      <h1> Expense Tracker </h1>

      <Summary expenses = {expenses} />

      <Expense 
        setExpenses = {setExpenses}
        expenses = {expenses}
        editingExpense = {editingExpense}
        setEditingExpense = {setEditingExpense}
       />

      <ExpenseList
        expenses={expenses}
        deleteExpense={deleteExpense}
        setEditingExpense = {setEditingExpense}
      />


    </div>
  )
}

export default App


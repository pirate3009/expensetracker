import React , {useState , useEffect} from 'react'

function Expense({ 
    setExpenses,
    expenses,
    editingExpense,
    setEditingExpense
}){

    const[title , setTitle] = useState('')
    const[amount , setAmount] = useState('')
    const[category , setCategory] = useState('food')
    const[customCategory , setCustomCategory] = useState('')
    const[date , setDate] = useState(
        new Date().toISOString().split('T')[0]
    )
    useEffect(() => {
        if (editingExpense) {
            setTitle(editingExpense.title)
            setAmount(editingExpense.amount)
            setCategory(editingExpense.category)
            setDate(editingExpense.date)
        }
    }, [editingExpense])

    function handleSubmit(){

        if(title.trim() === ''){
            alert("Please enter an expense name")
            return
        }

        if(amount === '' | amount <= 0){
            alert("Please enter a valid amount")
            return
        }

        if(editingExpense){
            console.log("Editing")
            const updatedExpenses = expenses.map(function(expense) {
                if(expense.id === editingExpense.id){
                    return{
                        id: expense.id,
                        title: title,
                        amount: Number(amount),
                        category:
                            category === "Other"
                                ? customCategory
                                : category,
                        date: date

                    }

                    
                }
                return expense
            })
            setExpenses(updatedExpenses)
            setEditingExpense(null) 
        }

        else{
            console.log("Adding")

            const newExpense = {
                id: Date.now(),
                title: title,
                amount: Number(amount),
                category:
                category === "Other"
                    ? customCategory
                    : category,
                date: date
            }
    
            setExpenses(prevExpenses => [
                ...prevExpenses,
                newExpense
            ])
        }
           
        setTitle('')
        setAmount('')
        setCategory('Food')
        setDate(new Date().toISOString().split('T')[0])
        setCustomCategory('');
    }
    return(
        <div className='card'>
            <h2> {editingExpense ? 'Edit Expense' : 'Add Expense'}
            </h2>

            <input
                type = "text"
                placeholder = "Expense Name"
                value = {title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <br /><br />

            <input
                type = "number"
                placeholder = "Amount"
                value = {amount}
                onChange={(e) => setAmount(e.target.value)}
            />

            <br /><br />

            <select
            value = {category}
            onChange={(e) => setCategory(e.target.value)}
            >
                <option>Food</option>
                <option>Travel</option>
                <option>Shopping</option>
                <option>Recharge</option>
                <option>Entertainment</option>
                <option>Education</option>
                <option>Other</option>
            </select> 

            {
                category === "Other" &&

                <div>

                    <br />

                    <input
                        type = "text"
                        placeholder="Enter Custom Category"
                        value = {customCategory}
                        onChange={(e) =>
                            setCustomCategory(e.target.value)
                        }
                    ></input>    
                </div>        
            }

            <br /><br />

            <input 
            type = "date"
            value = {date}
            onChange={(e) => setDate(e.target.value)}
            />

            <br /><br />

            <button onClick={handleSubmit}>
                 {editingExpense
                    ? 'Update Expense'
                    : 'Add Expense'} 
            </button>        
        </div>
    )
}

export default Expense
import React from 'react'

function Summary({expenses}){

    const total = expenses.reduce(
        (sum , expense) => sum + expense.amount,
        0
    )
    return (
    <div className="card total-card">

    <h2 className="total-heading">
        Total Expense
    </h2>

    <h1 className="total-amount">
        ₹{total}
    </h1>

    </div>  
)
}

export default Summary
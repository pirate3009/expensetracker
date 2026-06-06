import React from 'react';

function ExpenseList({
    expenses,
    deleteExpense,
    setEditingExpense
}) {

    if (expenses.length === 0) {
        return (
            <div className="card">
                <h2>Expense List</h2>
                <p>No expenses added yet.</p>
            </div>
        );
    }

    return (
        <div className="card">

            <h2>Expense List</h2>

            <div className="expense-header">

                <div className="expense-column">
                    Name
                </div>

                <div className="expense-column">
                    Category
                </div>

                <div className="expense-column">
                    Amount
                </div>

                <div className="expense-column">
                    Date
                </div>

                <div className="expense-column">
                    Actions
                </div>

            </div>

            {expenses.map((expense) => (

                <div
                    className="expense-row"
                    key={expense.id}
                >

                    <div className="expense-column">
                        {expense.title}
                    </div>

                    <div className="expense-column">
                        {expense.category}
                    </div>

                    <div className="expense-column amount-column">
                        ₹{expense.amount}
                    </div>

                    <div className="expense-column">
                       {new Date(expense.date).toLocaleDateString()}
                    </div>

                    <div className="expense-column">

                        <button
                            className="edit-btn"
                            onClick={() =>
                                setEditingExpense(expense)
                            }
                        >
                            Edit
                        </button>

                        <button
                            className="delete-btn"
                            onClick={() =>
                                deleteExpense(expense.id)
                            }
                        >
                            Delete
                        </button>

                    </div>

                </div>

            ))}

        </div>
    );
}

export default ExpenseList;
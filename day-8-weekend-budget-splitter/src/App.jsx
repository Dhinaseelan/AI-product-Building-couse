import { useState } from "react";
import ExpenseItem from "./ExpenseItem";
import "./App.css";

const expenseFields = [
  { id: "shopping", label: "Shopping", placeholder: "Gifts, clothes" },
  { id: "travel", label: "Travel", placeholder: "Fuel, bus, cab" },
  { id: "food", label: "Food", placeholder: "Snacks and meals" },
  { id: "stay", label: "Stay", placeholder: "Hotel or room" },
  { id: "activities", label: "Activities", placeholder: "Tickets, games" },
];
function getNumber(value) {
  return Number(value) || 0;
}
function formatMoney(amount) {
  return amount.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits:3 ,
  });
}
function getCategoryLabel(categoryId) {
  const category = expenseFields.find((field) => field.id === categoryId);
  return category ? category.label : categoryId;
}
function App() {
  const [formData, setFormData] = useState({
    tripName: "Weekend getaway",
    people: "4",
    budget: "12000",
    category: "travel",
    amount: "",
  });

  function updateFormData(field, value) {
    setFormData({
      ...formData,
      [field]: value,
    });
  }

  const [expenses, setExpenses] = useState([]);
  const peopleCount = Math.max(getNumber(formData.people), 1);
  const totalBudget = getNumber(formData.budget);
  const totalSpent = expenses.reduce((sum, expense) => {
    return sum + getNumber(expense.amount);
  }, 0);
  const remaining = totalBudget - totalSpent;
  const perPerson = totalSpent / peopleCount;
  const isOverBudget = remaining < 0;

  function addExpense() {
    if (getNumber(formData.amount) <= 0) {
      return;
    }

    const newExpense = {
      id: Date.now(),
      category: formData.category,
      amount: formData.amount,
    };

    setExpenses([...expenses, newExpense]);
    updateFormData("amount", "");
  }

  function resetForm() {
    setFormData({
      tripName: "",
      people: "1",
      budget: "0",
      category: "travel",
      amount: "",
    });
    setExpenses([]);
  }

  return (
    <main className="app-shell">
      <section className="hero">
        <div>
          <p className="eyebrow">Day 8 React project</p>
          <h1>Weekend Budget Splitter</h1>
          <p className="hero-text">
            Plan a short trip, check the total cost, and split it fairly with
            your group.
          </p>
        </div>

        <div className="quick-total" aria-label="Current per person amount">
          <span>Each person pays</span>
          <strong>{formatMoney(perPerson)}</strong>
        </div>
      </section>

      <section className="budget-layout">
        <form className="planner-card">
          <div className="section-heading">
            <p className="eyebrow">Trip details</p>
            <h2>Enter your plan</h2>
          </div>

          <label>
            Trip name
            <input
              type="text"
              value={formData.tripName}
              onChange={(event) =>
                updateFormData("tripName", event.target.value)
              }
              placeholder="Example: Pondy weekend"
            />
          </label>

          <div className="input-grid">
            <label>
              People
              <input
                type="number"
                min="1"
                value={formData.people}
                onChange={(event) =>
                  updateFormData("people", event.target.value)
                }
              />
            </label>

            <label>
              Total budget
              <input
                type="number"
                min="0"
                value={formData.budget}
                onChange={(event) =>
                  updateFormData("budget", event.target.value)
                }
              />
            </label>
          </div>

          <div className="section-heading compact">
            <p className="eyebrow">Expenses</p>
            <h2>Add expected costs</h2>
          </div>

          <div className="expense-list">
           <label htmlFor="label">
            Category
           
           <select
            value={formData.category}
            onChange={(event) => updateFormData("category", event.target.value)}
           >
            <option value="shopping">shopping</option>
            <option value="stay">stay</option>
            <option value="food">food</option>
            <option value="activities">activities</option>
            <option value="travel">travel</option>
           </select>
           </label>
           <label >Amount
            <input
      type="number"
      min="0"
      id="amount"
      value={formData.amount}
      onChange={
        (event) =>{updateFormData("amount",event.target.value)
          console.log(typeof(event.target.value))
        }
        
      }
      placeholder="Enter cost"
    />
           </label>
          </div>

          <button type="button" className="add-button" onClick={addExpense}>
            Add expense
          </button>

          <button type="button" className="reset-button" onClick={resetForm}>
            Reset plan
          </button>
        </form>

        <aside className="summary-card">
          <div className="summary-top">
            <p className="eyebrow">Live summary</p>
            <h2>{formData.tripName || "Untitled trip"}</h2>
          </div>

          <div className="status-box">
            <span>{isOverBudget ? "Over budget by" : "Money left"}</span>
            <strong className={isOverBudget ? "danger" : "success"}>
              {formatMoney(Math.abs(remaining))}
            </strong>
          </div>

          <dl className="summary-list">
            <div>
              <dt>Total budget</dt>
              <dd>{formatMoney(totalBudget)}</dd>
            </div>
            <div>
              <dt>Total spent</dt>
              <dd>{formatMoney(totalSpent)}</dd>
            </div>
            <div>
              <dt>People</dt>
              <dd>{peopleCount}</dd>
            </div>
            <div>
              <dt>Share per person</dt>
              <dd>{formatMoney(perPerson)}</dd>
            </div>
          </dl>

          <div className="expense-history">
            <h3>Spendings</h3>

            {expenses.length === 0 ? (
              <p className="helper-text">No spendings added yet.</p>
            ) : (
              <ul>
                {expenses.map((expense) => (
                  <ExpenseItem
                    key={expense.id}
                    category={getCategoryLabel(expense.category)}
                    amount={formatMoney(getNumber(expense.amount))}
                    sharePerPerson={formatMoney(
                      getNumber(expense.amount) / peopleCount
                    )}
                    peopleCount={peopleCount}
                  />
                ))}
              </ul>
            )}
          </div>
        </aside>
      </section>
    </main>
  );
}

export default App;

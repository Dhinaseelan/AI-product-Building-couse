function ExpenseItem({ category, amount, sharePerPerson, peopleCount }) {
  return (
    <li className="expense-item">
      <div>
        <span>{category}</span>
        <small>{sharePerPerson} each for {peopleCount} people</small>
      </div>
      <strong>{amount}</strong>
    </li>
  );
}

export default ExpenseItem;

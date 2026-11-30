// Functional component - receives question data through props
const QuestionCard = ({ data, selected, onSelect }) => {
  return (
    <div className="card">
      <h3>{data.question}</h3>
      {data.options.map((option) => (
        <button
          key={option}
          className={option === selected ? 'option active' : 'option'}
          onClick={() => onSelect(option)}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

export default QuestionCard

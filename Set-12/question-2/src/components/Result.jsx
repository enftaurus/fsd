// Stateless component - only displays the result
const Result = ({ score, total, onRestart }) => {
  const percent = Math.round((score / total) * 100)
  return (
    <div className="card">
      <h2>Quiz Finished</h2>
      <p>{`You scored ${score} out of ${total} (${percent}%)`}</p>
      <button className="next" onClick={onRestart}>Restart</button>
    </div>
  )
}

export default Result

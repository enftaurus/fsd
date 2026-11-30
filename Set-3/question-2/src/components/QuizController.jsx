import { Component } from 'react'
import questions from '../questions'
import QuestionCard from './QuestionCard'
import Result from './Result'

// Class component - holds the quiz state
class QuizController extends Component {
  state = {
    current: 0,
    score: 0,
    selected: '',
    finished: false,
  }

  selectOption = (option) => {
    this.setState({ selected: option })
  }

  nextQuestion = () => {
    const { current, score, selected } = this.state
    if (!selected) {
      alert('Please select an option')
      return
    }
    const newScore = selected === questions[current].answer ? score + 1 : score

    if (current + 1 < questions.length) {
      this.setState({ current: current + 1, score: newScore, selected: '' })
    } else {
      this.setState({ score: newScore, finished: true })
    }
  }

  restart = () => {
    this.setState({ current: 0, score: 0, selected: '', finished: false })
  }

  render() {
    const { current, score, selected, finished } = this.state

    if (finished) {
      return <Result score={score} total={questions.length} onRestart={this.restart} />
    }

    return (
      <div>
        <p className="info">{`Question ${current + 1} of ${questions.length} | Score: ${score}`}</p>
        <QuestionCard
          data={questions[current]}
          selected={selected}
          onSelect={this.selectOption}
        />
        <button className="next" onClick={this.nextQuestion}>
          {current + 1 === questions.length ? 'Finish' : 'Next'}
        </button>
      </div>
    )
  }
}

export default QuizController

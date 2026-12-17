import { useState } from 'react'

const StatisticLine = ({text, value}) => {
    return (
        <tr>
            <td>{text}</td>
            <td>{value}</td>
        </tr>
    )
}

const Statistics = ({good, neutral, bad}) => {
    const total = good + neutral + bad
    const average = (good - bad) / total
    const goodPercentage = good / total * 100

    if (total == 0)
        return <div>No feedback given</div>

    return (
        <table>
            <tbody>
                <StatisticLine text="good" value={good} />
                <StatisticLine text="neutral" value={neutral} />
                <StatisticLine text="bad" value={bad} />
                <StatisticLine text="all" value={total} />
                <StatisticLine text="average" value={average} />
                <StatisticLine text="positive" value={goodPercentage + " %"} />
            </tbody>
        </table>
    )
}

const Button = ({onClick, text}) => <button onClick={onClick}>{text}</button>

const App = () => {
    const [good, setGood] = useState(0)
    const [neutral, setNeutral] = useState(0)
    const [bad, setBad] = useState(0)

    const incrementGood = () => setGood(good + 1)
    const incrementNeutral = () => setNeutral(neutral + 1)
    const incrementBad = () => setBad(bad + 1)

    return (
        <div>
            <h1>give feedback</h1>
            <Button onClick={incrementGood} text="good" />
            <Button onClick={incrementNeutral} text="neutral" />
            <Button onClick={incrementBad} text="bad" />
            <h1>statistics</h1>
            <Statistics good={good} neutral={neutral} bad={bad} />
        </div>
    )
}

export default App
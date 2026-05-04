import { useState } from 'react'

const OPERATORS = { '+': (a, b) => a + b, '-': (a, b) => a - b, '*': (a, b) => a * b, '/': (a, b) => b === 0 ? NaN : a / b }

export default function Calculator() {
  const [display, setDisplay] = useState('0')
  const [previous, setPrevious] = useState(null)
  const [operator, setOperator] = useState(null)
  const [justEvaluated, setJustEvaluated] = useState(false)

  const inputDigit = (d) => {
    if (justEvaluated) {
      setDisplay(d)
      setJustEvaluated(false)
      return
    }
    setDisplay(display === '0' ? d : display + d)
  }

  const inputDot = () => {
    if (justEvaluated) {
      setDisplay('0.')
      setJustEvaluated(false)
      return
    }
    if (!display.includes('.')) setDisplay(display + '.')
  }

  const clear = () => {
    setDisplay('0')
    setPrevious(null)
    setOperator(null)
    setJustEvaluated(false)
  }

  const chooseOperator = (op) => {
    const current = parseFloat(display)
    if (previous != null && operator && !justEvaluated) {
      const result = OPERATORS[operator](previous, current)
      setDisplay(formatResult(result))
      setPrevious(result)
    } else {
      setPrevious(current)
    }
    setOperator(op)
    setJustEvaluated(true)
  }

  const equals = () => {
    if (previous == null || !operator) return
    const current = parseFloat(display)
    const result = OPERATORS[operator](previous, current)
    setDisplay(formatResult(result))
    setPrevious(null)
    setOperator(null)
    setJustEvaluated(true)
  }

  return (
    <div className="calculator">
      <div className="display" data-testid="display">{display}</div>
      <div className="keys">
        <button className="key key-fn" onClick={clear}>C</button>
        <button className="key key-op" onClick={() => chooseOperator('/')}>÷</button>
        <button className="key key-op" onClick={() => chooseOperator('*')}>×</button>
        <button className="key key-op" onClick={() => chooseOperator('-')}>−</button>

        <button className="key" onClick={() => inputDigit('7')}>7</button>
        <button className="key" onClick={() => inputDigit('8')}>8</button>
        <button className="key" onClick={() => inputDigit('9')}>9</button>
        <button className="key key-op key-op-tall" onClick={() => chooseOperator('+')}>+</button>

        <button className="key" onClick={() => inputDigit('4')}>4</button>
        <button className="key" onClick={() => inputDigit('5')}>5</button>
        <button className="key" onClick={() => inputDigit('6')}>6</button>

        <button className="key" onClick={() => inputDigit('1')}>1</button>
        <button className="key" onClick={() => inputDigit('2')}>2</button>
        <button className="key" onClick={() => inputDigit('3')}>3</button>
        <button className="key key-eq key-eq-tall" onClick={equals}>=</button>

        <button className="key key-zero" onClick={() => inputDigit('0')}>0</button>
        <button className="key" onClick={inputDot}>.</button>
      </div>
    </div>
  )
}

function formatResult(n) {
  if (!isFinite(n)) return 'Error'
  return String(parseFloat(n.toFixed(10)))
}

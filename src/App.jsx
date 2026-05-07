import Calculator from './components/Calculator.jsx'

const ENVIRONMENT = import.meta.env.VITE_ENVIRONMENT ?? 'unknown'

export default function App() {
  return (
    <div className="page">
      <div className="env-badge" data-testid="env-badge">ENV: {ENVIRONMENT.toUpperCase()}</div>
      <div className="env-badge" data-testid="env-badge">Branch : main</div>
      <Calculator />
    </div>
  )
}

import s from './Quantity.module.css'
export default function Quantity({ value, onChange }) {
  return (
    <div className={s.counter}>
      <button
        aria-label="Decrease quantity"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
      >
        -
      </button>
      {value}
      <button
        aria-label="Increase quantity"
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  )
}

import s from './AddButton.module.css'
import { useDispatch } from 'react-redux'
import { useState, useEffect } from 'react'
import { addItem } from '../../store/cart'
export default function AddButton({ id, quantity = 1 }) {
  const dispatch = useDispatch()
  const [added, setAdded] = useState(false)
  useEffect(() => {
    if (!added) return
    const timer = setTimeout(() => setAdded(false), 1200)
    return () => clearTimeout(timer)
  }, [added])
  function add() {
    dispatch(addItem({ id, quantity }))
    setAdded(true)
  }
  return (
    <button className={'button ' + s.add} disabled={added} onClick={add}>
      {added ? 'Added' : 'Add to cart'}
    </button>
  )
}

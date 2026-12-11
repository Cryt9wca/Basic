import s from './CustomerForm.module.css'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { request } from '../../api'
export default function CustomerForm({ order, onSuccess, placed }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm()
  const [sent, setSent] = useState(false)
  const [failed, setFailed] = useState(false)
  async function submit(data) {
    setFailed(false)
    try {
      const fields = order
        ? { ...data, items: JSON.stringify(order.items), total: order.total }
        : data
      const result = await request(order ? '/order/send' : '/sale/send', fields)
      if (result.status !== 'OK') throw new Error()
      reset()
      if (order) onSuccess()
      else setSent(true)
    } catch {
      setFailed(true)
    }
  }
  return (
    <form
      noValidate
      className={s.form + ' ' + (!order ? s.sale : '')}
      onSubmit={handleSubmit(submit)}
    >
      <input
        aria-label="Name"
        placeholder="Name"
        autoComplete="name"
        {...register('name', {
          required: true,
          validate: (value) => value.trim().length >= 2,
        })}
      />
      {errors.name && <small>Enter your name (at least 2 characters).</small>}
      <input
        aria-label="Phone number"
        placeholder="Phone number"
        type="tel"
        autoComplete="tel"
        {...register('phone', {
          required: true,
          validate: (value) =>
            /^\+?[\d ()-]+$/.test(value) &&
            /^\d{7,15}$/.test(value.replace(/\D/g, '')),
        })}
      />
      {errors.phone && <small>Enter a phone number with 7 to 15 digits.</small>}
      <input
        aria-label="Email"
        placeholder="Email"
        type="email"
        autoComplete="email"
        {...register('email', {
          required: true,
          pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        })}
      />
      {errors.email && <small>Enter a valid email address.</small>}
      <button className="button" disabled={isSubmitting || sent || placed}>
        {placed
          ? 'The Order is Placed'
          : isSubmitting
            ? 'Sending...'
            : sent
              ? 'Request submitted'
              : order
                ? 'Order'
                : 'Get a discount'}
      </button>
      {failed && (
        <small role="alert">
          Could not send your request. Please try again.
        </small>
      )}
    </form>
  )
}

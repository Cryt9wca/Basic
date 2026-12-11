export const server = import.meta.env.VITE_API_URL || 'http://localhost:3333'

export async function request(path, fields) {
  const options = fields
    ? { method: 'POST', body: new URLSearchParams(fields) }
    : {}
  const response = await fetch(server + path, options)
  if (!response.ok) throw new Error('Server error')
  return response.json()
}

export const price = (item) => item.discont_price ?? item.price
export const money = (value) => '$' + Number(value.toFixed(2))

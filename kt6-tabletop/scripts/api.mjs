import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'

const localPython =
  process.platform === 'win32' ? '.venv/Scripts/python.exe' : '.venv/bin/python'
const python = existsSync(localPython)
  ? localPython
  : process.platform === 'win32'
    ? 'python'
    : 'python3'
const server = spawn(
  python,
  ['-m', 'uvicorn', 'backend.main:app', '--port', '8765'],
  { stdio: 'inherit' },
)
server.on('error', (error) => {
  console.error(error.message)
  process.exitCode = 1
})
server.on('exit', (code) => {
  process.exitCode = code ?? 1
})
for (const signal of ['SIGINT', 'SIGTERM'])
  process.on(signal, () => server.kill(signal))

import { spawn } from 'child_process'
import { createConnection } from 'net'
import { exec } from 'child_process'

// Líneas que se suprimen (requests HTTP, warnings de Node, compilación)
const SUPPRESS = [
  /^\s*(GET|POST|PUT|DELETE|PATCH|HEAD)\s+\//,
  /\[MODULE_TYPELESS_PACKAGE_JSON\]/,
  /Reparsing as ES module/,
  /To eliminate this warning/,
  /node --trace-warnings/,
  /^\s*○ Compiling/,
  /^\s*\(node:\d+\)/,
]

function shouldSuppress(line: string): boolean {
  return SUPPRESS.some((re) => re.test(line))
}

function printFiltered(data: Buffer) {
  const lines = data.toString().split('\n')
  for (const line of lines) {
    if (line.trim() && !shouldSuppress(line)) {
      process.stdout.write(line + '\n')
    }
  }
}

// Lanza Next.js capturando su salida para filtrarla
const server = spawn('next', ['dev', '--turbopack'], {
  shell: true,
  env: { ...process.env, NODE_NO_WARNINGS: '1' },
})

server.stdout?.on('data', printFiltered)
server.stderr?.on('data', printFiltered)
server.on('error', (err) => console.error('❌ Error al iniciar Next.js:', err))

// Espera al puerto 3000 y abre el navegador
function waitForPort(port: number, cb: () => void) {
  const attempt = () => {
    const socket = createConnection(port, 'localhost')
    socket.on('connect', () => { socket.destroy(); cb() })
    socket.on('error', () => setTimeout(attempt, 500))
  }
  setTimeout(attempt, 3000)
}

waitForPort(3000, () => exec('start http://localhost:3000'))

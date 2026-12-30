import Fastify from 'fastify'
import ollama, { type Message } from 'ollama'
import { WebSocketServer } from 'ws'

type ServerMessage =
  | { type: 'token'; content: string }
  | { type: 'done' }
  | { type: 'error'; message: string }

const fastify = Fastify({
  logger: true
})


const wss = new WebSocketServer({ server: fastify.server, path: "/ws" })



wss.on('connection', (socket) => {
  const send = (msg: ServerMessage) => socket.send(JSON.stringify(msg))
  const messages: Message[] = []

  socket.on('error', (err) => fastify.log.error(err))
  socket.on('message', async (data) => {
    const prompt = data.toString()

    try {
      const message: Message = {
        role: "user",
        content: prompt,
      }

      messages.push(message)

      const stream = await ollama.chat({ model: "gemma4:12b", stream: true, messages })

      let currentMessageContent = ''

      for await (const part of stream) {
        if (socket.readyState !== socket.OPEN) {
          stream.abort()
          fastify.log.info('client left, stopped generating')
          return
        }

        const content = part.message.content;
        if (content) {
          currentMessageContent += content
          send({ type: 'token', content })
        }
      }

      messages.push({ role: "assistant", content: currentMessageContent })
      send({ type: "done" })
    } catch (err) {
      fastify.log.error(err)
      send({ type: 'error', message: 'Something went wrong talking to the model' })
    }
  })
})


fastify.get('/', async (request, reply) => {
  return { hello: 'world' }
})

/**
 * Run the server!
 */
const start = async () => {
  try {
    await fastify.listen({ port: 3001 })
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}

start()

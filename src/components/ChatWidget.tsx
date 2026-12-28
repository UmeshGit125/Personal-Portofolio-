import { useEffect, useRef, useState, type FormEvent } from 'react'
import { chat, links, person } from '../data/site'
import { Icon } from './ui'

type Message = { role: 'user' | 'assistant'; content: string }

// Minimal formatting for model replies: **bold** and "- " bullet lines
function bold(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') && part.length > 4 ? (
      <strong key={i}>{part.slice(2, -2)}</strong>
    ) : (
      part
    ),
  )
}

function Formatted({ text }: { text: string }) {
  return text.split('\n').map((line, i) => {
    const bullet = line.match(/^\s*[-*•]\s+(.*)/)
    if (bullet) return <span key={i} className="chat-bullet">{bold(bullet[1])}</span>
    if (!line.trim()) return <span key={i} className="chat-gap" />
    return <span key={i} className="chat-line">{bold(line)}</span>
  })
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([{ role: 'assistant', content: chat.greeting }])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const launcher = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const field = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    // On a phone, focusing the text field would open the keyboard over the suggestions
    const touch = window.matchMedia('(hover: none)').matches
    ;(touch ? list : field).current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight })
  }, [messages])

  // Put keyboard focus back where the visitor left it
  function close() {
    setOpen(false)
    setTimeout(() => launcher.current?.focus({ preventScroll: true }))
  }

  async function ask(question: string) {
    const text = question.trim()
    if (!text || busy) return
    setInput('')
    setBusy(true)

    // History sent to the API excludes the canned greeting
    const history = [...messages.slice(1), { role: 'user' as const, content: text }]
    setMessages([...messages, { role: 'user', content: text }, { role: 'assistant', content: '' }])

    const setReply = (content: string) =>
      setMessages((prev) => [...prev.slice(0, -1), { role: 'assistant', content }])

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
      })
      if (!res.ok || !res.body) {
        const { error } = await res.json().catch(() => ({ error: '' }))
        throw new Error(error || 'Something went wrong.')
      }
      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let reply = ''
      for (;;) {
        const { done, value } = await reader.read()
        if (done) break
        reply += decoder.decode(value, { stream: true })
        setReply(reply)
      }
      if (!reply) setReply("Sorry, I couldn't come up with an answer. Try rephrasing?")
    } catch (err) {
      // Browsers report a failed or dropped connection as a TypeError with a cryptic message
      const reason =
        err instanceof TypeError ? "I couldn't connect just now. Please try again in a moment." : (err as Error).message
      setReply(`${reason} You can also reach ${person.firstName} at ${links.email}.`)
    } finally {
      setBusy(false)
    }
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    ask(input)
  }

  return (
    <>
      <button ref={launcher} className="chat-launcher" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-expanded={open} hidden={open}>
        <Icon name="spark" size={18} />
        {chat.button}
      </button>

      <div className="chat" role="dialog" aria-labelledby="chat-title" hidden={!open}>
        <div className="chat-head">
          <div>
            <h2 id="chat-title">{chat.button}</h2>
            <p>{chat.subtitle}</p>
          </div>
          <button className="circle" onClick={close} aria-label="Close chat">
            <Icon name="close" />
          </button>
        </div>

        <div className="chat-messages" ref={list} aria-live="polite" aria-busy={busy} tabIndex={0} role="log" aria-label="Conversation">
          {messages.map((m, i) => {
            const waiting = busy && i === messages.length - 1
            return (
              <div key={i} className={`chat-message chat-message--${m.role}`}>
                <span className="sr-only">{m.role === 'user' ? 'You: ' : 'Assistant: '}</span>
                {m.role === 'assistant' ? <Formatted text={m.content} /> : m.content}
                {waiting && !m.content && (
                  <span className="chat-dots" role="img" aria-label="Thinking"><i /><i /><i /></span>
                )}
              </div>
            )
          })}
          {messages.length === 1 && (
            <div className="chat-suggestions">
              {chat.suggestions.map((s) => (
                <button key={s} onClick={() => { list.current?.focus(); ask(s) }}>{s}</button>
              ))}
            </div>
          )}
        </div>

        <form className="chat-form" onSubmit={onSubmit}>
          <input
            ref={field}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label={`Ask about ${person.firstName}`}
            placeholder={`Ask about ${person.firstName}…`}
            maxLength={500}
            autoComplete="off"
          />
          <button type="submit" className="circle" disabled={busy || !input.trim()} aria-label="Send">
            <Icon name="right" />
          </button>
        </form>
        <p className="chat-note">{chat.disclaimer}</p>
      </div>
    </>
  )
}

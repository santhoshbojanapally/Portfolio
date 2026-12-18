import { useEffect, useRef, useState } from 'react'
import {
  LuArrowDown,
  LuArrowLeft,
  LuArrowRight,
  LuArrowUp,
  LuPause,
  LuPlay,
  LuRotateCcw,
} from 'react-icons/lu'
import { Modal } from './Shared'
import '../stylesheets/snake.css'

const size = 16
const directions = {
  ArrowUp: [0, -1, LuArrowUp],
  ArrowLeft: [-1, 0, LuArrowLeft],
  ArrowDown: [0, 1, LuArrowDown],
  ArrowRight: [1, 0, LuArrowRight],
}
const initialGame = {
  body: [
    [6, 8],
    [5, 8],
    [4, 8],
  ],
  food: [11, 8],
  heading: 'ArrowRight',
  state: 'ready',
}

function advance(game, heading) {
  const [dx, dy] = directions[heading]
  const [x, y] = game.body[0]
  const head = [x + dx, y + dy]
  const ate = head[0] === game.food[0] && head[1] === game.food[1]
  const tail = ate ? game.body : game.body.slice(0, -1)
  const collision = tail.some(([a, b]) => a === head[0] && b === head[1])
  if (head.some((coord) => coord < 0 || coord >= size) || collision) {
    return { ...game, state: 'over' }
  }
  const body = [head, ...tail]
  if (!ate) return { ...game, heading, body }
  if (body.length === size * size) return { ...game, body, state: 'won' }

  // Pick from free squares so food placement stays bounded even on a nearly full board.
  const occupied = new Set(body.map(([a, b]) => b * size + a))
  const free = Array.from({ length: size * size }, (_, i) => i).filter((i) => !occupied.has(i))
  const next = free[Math.floor(Math.random() * free.length)]
  return { ...game, heading, body, food: [next % size, Math.floor(next / size)] }
}

const labels = {
  ready: 'Start',
  paused: 'Resume',
  playing: 'Pause',
  won: 'Play again',
  over: 'Play again',
}
const messages = { ready: 'Ready?', paused: 'Paused', won: 'You win!', over: 'Game over' }

export default function Snake({ onClose }) {
  const [game, setGame] = useState(initialGame)
  const turns = useRef([])
  const playing = game.state === 'playing'
  const ended = game.state === 'over' || game.state === 'won'
  const score = game.body.length - initialGame.body.length

  function toggle() {
    turns.current = []
    setGame({ ...(ended ? initialGame : game), state: playing ? 'paused' : 'playing' })
  }

  function steer(key) {
    if (ended) return
    const previous = turns.current.at(-1) || game.heading
    const [dx, dy] = directions[previous]
    const [nx, ny] = directions[key]
    if (dx === -nx && dy === -ny) return
    if (key !== previous && turns.current.length < 2) turns.current.push(key)
    if (!playing) setGame({ ...game, state: 'playing' })
  }

  useEffect(() => {
    if (!playing) return
    const clock = setTimeout(
      () => {
        setGame(advance(game, turns.current.shift() || game.heading))
      },
      Math.max(90, 210 - score * 6),
    )
    const pause = () => setGame((current) => ({ ...current, state: 'paused' }))
    window.addEventListener('blur', pause)
    return () => {
      clearTimeout(clock)
      window.removeEventListener('blur', pause)
    }
  }, [game, playing, score])

  function handleKey(event) {
    if (Object.hasOwn(directions, event.key)) {
      event.preventDefault()
      steer(event.key)
    } else if (event.code === 'Space') {
      event.preventDefault()
      if (!event.repeat) toggle()
    }
  }

  return (
    <div onKeyDown={handleKey}>
      <Modal title="Snake" onClose={onClose} className="snake">
        <div className="arcade">
          <div className="score mono">
            <span>Score {String(score).padStart(2, '0')}</span>
            <button className="text-link" onClick={toggle}>
              {ended ? <LuRotateCcw /> : playing ? <LuPause /> : <LuPlay />} {labels[game.state]}
            </button>
          </div>
          <div className="board">
            <svg viewBox={'0 0 ' + size + ' ' + size} aria-label="Snake game board" role="img">
              {game.body.map(([x, y], index) => (
                <rect
                  key={x + '-' + y}
                  x={x}
                  y={y}
                  width=".94"
                  height=".94"
                  rx=".12"
                  fill={index === 0 ? '#fff1cd' : '#ff6b2c'}
                />
              ))}
              {game.state !== 'won' && (
                <circle cx={game.food[0] + 0.5} cy={game.food[1] + 0.5} r=".44" fill="#80e4a5" />
              )}
            </svg>
            <div className="game-status" role="status">
              {messages[game.state]}
            </div>
          </div>
          <p>Collect the green dots. Avoid the edges and your tail.</p>
          <p className="key-help">Arrow keys to steer · Space to start or pause</p>
          <div className="direction-buttons">
            {Object.entries(directions).map(([name, direction]) => {
              const Icon = direction[2]
              return (
                <button
                  key={name}
                  className="icon-button"
                  aria-label={'Turn ' + name.slice(5).toLowerCase()}
                  onClick={() => steer(name)}
                  disabled={ended}
                >
                  <Icon />
                </button>
              )
            })}
          </div>
        </div>
      </Modal>
    </div>
  )
}

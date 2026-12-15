import { useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

/** Small looping diagrams — one per project, showing how the thing works. */

const W = 232
const H = 62

function useStage() {
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '-10% 0px -10% 0px' })
  const still = useReducedMotion()
  const [hovered, setHovered] = useState(false)
  const [pinned, setPinned] = useState(false)
  // diagrams rest on their final, fully labelled frame; they play only while
  // pointed at, or after the play button is pressed
  const play = inView && !still && (hovered || pinned)
  return { ref, play, ui: { play, still, pinned, setPinned, setHovered } }
}

function PlayButton({ ui }) {
  if (ui.still) return null
  const on = ui.play
  return (
    <button
      onClick={() => ui.setPinned((p) => !p)}
      aria-pressed={ui.pinned}
      className="inline-flex shrink-0 items-center gap-1.5 font-sans text-[12.5px] text-muted transition-colors hover:text-ink"
    >
      <svg width="9" height="10" viewBox="0 0 9 10" aria-hidden="true">
        {on ? (
          <g fill="currentColor">
            <rect x="0.5" y="0.5" width="3" height="9" rx="0.8" />
            <rect x="5.5" y="0.5" width="3" height="9" rx="0.8" />
          </g>
        ) : (
          <path d="M1 0.8v8.4a.6.6 0 0 0 .9.5l6.6-4.2a.6.6 0 0 0 0-1L1.9.3A.6.6 0 0 0 1 .8z" fill="currentColor" />
        )}
      </svg>
      {ui.pinned ? 'Pause' : 'Play'}
    </button>
  )
}

const hoverProps = (ui) => ({
  onPointerEnter: (e) => e.pointerType === 'mouse' && ui.setHovered(true),
  onPointerLeave: (e) => e.pointerType === 'mouse' && ui.setHovered(false),
})

function Mini({ children, label, stageRef, ui }) {
  return (
    <figure ref={stageRef} {...hoverProps(ui)} className="rounded-lg bg-panel px-3 pb-2.5 pt-3">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={label}>
        {children}
      </svg>
      <figcaption className="mt-1.5 flex justify-end">
        <PlayButton ui={ui} />
      </figcaption>
    </figure>
  )
}

const cycle = (play, duration) =>
  play ? { duration, repeat: Infinity, repeatDelay: 0.3, ease: 'easeInOut' } : { duration: 0 }

/* RLSandbox — context wiped every 192 tokens; only the self-written note survives */

const TRACK_X = 30
const TRACK_W = 158
const NOTE_W = 18

function RLSandboxVisual() {
  const { ref, play, ui } = useStage()
  const dur = 6.5
  const t = [0, 0.3, 0.34, 0.42, 0.75, 0.9, 1]

  return (
    <Mini stageRef={ref} ui={ui} label="A context window fills with reasoning, the model writes a short note, the context is wiped, and the next chunk resumes from the note alone.">
      <text x={4} y={17} className="fill-[var(--faint)] font-mono" fontSize="7.5">
        ctx
      </text>
      <rect x={TRACK_X} y={10} width={TRACK_W} height={9} rx={2} fill="var(--line)" />

      {/* reasoning chunk: fills, gets wiped, refills after the carried note */}
      <motion.rect
        y={10}
        height={9}
        rx={2}
        fill="var(--lilac)"
        initial={{ x: TRACK_X, width: 0 }}
        animate={
          play
            ? {
                x: [TRACK_X, TRACK_X, TRACK_X, TRACK_X + NOTE_W + 2, TRACK_X + NOTE_W + 2, TRACK_X + NOTE_W + 2, TRACK_X + NOTE_W + 2],
                width: [0, TRACK_W - NOTE_W - 2, TRACK_W - NOTE_W - 2, 0, TRACK_W - NOTE_W - 2, TRACK_W - NOTE_W - 2, TRACK_W - NOTE_W - 2],
                opacity: [1, 1, 0, 0, 1, 1, 0],
              }
            : { x: TRACK_X + NOTE_W + 2, width: TRACK_W - NOTE_W - 2, opacity: 1 }
        }
        transition={play ? { duration: dur, times: t, repeat: Infinity, repeatDelay: 0.3, ease: 'easeInOut' } : { duration: 0 }}
      />

      {/* the m-token note: written at the end, carried across the wipe */}
      <motion.rect
        y={10}
        width={NOTE_W}
        height={9}
        rx={2}
        fill="var(--peach)"
        initial={{ x: TRACK_X, opacity: 0 }}
        animate={
          play
            ? {
                x: [TRACK_X + TRACK_W - NOTE_W, TRACK_X + TRACK_W - NOTE_W, TRACK_X + TRACK_W - NOTE_W, TRACK_X + TRACK_W - NOTE_W, TRACK_X, TRACK_X, TRACK_X, TRACK_X],
                opacity: [0, 0, 1, 1, 1, 1, 1, 0],
              }
            : { x: TRACK_X, opacity: 1 }
        }
        transition={
          play
            ? { duration: dur, times: [0, 0.24, 0.28, 0.34, 0.42, 0.75, 0.9, 1], repeat: Infinity, repeatDelay: 0.3, ease: 'easeInOut' }
            : { duration: 0 }
        }
      />
      <motion.text
        x={TRACK_X + TRACK_W / 2}
        y={31}
        textAnchor="middle"
        className="fill-[var(--rose)] font-mono"
        fontSize="7.5"
        initial={{ opacity: 0 }}
        animate={play ? { opacity: [0, 0, 1, 0, 0] } : { opacity: 0 }}
        transition={play ? { duration: dur, times: [0, 0.3, 0.34, 0.42, 1], repeat: Infinity, repeatDelay: 0.3 } : { duration: 0 }}
      >
        wipe ↺ keep note
      </motion.text>
      <text x={W - 4} y={17} textAnchor="end" className="fill-[var(--faint)] font-mono" fontSize="7.5">
        192 tok
      </text>

      <text x={4} y={50} className="fill-[var(--faint)] font-mono" fontSize="7.5">
        16-step acc.
      </text>
      <rect x={62} y={45} width={128} height={5} rx={2.5} fill="var(--line)" />
      <motion.rect
        x={62}
        y={45}
        height={5}
        rx={2.5}
        fill="var(--mint)"
        initial={{ width: 0 }}
        animate={play ? { width: [0, 0, 122.9, 122.9, 0] } : { width: 122.9 }}
        transition={play ? { duration: dur, times: [0, 0.45, 0.75, 0.9, 1], repeat: Infinity, repeatDelay: 0.3, ease: 'easeInOut' } : { duration: 0 }}
      />
      <text x={W - 4} y={50} textAnchor="end" className="fill-[var(--mint)] font-mono" fontSize="8">
        0 → 96%
      </text>
    </Mini>
  )
}

/* Loopy — notes vs. compiled tools, share of 122 student failures fixed */

const LOOPY_ROWS = [
  { label: 'note', vals: [21, 31], color: 'var(--faint)' },
  { label: 'tool', vals: [61, 59], color: 'var(--sky)' },
]
const LX = 34
const LW = 150

function LoopyVisual() {
  const { ref, play, ui } = useStage()
  const dur = 5

  return (
    <Mini stageRef={ref} ui={ui} label="Compiled tools fixed 61% and 59% of student failures, against 21% and 31% for written notes, for the DeepSeek and Qwen teachers.">
      {LOOPY_ROWS.map((row, r) => (
        <g key={row.label}>
          <text x={4} y={16 + r * 22} className="fill-[var(--muted)] font-mono" fontSize="8">
            {row.label}
          </text>
          {row.vals.map((v, j) => {
            const y = 8 + r * 22 + j * 7
            return (
              <g key={j}>
                <rect x={LX} y={y} width={LW} height={4.5} rx={2.25} fill="var(--line)" />
                <motion.rect
                  x={LX}
                  y={y}
                  height={4.5}
                  rx={2.25}
                  fill={row.color}
                  initial={{ width: 0 }}
                  animate={play ? { width: [0, (v / 100) * LW, (v / 100) * LW, 0] } : { width: (v / 100) * LW }}
                  transition={{ ...cycle(play, dur), times: [0, 0.35, 0.88, 1], delay: play ? r * 0.35 + j * 0.1 : 0 }}
                />
              </g>
            )
          })}
          <text x={W - 4} y={16 + r * 22} textAnchor="end" className="font-mono" fill={row.color === 'var(--faint)' ? 'var(--muted)' : row.color} fontSize="8.5">
            {row.vals[0]} / {row.vals[1]}%
          </text>
        </g>
      ))}
      <text x={4} y={58} className="fill-[var(--faint)] font-mono" fontSize="7">
        of 122 failures fixed, DeepSeek / Qwen teacher
      </text>
    </Mini>
  )
}

/* Aegis — concurrent adversarial probes across providers */

const LANES = [8, 17.5, 27, 36.5, 46, 55.5] // 6 providers
const PROBES = 6

function AegisVisual() {
  const { ref, play, ui } = useStage()
  const dur = 4.5

  return (
    <Mini stageRef={ref} ui={ui} label="Parallel adversarial probes streaming across six provider lanes into a scoring gate.">
      {LANES.map((y) => (
        <line key={y} x1={10} y1={y} x2={168} y2={y} stroke="var(--line)" strokeWidth="1" />
      ))}

      {LANES.map((y, li) =>
        Array.from({ length: PROBES }).map((_, i) => (
          <motion.rect
            key={`${li}-${i}`}
            y={y - 1.5}
            width={11}
            height={3}
            rx={1.5}
            fill="var(--sky)"
            initial={{ opacity: 0 }}
            animate={play ? { x: [10, 156], opacity: [0, 0.9, 0.9, 0] } : { x: 120, opacity: 0.5 }}
            transition={{
              ...cycle(play, dur),
              delay: play ? (i * dur) / PROBES + li * 0.12 : 0,
              ease: 'linear',
              times: [0, 0.1, 0.85, 1],
            }}
          />
        )),
      )}

      <line x1={172} y1={8} x2={172} y2={56} stroke="var(--line-strong)" strokeWidth="1" />
      <text x={178} y={26} className="fill-[var(--muted)] font-mono" fontSize="8">
        judge
      </text>
      <text x={178} y={54} className="fill-[var(--faint)] font-mono" fontSize="7.5">
        A–F card
      </text>
      <motion.text
        x={178}
        y={40}
        className="fill-[var(--peach)] font-mono"
        fontSize="11"
        initial={{ opacity: 0.3 }}
        animate={play ? { opacity: [0.3, 1, 0.3] } : { opacity: 1 }}
        transition={cycle(play, dur)}
      >
        70+
      </motion.text>
    </Mini>
  )
}

const REGISTRY = {
  RLSandbox: RLSandboxVisual,
  Loopy: LoopyVisual,
  Aegis: AegisVisual,
}

export default function ProjectVisual({ name }) {
  const Vis = REGISTRY[name]
  return Vis ? <Vis /> : null
}

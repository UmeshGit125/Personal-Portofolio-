import type { FlowKind } from '../data/site'
import { Icon } from './ui'

const legend: { kind: FlowKind; label: string }[] = [
  { kind: 'io', label: 'Input / output' },
  { kind: 'ai', label: 'AI model' },
  { kind: 'logic', label: 'Logic' },
  { kind: 'data', label: 'Data store' },
]

/** "How it works" pipeline: steps in order, styled by what kind of step they are */
export default function Flow({ steps }: { steps: { label: string; kind: FlowKind }[] }) {
  return (
    <div className="flow">
      <ol>
        {steps.map((step) => (
          <li key={step.label}>
            <span className={`flow-node flow-node--${step.kind}`}>{step.label}</span>
            <Icon name="right" size={18} />
          </li>
        ))}
      </ol>
      <ul className="flow-legend" aria-label="Colour key">
        {legend
          .filter((l) => steps.some((step) => step.kind === l.kind))
          .map((l) => (
            <li key={l.kind}>
              <i className={`flow-node--${l.kind}`} />
              {l.label}
            </li>
          ))}
      </ul>
    </div>
  )
}

import { Button, InputNumber, Space, Tooltip } from 'antd'
import { Minus, Plus } from 'lucide-react'

interface NumberStepperProps {
  /** Shown on hover and read by screen readers */
  label: string
  value: number
  min: number
  max: number
  onChange: (value: number) => void
}

export function NumberStepper({ label, value, min, max, onChange }: NumberStepperProps) {
  return (
    <Space.Compact>
      <Button
        aria-label={`Decrease ${label}`}
        icon={<Minus className="size-4" />}
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
      />
      <Tooltip title={`${label}: ${min} to ${max}`}>
        <InputNumber
          aria-label={label}
          min={min}
          max={max}
          precision={0}
          controls={false}
          inputMode="numeric"
          value={value}
          // antd only reports in-range numbers and restores `value` on blur otherwise
          onChange={(next) => next !== null && onChange(next)}
          className="w-14"
          classNames={{ input: 'text-center tabular-nums' }}
        />
      </Tooltip>
      <Button
        aria-label={`Increase ${label}`}
        icon={<Plus className="size-4" />}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      />
    </Space.Compact>
  )
}

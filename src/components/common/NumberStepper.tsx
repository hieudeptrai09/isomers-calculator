import { Button, Form, InputNumber, Space } from 'antd'
import { CircleHelp, Minus, Plus } from 'lucide-react'
import { useId } from 'react'

interface NumberStepperProps {
  label: string
  value: number
  min: number
  max: number
  onChange: (value: number) => void
}

/** Integer input with − / + buttons, limited to [min, max]. */
export function NumberStepper({ label, value, min, max, onChange }: NumberStepperProps) {
  const id = useId()

  return (
    <Form.Item
      label={label}
      htmlFor={id}
      tooltip={{ title: `Whole number from ${min} to ${max}`, icon: <CircleHelp className="size-3.5" /> }}
      className="mb-0"
    >
      <Space.Compact>
        <Button
          aria-label={`Decrease ${label}`}
          icon={<Minus className="size-4" />}
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
        />
        <InputNumber
          id={id}
          min={min}
          max={max}
          precision={0}
          controls={false}
          inputMode="numeric"
          value={value}
          // antd only reports in-range numbers and restores `value` on blur otherwise
          onChange={(next) => next !== null && onChange(next)}
          className="w-20"
          classNames={{ input: 'text-center tabular-nums' }}
        />
        <Button
          aria-label={`Increase ${label}`}
          icon={<Plus className="size-4" />}
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
        />
      </Space.Compact>
    </Form.Item>
  )
}

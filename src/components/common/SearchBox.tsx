import { Form, Input } from 'antd'
import { Search } from 'lucide-react'
import { useId } from 'react'

interface SearchBoxProps {
  label: string
  value: string
  placeholder?: string
  /** Keep the label for screen readers only */
  hideLabel?: boolean
  onChange: (value: string) => void
}

export function SearchBox({ label, value, placeholder, hideLabel, onChange }: SearchBoxProps) {
  const id = useId()
  return (
    <Form.Item label={hideLabel ? undefined : label} htmlFor={id} className="mb-0 min-w-56 flex-1">
      <Input
        id={id}
        aria-label={hideLabel ? label : undefined}
        type="search"
        value={value}
        placeholder={placeholder}
        spellCheck={false}
        autoComplete="off"
        allowClear
        prefix={<Search className="size-4 opacity-50" aria-hidden />}
        classNames={{ input: 'font-mono' }}
        onChange={(e) => onChange(e.target.value)}
      />
    </Form.Item>
  )
}

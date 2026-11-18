import { Form, Tag } from 'antd'
import { GROUP_CATEGORIES, groupsInCategory } from '../../logic/functionalGroups.ts'

interface GroupPickerProps {
  value: string
  onChange: (groupId: string) => void
}

/** Functional groups as selectable tags, grouped by category. */
export function GroupPicker({ value, onChange }: GroupPickerProps) {
  return (
    <Form.Item label="Functional group" className="mb-0">
      <div className="flex flex-col gap-3">
        {GROUP_CATEGORIES.map((category) => (
          <div key={category} className="grid items-start gap-2 sm:grid-cols-[140px_1fr] sm:gap-4">
            <span className="text-xs font-semibold tracking-wide uppercase opacity-60 sm:pt-1">
              {category}
            </span>
            <Tag.CheckableTagGroup
              aria-label={category}
              options={groupsInCategory(category).map((group) => ({
                value: group.id,
                label: group.name,
              }))}
              value={value}
              // Clicking the selected tag again gives null; keep the current choice
              onChange={(next) => next !== null && onChange(next)}
              className="flex flex-wrap gap-1.5"
              classNames={{
                item: 'm-0 rounded-full border border-black/15 px-3 py-1 text-sm dark:border-white/20 [&.ant-tag-checkable-checked]:border-transparent',
              }}
            />
          </div>
        ))}
      </div>
    </Form.Item>
  )
}

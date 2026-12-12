import { Select } from 'antd'
import { getGroup, GROUP_CATEGORIES, groupsInCategory } from '../../logic/functionalGroups.ts'

interface GroupPickerProps {
  value: string
  onChange: (groupId: string) => void
}

const OPTIONS = GROUP_CATEGORIES.map((category) => ({
  label: category,
  options: groupsInCategory(category).map((group) => ({ value: group.id, label: group.name })),
}))

export function GroupPicker({ value, onChange }: GroupPickerProps) {
  return (
    <Select
      aria-label="Functional group"
      value={value}
      onChange={onChange}
      options={OPTIONS}
      // Matches group names, and category names to see the whole category
      showSearch={{ optionFilterProp: 'label' }}
      optionRender={({ label, value: id }) => (
        <span className="flex items-baseline justify-between gap-4">
          {label}
          <span className="text-xs opacity-60">{getGroup(String(id)).pattern}</span>
        </span>
      )}
      // Wide enough for the longest name and pattern, even where the select itself is narrow
      popupMatchSelectWidth={340}
      listHeight={400}
      className="min-w-0 flex-1 sm:max-w-80"
    />
  )
}

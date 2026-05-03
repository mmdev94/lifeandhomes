import { SunIcon, MoonIcon } from '@heroicons/react/16/solid'
import { DropdownItem, DropdownLabel } from '../ui/dropdown.tsx'
import { Switch } from '../ui/switch.tsx'
import { useTheme } from '@/contexts/use-theme'

export function DarkModeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <DropdownItem onClick={toggleTheme}>
      {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
      <DropdownLabel>Dark mode</DropdownLabel>
      <Switch
        checked={theme === 'dark'}
        onChange={(checked) => {
          if (checked !== (theme === 'dark')) {
            toggleTheme()
          }
        }}
        color="dark/zinc"
        className="ml-auto"
      />
    </DropdownItem>
  )
}
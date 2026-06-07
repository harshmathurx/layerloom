import { themes } from "../lib/themes";

interface ThemePickerProps {
  value: string;
  onChange(themeId: string): void;
}

export function ThemePicker({ value, onChange }: ThemePickerProps) {
  return (
    <div className="control-group">
      <label htmlFor="theme">Theme</label>
      <select id="theme" value={value} onChange={(event) => onChange(event.target.value)}>
        {themes.map((theme) => (
          <option key={theme.id} value={theme.id}>
            {theme.name}
          </option>
        ))}
      </select>
    </div>
  );
}

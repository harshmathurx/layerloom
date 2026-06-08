import type { GameMode } from "../lib/types";
import { difficultyProfiles, gameModes } from "../lib/difficulty";

interface ModeSelectProps {
  value: GameMode;
  onChange(mode: GameMode): void;
}

export function ModeSelect({ value, onChange }: ModeSelectProps) {
  return (
    <div className="control-group">
      <label htmlFor="mode">Mode</label>
      <select id="mode" value={value} onChange={(event) => onChange(event.target.value as GameMode)}>
        {gameModes.map((mode) => (
          <option key={mode} value={mode}>
            {difficultyProfiles[mode].label}
          </option>
        ))}
      </select>
      <p className="mode-help">{difficultyProfiles[value].description}</p>
    </div>
  );
}

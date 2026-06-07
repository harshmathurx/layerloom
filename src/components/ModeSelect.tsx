import type { GameMode } from "../lib/types";
import { difficultyProfiles } from "../lib/difficulty";

interface ModeSelectProps {
  value: GameMode;
  onChange(mode: GameMode): void;
}

const modes: GameMode[] = ["calm", "classic", "expert", "grandmaster", "chaos", "memory-fog", "lockstep", "blitz", "perfect-route"];

export function ModeSelect({ value, onChange }: ModeSelectProps) {
  return (
    <div className="control-group">
      <label htmlFor="mode">Mode</label>
      <select id="mode" value={value} onChange={(event) => onChange(event.target.value as GameMode)}>
        {modes.map((mode) => (
          <option key={mode} value={mode}>
            {difficultyProfiles[mode].label}
          </option>
        ))}
      </select>
    </div>
  );
}

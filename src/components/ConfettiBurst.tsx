import type { CSSProperties } from "react";

const pieces = Array.from({ length: 42 }, (_, index) => ({
  id: index,
  x: 6 + ((index * 23) % 88),
  delay: (index % 9) * 70,
  drift: ((index % 7) - 3) * 18,
  rotate: 90 + ((index * 41) % 220)
}));

export function ConfettiBurst() {
  return (
    <div className="confetti-burst" aria-hidden="true">
      {pieces.map((piece) => (
        <span
          key={piece.id}
          style={
            {
              "--confetti-x": `${piece.x}vw`,
              "--confetti-delay": `${piece.delay}ms`,
              "--confetti-drift": `${piece.drift}px`,
              "--confetti-rotate": `${piece.rotate}deg`
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function InstructionsPanel() {
  return (
    <aside className="side-panel instructions-panel" id="instructions-panel">
      <h2>How to play</h2>
      <ol className="instruction-steps">
        <li>Pick any tile to start a chain.</li>
        <li>Choose another tile that shares an exact visible layer with the current active tile.</li>
        <li>When the move is valid, the shared layer peels away from both tiles and your combo grows.</li>
        <li>Keep linking from the active tile until the board is cleared. A layer that just peeled away is gone, so it cannot be used for the next link.</li>
        <li>If a tile only looks similar but does not share a current layer, the move is invalid and your current combo resets to 0.</li>
        <li>Hints are manual. Pick a tile first, then spend a hint to mark one or more legal continuations.</li>
      </ol>

      <div className="instruction-section">
        <h3>Modes</h3>
        <ul>
          <li>Easy has a smaller board, no timer, and 3 hints.</li>
          <li>Medium has a classic board, a 5-minute timer, and 2 hints.</li>
          <li>Hard has a dense board, a 3-minute timer, a mistake limit, and 1 hint.</li>
        </ul>
      </div>

      <div className="instruction-section">
        <h3>Score</h3>
        <ul>
          <li>Every valid link starts with 1 point.</li>
          <li>Your combo adds a larger bonus every 3 links.</li>
          <li>Matching more than one shared layer adds 3 points per extra layer.</li>
          <li>Bridge tiles add 4 points when selected.</li>
          <li>Using a hinted move trims 1 point from that link.</li>
          <li>Clean Hard links add 2 points.</li>
        </ul>
      </div>

      <div className="instruction-section">
        <h3>Board marks</h3>
        <ul>
          <li>The split dot in a tile corner marks a bridge tile. Selecting one on a valid link adds a bonus.</li>
          <li>The long thread below the board shows how much of the board has been cleared.</li>
        </ul>
      </div>

      <div className="instruction-section">
        <h3>Streak</h3>
        <p>Complete the daily puzzle to add to your streak. Replaying the same date can improve your best score, but it will not add another streak point.</p>
      </div>
    </aside>
  );
}

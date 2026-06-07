export function Tutorial() {
  return (
    <section className="tutorial">
      <div>
        <strong>Start anywhere.</strong>
        <span>Then keep choosing any tile that shares a visible layer with the active tile.</span>
      </div>
      <div>
        <strong>Shared layers dissolve.</strong>
        <span>Every matching visible layer is removed from both selected tiles.</span>
      </div>
      <div>
        <strong>Empty anchors are free.</strong>
        <span>If the active tile clears, choose any remaining tile without breaking the combo.</span>
      </div>
    </section>
  );
}

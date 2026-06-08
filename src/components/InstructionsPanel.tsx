import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export function InstructionsPanel() {
  return (
    <Card id="instructions-panel">
      <CardHeader className="pb-3 pt-4 px-4">
        <CardTitle className="text-[10px] uppercase tracking-[0.1em] text-muted-foreground font-bold">How to play</CardTitle>
      </CardHeader>
      <CardContent className="px-4 pb-4 pt-0">
        <ol className="space-y-2 text-sm text-muted-foreground leading-relaxed list-decimal list-inside">
          <li>Pick any tile to start a chain.</li>
          <li>Choose another tile that shares an exact visible layer with the current active tile.</li>
          <li>When valid, the shared layer peels from both tiles and your combo grows.</li>
          <li>Keep linking from the active tile until the board is cleared.</li>
          <li>If a tile only looks similar but shares no current layer, the move is invalid and the combo resets.</li>
          <li>Pick a tile first, then spend a hint to mark a legal continuation.</li>
        </ol>

        <Separator className="my-4" />

        <section className="space-y-1.5">
          <h3 className="text-[10px] uppercase tracking-[0.1em] text-muted-foreground font-bold">Modes</h3>
          <ul className="space-y-1.5 text-sm text-muted-foreground leading-relaxed list-disc list-inside">
            <li>Easy has a smaller board, no timer, and 3 hints.</li>
            <li>Medium has a classic board, a 5-minute timer, and 2 hints.</li>
            <li>Hard has a dense board, a 3-minute timer, a mistake limit, and 1 hint.</li>
          </ul>
        </section>

        <Separator className="my-4" />

        <section className="space-y-1.5">
          <h3 className="text-[10px] uppercase tracking-[0.1em] text-muted-foreground font-bold">Score</h3>
          <ul className="space-y-1.5 text-sm text-muted-foreground leading-relaxed list-disc list-inside">
            <li>Every valid link starts with 1 point.</li>
            <li>Your combo adds a larger bonus every 3 links.</li>
            <li>Matching more than one shared layer adds 3 points per extra layer.</li>
            <li>Bridge tiles add 4 points when selected.</li>
            <li>Using a hinted move trims 1 point from that link.</li>
            <li>Clean Hard links add 2 points.</li>
          </ul>
        </section>

        <Separator className="my-4" />

        <section className="space-y-1.5">
          <h3 className="text-[10px] uppercase tracking-[0.1em] text-muted-foreground font-bold">Board marks</h3>
          <ul className="space-y-1.5 text-sm text-muted-foreground leading-relaxed list-disc list-inside">
            <li>The split dot in a tile corner marks a bridge tile. Selecting one on a valid link adds a bonus.</li>
            <li>The long thread below the board shows how much of the board has been cleared.</li>
          </ul>
        </section>

        <Separator className="my-4" />

        <section className="space-y-1.5">
          <h3 className="text-[10px] uppercase tracking-[0.1em] text-muted-foreground font-bold">Streak</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">Complete the daily puzzle to add to your streak. Replaying the same date can improve your best score, but it will not add another streak point.</p>
        </section>
      </CardContent>
    </Card>
  );
}

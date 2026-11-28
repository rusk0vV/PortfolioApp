import { GHOST_TEXT } from '../data/resume';

export function GhostText() {
  return (
    <div className="ghost-strip" aria-hidden="true">
      {GHOST_TEXT}
    </div>
  );
}

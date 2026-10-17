import type { CSSProperties } from "react";
import { HONEYPOT_FIELD } from "@/lib/lead-guard";

const OFF_SCREEN: CSSProperties = {
  position: "absolute",
  left: "-10000px",
  top: "auto",
  width: "1px",
  height: "1px",
  overflow: "hidden",
};

/**
 * Spam trap: off-screen, out of the tab order and hidden from assistive tech,
 * so only bots fill it. /api/email silently drops submissions where it is set.
 */
export function HoneypotField() {
  return (
    <div style={OFF_SCREEN} aria-hidden="true">
      <label>
        Leave this field empty
        <input
          type="text"
          name={HONEYPOT_FIELD}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          defaultValue=""
        />
      </label>
    </div>
  );
}

"use client";

import { useState } from "react";
import { markRead } from "@/lib/markRead";
import { buttonLabel, introNote } from "@/content";

// First screen: a small note and the Read button. Tapping it saves the time
// to Supabase and shows the message (passed in as children).
export function ReadGate({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  function onClick() {
    markRead(); // fire and forget; the message opens right away
    setOpen(true);
    window.scrollTo(0, 0);
  }

  if (open) return <>{children}</>;

  return (
    <div className="intro">
      <p className="note">{introNote}</p>
      <button onClick={onClick}>{buttonLabel}</button>
    </div>
  );
}

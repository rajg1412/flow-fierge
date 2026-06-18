"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function ProjectDetailActions({ projectName }: { projectName: string }) {
  const [message, setMessage] = useState<string | null>(null);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        type="button"
        onClick={() => {
          console.log(`Deploy clicked for ${projectName}`);
          setMessage("Deploy coming soon.");
        }}
      >
        Deploy
      </Button>
      {message ? <p className="text-sm text-slate-400">{message}</p> : null}
    </div>
  );
}

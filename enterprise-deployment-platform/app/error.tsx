"use client";

import { useEffect } from "react";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("Unhandled application error", {
      message: error.message,
      digest: error.digest,
    });
  }, [error]);

  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui", padding: "2rem" }}>
        <h1>Service interruption detected</h1>
        <p>
          We captured diagnostics for this failure. You can retry safely without
          losing your session context.
        </p>
        <button
          onClick={reset}
          style={{
            marginTop: "1rem",
            background: "#0f766e",
            color: "white",
            border: 0,
            borderRadius: "8px",
            padding: "0.6rem 1rem",
            cursor: "pointer",
          }}
        >
          Retry request
        </button>
      </body>
    </html>
  );
}

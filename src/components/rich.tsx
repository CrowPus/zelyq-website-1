import { Fragment } from "react";

/**
 * A sentence with its key phrase brought forward: "Encrypted **secrets** your apps read" shows
 * "secrets" in the full text colour and the rest muted. Translations keep the ** pairs
 * (src/i18n/translate.test.ts checks).
 */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 ? (
          <span key={i} className="text-foreground">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

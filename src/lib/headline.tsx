import type { ReactNode } from "react";

// The hero title is stored as a small piece of HTML, e.g.
//   YOUR CLUB<br><span class="orange">LIKE THE PROS.</span>
// It can be edited from the dashboard, so it must never be injected as raw HTML.
// This turns it into React elements using an allowlist:
//   <br>, <br/>, <br />                -> line break
//   <span class="orange"> ... </span>  -> highlighted words
// Every other tag is dropped (its text content is kept as plain text) and all
// text is rendered by React, which escapes it. Nothing is ever passed to
// dangerouslySetInnerHTML.

const TAG = /<[^<>]*>/g;
const BR = /^<br\s*\/?>$/i;
const SPAN_OPEN = /^<span\s+class\s*=\s*(["'])orange\1\s*>$/i;
const SPAN_CLOSE = /^<\/span\s*>$/i;

// the few entities an editor might type; anything else stays as written
const ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&apos;": "'",
  "&nbsp;": " ",
};

function decode(text: string) {
  return text.replace(/&(amp|lt|gt|quot|#39|apos|nbsp);/g, (m) => ENTITIES[m]);
}

export function renderHeadline(value: string): ReactNode[] {
  const html = String(value ?? "");
  const root: ReactNode[] = [];
  const stack: ReactNode[][] = [root];
  let key = 0;
  let last = 0;

  const pushText = (text: string) => {
    if (text) stack[stack.length - 1].push(decode(text));
  };

  for (const match of html.matchAll(TAG)) {
    pushText(html.slice(last, match.index));
    last = match.index! + match[0].length;
    const tag = match[0];

    if (BR.test(tag)) {
      stack[stack.length - 1].push(<br key={key++} />);
    } else if (SPAN_OPEN.test(tag)) {
      stack.push([]);
    } else if (SPAN_CLOSE.test(tag) && stack.length > 1) {
      const children = stack.pop()!;
      stack[stack.length - 1].push(
        <span key={key++} className="orange">
          {children}
        </span>
      );
    }
    // any other tag: dropped
  }
  pushText(html.slice(last));

  // close spans that were left open
  while (stack.length > 1) {
    const children = stack.pop()!;
    stack[stack.length - 1].push(
      <span key={key++} className="orange">
        {children}
      </span>
    );
  }

  return root;
}

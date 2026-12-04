"use client";

// the header logo: on the landing page it goes back to the top of the page in the browser
// (no page load); the url keeps its filter (?status=) and loses the #section
export default function HomeLink({ href, className, children }: any) {
  function onClick(e: any) {
    if (window.location.pathname != href || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    window.history.replaceState(window.history.state, "", href + window.location.search);
    window.scrollTo({ top: 0 });
  }

  return (
    <a href={href} className={className} onClick={onClick}>
      {children}
    </a>
  );
}

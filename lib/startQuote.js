import { scrollToSection } from "./sectionScroll";

export const QUOTE_EVENT = "avaya:quote";

/**
 * Opens the quote panel over the current page. Every caller is an ordinary
 * link to /free-quote, so it still works before the page's JavaScript loads
 * and in a new tab.
 */
export function startQuote(event, { source = "page" } = {}) {
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  // A page with its own quote form uses that one.
  if (scrollToSection("free-quote")) {
    event.preventDefault();
    return;
  }
  // The panel cancels the event to say it has opened.
  const unhandled = window.dispatchEvent(
    new CustomEvent(QUOTE_EVENT, { cancelable: true, detail: { source } }),
  );
  if (!unhandled) event.preventDefault();
}

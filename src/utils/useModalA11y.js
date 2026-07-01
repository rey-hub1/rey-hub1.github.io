import { useEffect } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

/**
 * Modal accessibility: Escape to close, focus-on-open, focus trap (Tab wrap),
 * focus restore on close, and body scroll lock. Fits any AnimatePresence modal
 * whose visibility is driven by `open`.
 *
 * @param {boolean} open   whether the modal is currently shown
 * @param {() => void} onClose  close handler
 * @param {React.RefObject<HTMLElement>} dialogRef  ref on the dialog panel
 */
export function useModalA11y(open, onClose, dialogRef) {
  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement;
    const dialog = dialogRef.current;

    // Focus the first focusable element (usually the close button).
    const focusables = dialog?.querySelectorAll(FOCUSABLE);
    focusables?.[0]?.focus();

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose?.();
        return;
      }
      if (e.key !== "Tab") return;

      const nodes = dialog?.querySelectorAll(FOCUSABLE);
      if (!nodes || nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [open, onClose, dialogRef]);
}

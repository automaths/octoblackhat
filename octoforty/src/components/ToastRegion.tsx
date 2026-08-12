import type { Toast } from "../hooks/useToasts";

type Props = {
  toasts: Toast[];
};

/** Région live ARIA. Annonce les toasts aux lecteurs d'écran sans voler le focus. */
export function ToastRegion({ toasts }: Props) {
  return (
    <div
      className="toast-region"
      role="status"
      aria-live="polite"
      aria-atomic="false"
    >
      {toasts.map((t) => (
        <div key={t.id} className="toast">
          {t.message}
        </div>
      ))}
    </div>
  );
}

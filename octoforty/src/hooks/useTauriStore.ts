import { useEffect, useRef, useState } from "react";
import Database from "@tauri-apps/plugin-sql";

const DB_PATH = "sqlite:octoforty.db";

let dbPromise: Promise<Database> | null = null;
function getDb(): Promise<Database> {
  if (!dbPromise) {
    dbPromise = Database.load(DB_PATH);
  }
  return dbPromise;
}

type KvRow = { value: string };

/** Drop-in replacement for useLocalStorage that persists via Tauri SQLite plugin.
 *  - Loads asynchronously on mount; until then `value` is `initial`.
 *  - `loaded` flips to true once the initial read finishes.
 *  - Writes are debounced via React's batching (every state change → 1 INSERT OR REPLACE).
 */
export function useTauriStore<T>(
  key: string,
  initial: T,
): [T, (v: T) => void, boolean] {
  const [value, setValue] = useState<T>(initial);
  const [loaded, setLoaded] = useState(false);
  const isInitialLoad = useRef(true);

  // Initial load from SQLite
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const db = await getDb();
        const rows = await db.select<KvRow[]>(
          "SELECT value FROM kv_store WHERE key = $1",
          [key],
        );
        if (cancelled) return;
        if (rows.length > 0) {
          try {
            setValue(JSON.parse(rows[0]!.value) as T);
          } catch {
            // corrupted JSON — fall back to initial
          }
        }
      } catch (err) {
        console.error(`[useTauriStore] load failed for "${key}":`, err);
      } finally {
        if (!cancelled) setLoaded(true);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  // Persist on change — skip the very first render (where `value` is still `initial`
  // before the async load has settled).
  useEffect(() => {
    if (isInitialLoad.current) {
      isInitialLoad.current = false;
      return;
    }
    (async () => {
      try {
        const db = await getDb();
        await db.execute(
          "INSERT INTO kv_store (key, value, updated_at) VALUES ($1, $2, strftime('%s', 'now')) " +
            "ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at",
          [key, JSON.stringify(value)],
        );
      } catch (err) {
        console.error(`[useTauriStore] save failed for "${key}":`, err);
      }
    })();
  }, [key, value]);

  return [value, setValue, loaded];
}

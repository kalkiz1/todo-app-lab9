const STORAGE_KEY = 'todos';
const MOCK_DELAY_MS = 250;

function readStoredTodos() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  return Array.isArray(saved) ? saved : [];
}

export function searchTodos(query, { signal } = {}) {
  const normalized = query.trim().toLowerCase();
  return new Promise((resolve, reject) => {
    const abortError = () => new DOMException('Поиск отменён', 'AbortError');
    if (signal?.aborted) return reject(abortError());
    console.info(`[API] searchTodos("${normalized}")`);
    const onAbort = () => {
      clearTimeout(timerId);
      reject(abortError());
    };
    const timerId = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      try {
        const todos = readStoredTodos();
        resolve(todos.filter(todo => todo.text.toLowerCase().includes(normalized)));
      } catch {
        reject(new Error('Не удалось прочитать задачи. Попробуйте ещё раз.'));
      }
    }, MOCK_DELAY_MS);
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

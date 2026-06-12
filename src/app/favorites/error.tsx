'use client';

interface ErrorParams {
  error: Error;
  reset: () => void;
}

export default function Error({error, reset}: ErrorParams) {
  return (
    <>
      <h2>Что-то пошло не так</h2>

      <pre>{error.message}</pre>

      <button onClick={() => reset()}>
        Попробовать снова
      </button>
    </>
  );
}

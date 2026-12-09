import { useState, useCallback } from 'react';

export function useCopyEmail(email, timeout = 2500) {
  const [copied, setCopied] = useState(false);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), timeout);
    } catch (err) {
      console.error('Error al copiar al portapapeles:', err);
    }
  }, [email, timeout]);

  return { copied, copyEmail };
}
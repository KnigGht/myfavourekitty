import { useState, useEffect } from 'react';
import { Cat } from '@/types/cat';
import { catLabels } from '@/components/SwipeCard';

export function useCats(limit = 10) {
  const [cats, setCats] = useState<Cat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCats() {
      try {
        const res = await fetch(
          `https://cataas.com/api/cats?skip=0&limit=${limit}`
        );
        const data = await res.json();

        const mapped: Cat[] = data.map((cat: { id: string }, index: number) => ({
          _id: cat.id,
          url: `https://cataas.com/cat/${cat.id}?type=square`,
          name: catLabels[index]?.name ?? 'Cat',
          description: catLabels[index]?.description ?? '...',
        }));

        setCats(mapped);
      } catch (err) {
        setError('Failed to fetch cats 😿');
      } finally {
        setLoading(false);
      }
    }

    fetchCats();
  }, [limit]);

  return { cats, loading, error };
}
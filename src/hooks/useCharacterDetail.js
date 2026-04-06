import { useQuery, useQueries } from '@tanstack/react-query';
import { rmApi } from '../api/client';

export const useCharacterDetail = (id) => {
  // 1. Personaje base
  const { data: character, isLoading: cLoading } = useQuery({
    queryKey: ['character', id],
    queryFn: () => rmApi.get(`/character/${id}`).then(r => r.data),
  });

  // 2. Ubicación de origen
  const originUrl = character?.origin?.url;
  const { data: origin, isLoading: oLoading } = useQuery({
    queryKey: ['location', originUrl],
    queryFn: () => rmApi.get(originUrl.split('api/')[1]).then(r => r.data),
    enabled: !!originUrl,
  });

  // 3. Ubicación actual
  const currentUrl = character?.location?.url;
  const { data: currentLocation, isLoading: lLoading } = useQuery({
    queryKey: ['location', currentUrl],
    queryFn: () => rmApi.get(currentUrl.split('api/')[1]).then(r => r.data),
    enabled: !!currentUrl && currentUrl !== originUrl,
  });

  // 4. Episodios (fetch paralelo, limitamos a 6 para rendimiento)
  const epUrls = character?.episode?.slice(0, 6) || [];
  const epResults = useQueries({
    queries: epUrls.map(url => ({
      queryKey: ['episode', url],
      queryFn: () => rmApi.get(url.split('api/')[1]).then(r => r.data),
    })),
  });

  const episodes = epResults.map(q => q.data).filter(Boolean);
  const isLoading = cLoading || oLoading || lLoading || epResults.some(q => q.isLoading);

  return { character, origin, currentLocation, episodes, isLoading };
};
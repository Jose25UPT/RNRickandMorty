import { useInfiniteQuery } from '@tanstack/react-query';
import { rmApi } from '../api/client';

/**
 * @param {{ name?: string, status?: string, species?: string, gender?: string }} filters 
 */
export const useCharacterList = (filters = {}) => {
  return useInfiniteQuery({
    queryKey: ['characters', filters],
    queryFn: async ({ pageParam = 1 }) => {
      const params = { page: pageParam };
      if (filters.name?.trim()) params.name = filters.name.trim();
      if (filters.status) params.status = filters.status;
      if (filters.species) params.species = filters.species;
      if (filters.gender) params.gender = filters.gender;

      const res = await rmApi.get('/character', { params });
      return res.data;
    },
    getNextPageParam: (lastPage) => 
      lastPage.info.next ? lastPage.info.page + 1 : undefined,
    initialPageParam: 1,
    staleTime: 1000 * 60 * 5,
  });
};
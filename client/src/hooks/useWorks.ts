import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { WorkApi } from "@/api/work.api";
import { queryKeys } from "@/api/queryKeys";
import type { WorkFilters } from "@/types/work.types";

export function useWorks(filters: WorkFilters = {}) {
  return useQuery({
    queryKey: queryKeys.works.list(filters),
    queryFn: () => WorkApi.getAll(filters),
    placeholderData: keepPreviousData,
  });
}

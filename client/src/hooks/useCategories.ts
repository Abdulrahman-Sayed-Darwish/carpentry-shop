import { useQuery } from "@tanstack/react-query";
import { CategoryApi } from "@/api/category.api";
import { queryKeys } from "@/api/queryKeys";

export function useCategories() {
  return useQuery({
    queryKey: queryKeys.categories.all,
    queryFn: CategoryApi.getAll,
    staleTime: 10 * 60_000, // categories rarely change
  });
}

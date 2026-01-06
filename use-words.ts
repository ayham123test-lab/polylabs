import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { type InsertWord, type Word } from "@shared/schema";

// GET /api/words
export function useWords(category?: string, search?: string) {
  return useQuery({
    queryKey: [api.words.list.path, category, search],
    queryFn: async () => {
      const queryParams: Record<string, string> = {};
      if (category) queryParams.category = category;
      if (search) queryParams.search = search;
      
      const queryString = new URLSearchParams(queryParams).toString();
      const url = `${api.words.list.path}?${queryString}`;
      
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch words");
      return api.words.list.responses[200].parse(await res.json());
    },
  });
}

// POST /api/words (For seeding or adding custom words later)
export function useCreateWord() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertWord) => {
      const res = await fetch(api.words.create.path, {
        method: api.words.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = await res.json();
          throw new Error(error.message);
        }
        throw new Error("Failed to create word");
      }
      return api.words.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.words.list.path] });
    },
  });
}

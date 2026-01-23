// src/app/test-query/page.tsx
"use client";

import { useQuery } from "@tanstack/react-query";

export default function TestQuery() {
  const { data } = useQuery({
    queryKey: ["ping"],
    queryFn: async () => "TanStack Ready",
  });

  return <div>{data}</div>;
}

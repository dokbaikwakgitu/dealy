"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { buildQueueHref, type QueueQuery } from "@/lib/queue-params";

export function useQueueNavigation(query: QueueQuery) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function navigate(overrides: Partial<QueueQuery>) {
    const href = buildQueueHref(query, overrides);

    startTransition(() => {
      router.push(href, { scroll: false });
    });
  }

  return { isPending, navigate };
}

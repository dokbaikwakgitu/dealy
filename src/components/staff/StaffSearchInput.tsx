"use client";

import { SearchIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";

import { Input } from "@/components/ui/input";
import { buildStaffHref } from "@/lib/staff-params";
import { cn } from "@/lib/utils";

const DEBOUNCE_MS = 250;

interface StaffSearchInputProps {
  search: string;
}

export function StaffSearchInput({ search }: StaffSearchInputProps) {
  const router = useRouter();
  const [value, setValue] = useState(search);
  const [isPending, startTransition] = useTransition();
  const lastPushed = useRef(search);

  useEffect(() => {
    if (search !== lastPushed.current) {
      lastPushed.current = search;
      setValue(search);
    }
  }, [search]);

  useEffect(() => {
    if (value === lastPushed.current) {
      return;
    }

    const timeout = setTimeout(() => {
      lastPushed.current = value;
      startTransition(() => {
        router.replace(buildStaffHref(value), { scroll: false });
      });
    }, DEBOUNCE_MS);

    return () => clearTimeout(timeout);
  }, [value, router, startTransition]);

  return (
    <div role="search" className="relative flex max-w-md items-center">
      <SearchIcon
        aria-hidden="true"
        className="pointer-events-none absolute left-3 h-4 w-4 text-outline"
      />
      <Input
        id="staff-search"
        name="q"
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
          }
        }}
        placeholder="Search by NG-ID, name, department, or @dealy.edu..."
        aria-label="Search the staff directory"
        autoComplete="off"
        className={cn(
          "h-10 w-full pl-10 text-sm transition-opacity duration-150 ease-out",
          isPending && "opacity-60",
        )}
      />
    </div>
  );
}

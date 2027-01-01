"use client";

import { useState } from "react";
import { PlusIcon } from "lucide-react";

import { CreateTicketForm } from "@/components/CreateTicketForm";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { Staff } from "@/types";

// Flow: Dashboard "New Ticket" button -> shadcn Dialog opens (Radix handles focus trap, Escape, and outside click) -> CreateTicketForm mounts only while open, so every open starts from an empty form.

interface CreateTicketModalProps {
  staff: Staff[];
}

export function CreateTicketModal({ staff }: CreateTicketModalProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusIcon data-icon="inline-start" />
          New Ticket
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>New Ticket</DialogTitle>
          <DialogDescription>
            Log an incoming message and route it to the right queue.
          </DialogDescription>
        </DialogHeader>

        <CreateTicketForm
          staff={staff}
          onCancel={() => setIsOpen(false)}
          onCreated={() => setIsOpen(false)}
        />
      </DialogContent>
    </Dialog>
  );
}

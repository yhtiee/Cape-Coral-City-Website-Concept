"use client";

import { CalendarPlusIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

export function CalendarButton() {
  return (
    <Button
      onClick={() => toast("Your calendar would open here", { description: "On the live site, the club's matches arrive with kickoff times and directions, and update by themselves." })}
      className="justify-self-start"
    >
      <CalendarPlusIcon />
      Put every match in my phone
    </Button>
  );
}

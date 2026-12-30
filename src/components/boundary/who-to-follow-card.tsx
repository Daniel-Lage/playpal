"use client";

import type { UserObject } from "~/models/user.model";
import { UserView } from "../user-view";
import { useRef } from "react";
import { cn } from "~/lib/utils";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

export function WhoToFollowCard({
  users,
  sessionUserId,
}: {
  users: UserObject[];
  sessionUserId: string | undefined;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <div
      className={cn(
        "relative flex h-72 max-w-[16vw] flex-col overflow-hidden rounded-2xl border",
      )}
    >
      <div className="absolute top-0 flex h-12 w-full items-center justify-center bg-gradient-to-b from-sidebar via-sidebar to-transparent font-bold">
        <div>Who to Follow</div>
      </div>
      <div className={cn("flex flex-col pt-8")} ref={cardRef}>
        {users?.map((user) => (
          <UserView user={user} key={user.id} sessionUserId={sessionUserId} />
        ))}
      </div>
      {users.length > 4 && (
        <Link
          className="absolute bottom-0 flex h-16 w-full items-end justify-center bg-gradient-to-t from-sidebar to-transparent"
          href={"/users"}
        >

          <div
            className="relative text-left font-bold text-primary"

          >
            <ChevronDown />
          </div>
        </Link>
      )}
    </div>
  );
}

import type { Metadata } from "next";
import { getServerSession } from "next-auth";

import { authOptions } from "~/lib/auth";
import { getUsers } from "~/server/get-users";
import { UserFeedView } from "~/components/boundary/user-feed-view";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Playpal | Users",
    description: "Explore users on Playpal",
    openGraph: {
      type: "website",
      images: ["/favicon.ico"],
      url: `${process.env.NEXTAUTH_URL}/users`,
    },
  };
}

export default async function UserssPage() {
  const session = await getServerSession(authOptions);

  const users = (await getUsers())?.filter(
    (user) => user.id !== session?.user.id,
  );

  return <UserFeedView users={users} sessionUserId={session?.user.id} />;
}

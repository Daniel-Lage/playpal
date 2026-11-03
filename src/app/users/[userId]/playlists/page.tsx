import { getServerSession } from "next-auth";
import { cookies } from "next/headers";

import { authOptions } from "~/lib/auth";
import { getPlaylists } from "~/server/get-playlists";
import {
  parseBooleanCookie,
  parsePlaylistsSortingColumnCookie,
} from "~/helpers/parse-cookie";
import { getCookiePrefix } from "~/helpers/get-cookie-prefix";
import { PlaylistFeedView } from "~/components/boundary/playlist-feed-view";
import { TabLinkButton } from "~/components/buttons/tab-link-button";
import { getUser } from "~/server/get-user";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params: { userId },
}: {
  params: { userId: string };
}): Promise<Metadata> {
  const user = await getUser(userId);

  if (!user)
    return {
      title: "PlayPal | User | Playlists",
      openGraph: {
        type: "profile",
        images: ["/favicon.ico"],
        url: `${process.env.NEXTAUTH_URL}/users/${userId}/playlists`,
      },
    };

  return {
    title: `Playpal | ${user.name} | Playlists`,
    openGraph: {
      images: [user.image ?? "/favicon.ico"],
      type: "profile",
      url: `${process.env.NEXTAUTH_URL}/users/${userId}/playlists`,
    },
  };
}

export default async function UsersPlaylistsPage({
  params: { userId },
}: {
  params: { userId: string };
}) {
  const session = await getServerSession(authOptions);
  const cookieStore = cookies();

  const playlists = await getPlaylists({ userIds: [userId] });

  const cookiePrefix = getCookiePrefix(session?.user.id);

  const initialPlaylistsReversed = parseBooleanCookie(
    cookieStore.get(`${cookiePrefix}playlists_reversed`)?.value,
  );

  const initialPlaylistsSortingColumn = parsePlaylistsSortingColumnCookie(
    cookieStore.get(`${cookiePrefix}playlists_sorting_column`)?.value,
  );

  return (
    <>
      <div className="h-16 gap-2 border-b">
        <div className="grid h-full w-full grid-cols-2 place-items-center gap-1 bg-container px-2 font-bold">
          <TabLinkButton href={`/users/${userId}`}>Posts</TabLinkButton>

          <TabLinkButton className="border" href={`/users/${userId}/playlists`}>
            Playlists
          </TabLinkButton>
        </div>
      </div>

      <PlaylistFeedView
        playlists={playlists}
        sessionUser={session?.user}
        isOwnFeed={session?.user.id === userId}
        initialReversed={initialPlaylistsReversed}
        initialSortingColumn={initialPlaylistsSortingColumn}
      />
    </>
  );
}

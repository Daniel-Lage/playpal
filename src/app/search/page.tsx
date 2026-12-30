import type { Metadata } from "next";
import { getSearchResults } from "~/server/get-search-results";
import { ResultsView } from "~/components/boundary/results-view";
import { getServerSession } from "next-auth";
import { authOptions } from "~/lib/auth";
import { SearchFormView } from "~/components/search-form-view";
import { WhoToFollowCard } from "~/components/boundary/who-to-follow-card";
import { getUsers } from "~/server/get-users";

export async function generateMetadata({
  searchParams: { q },
}: {
  searchParams: { q?: string };
}): Promise<Metadata> {
  const query = q?.trim();

  if (!query) {
    return {
      title: "Playpal | Search",
      description: "Search on Playpal",
      openGraph: {
        type: "website",
        images: ["/favicon.ico"],
        url: `${process.env.NEXTAUTH_URL}/search`,
      },
    };
  }

  return {
    title: `Playpal | Search: ${query}`,
    description: `Search results for ${query} on Playpal`,
    openGraph: {
      type: "website",
      images: ["/favicon.ico"],
      url: `${process.env.NEXTAUTH_URL}/search?q=${encodeURIComponent(query)}`,
    },
  };
}

export default async function SearchPage({
  searchParams: { q },
}: {
  searchParams: { q: string | undefined };
}) {
  const session = await getServerSession(authOptions);

  const users = (await getUsers())?.filter(
    (user) => user.id !== session?.user.id,
  );

  if (!q)
    return (
      <>
        <div className="flex flex-col gap-2 p-2">
          <SearchFormView />
          <WhoToFollowCard users={users} sessionUserId={session?.user.id} />
        </div>
      </>
    );

  const results = await getSearchResults(q);

  return (
    <>
      <div className="p-2">
        <SearchFormView q={q} />
      </div>
      <ResultsView
        users={results.users}
        posts={results.posts}
        sessionUserId={session?.user.id}
        lastQueried={new Date()}
        refresh={async (lastQueried: Date) => {
          "use server";
          return await getSearchResults(q, lastQueried);
        }}
      />
    </>
  );
}

import { getServerSession } from "next-auth";
import { type NextRequest, NextResponse } from "next/server";
import { authOptions } from "~/lib/auth";

export async function GET(_: NextRequest) {
  const session = await getServerSession(authOptions);

  if (session == null)
    return new NextResponse(null, {
      status: 307,
      headers: { Location: "/signin" },
    });

  return new NextResponse(null, {
    status: 307,
    headers: { Location: "/home" },
  });
}

// app/api/posts/route.ts
import { NextResponse } from "next/server";
import { getPaginatedPosts } from "@/app/_lib/posts";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = Number(searchParams.get("page") ?? "1") || 1;
  const limit = Number(searchParams.get("limit") ?? "4") || 4;

  const data = getPaginatedPosts(page, limit);

  return NextResponse.json(data, { status: 200 });
}

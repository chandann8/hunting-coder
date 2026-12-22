// app/api/contact/route.ts
import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
}

interface ContactSubmission {
  id: number;
  name: string;
  email: string;
  message: string;
  submittedAt: string;
}

const dataDir = path.join(process.cwd(), "contactdata");
const dataFile = path.join(dataDir, "submissions.json");

function readSubmissions(): ContactSubmission[] {
  if (!fs.existsSync(dataFile)) {
    return [];
  }

  try {
    const raw = fs.readFileSync(dataFile, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ContactSubmission[]) : [];
  } catch {
    return [];
  }
}

export async function GET() {
  const submissions = readSubmissions();

  return NextResponse.json(
    { count: submissions.length, submissions },
    {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    }
  );
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, email, and message are all required." },
      { status: 400 }
    );
  }

  if (!email.includes("@")) {
    return NextResponse.json(
      { error: "Please provide a valid email address." },
      { status: 400 }
    );
  }

  fs.mkdirSync(dataDir, { recursive: true });
  const existing = readSubmissions();

  const entry: ContactSubmission = {
    id: Date.now(),
    name,
    email,
    message,
    submittedAt: new Date().toISOString(),
  };

  existing.push(entry);
  fs.writeFileSync(dataFile, JSON.stringify(existing, null, 2), "utf8");

  return NextResponse.json(
    {
      ok: true,
      message: "Thanks for reaching out! Your message has been saved.",
      submission: entry,
    },
    { status: 201 }
  );
}

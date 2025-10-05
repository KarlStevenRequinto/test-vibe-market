import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email } = await req.json();
  const res = NextResponse.json({ ok: true });
  res.cookies.set("vm_auth", email || "1", { path: "/" });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set("vm_auth", "", { path: "/", maxAge: 0 });
  return res;
}


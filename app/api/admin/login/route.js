import { NextResponse } from "next/server";
import { createAdminToken } from "../../../../lib/auth";

export async function POST(request) {
  try {
    const { password } = await request.json();
    if (!process.env.ADMIN_PASSWORD || !process.env.ADMIN_EMAIL) return NextResponse.json({ error: "Configure ADMIN_EMAIL and ADMIN_PASSWORD." }, { status: 503 });
    if (password !== process.env.ADMIN_PASSWORD) return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
    const token = await createAdminToken();
    const response = NextResponse.json({ success: true });
    response.cookies.set("velmora_admin", token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 60 * 60 * 8 });
    return response;
  } catch {
    return NextResponse.json({ error: "Unable to sign in." }, { status: 400 });
  }
}

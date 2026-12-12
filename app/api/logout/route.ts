import { NextResponse } from "next/server";

export async function POST(req: Request) {
  // Create a redirect response to the home page
  const response = NextResponse.redirect(new URL("/", req.url));
  
  // Delete the cookie
  response.cookies.set("session", "", { maxAge: 0 });
  
  return response;
}
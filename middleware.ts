import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isPublicRoute = createRouteMatcher([
  "/",
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/api/chat",
  "/api/stripe/webhook",
  "/favicon.ico",
  "/logo.png",
  "/logo.svg",
  "/skool.png",
  "/skool.svg",
  "/next.svg",
  "/vercel.svg",
  "/file.svg",
  "/globe.svg",
  "/window.svg",
  "/avatar/vishav.png"
]);

export default clerkMiddleware(async (auth, req) => {
  const { userId } = await auth();
  
  // Protect non-public routes
  if (!isPublicRoute(req) && !userId) {
    return NextResponse.redirect(new URL("/sign-in", req.url));
  }
  
  // If the user is signed in and trying to access the home page, redirect to /pages/ai
  if (userId && req.nextUrl.pathname === "/") {
    const aiUrl = new URL("/ai", req.url);
    return NextResponse.redirect(aiUrl);
  }
  
  // For all other routes, continue normally
  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
}; 
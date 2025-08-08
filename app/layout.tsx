"use client";
import React from "react";
import { Geist_Mono } from "next/font/google";
import { zcoolKuaile } from "./fonts";

import "./globals.css";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { ClerkProvider, useAuth, useUser } from "@clerk/nextjs";
import { useEffect } from "react";  
import { ConvexReactClient } from "convex/react";

import { ConvexProviderWithClerk } from "convex/react-clerk";
import { Toaster } from "@/components/ui/sonner";


const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


function UserSync() {
  const { user, isLoaded: isUserLoaded } = useUser();
  const storeUser = useMutation(api.users.store);
  const checkUser = useQuery(api.users.checkUser, 
    user?.id ? { clerkId: user.id } : "skip");

  useEffect(() => {
    if (!user || !isUserLoaded || checkUser !== null) return;

    storeUser({
      name: user.fullName ?? "",
      email: user.primaryEmailAddress?.emailAddress ?? "",
      clerkId: user.id,
      avatarUrl: user.imageUrl, 
    });
  }, [user, isUserLoaded, storeUser, checkUser]);

  return null;
} 
const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${zcoolKuaile.variable} ${geistMono.variable} antialiased dark`}
      >
        <ClerkProvider>
          <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
            <UserSync />
            <Toaster />
            {children}
          </ConvexProviderWithClerk>
        </ClerkProvider>
      </body>
    </html>
  );
}

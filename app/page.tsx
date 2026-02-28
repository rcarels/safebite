'use client'

import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs'

console.log('Page loaded');  // Add this for debugging

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6">
      <h1 className="text-4xl font-bold">Gluten Safe</h1>

      <SignedOut>
        <SignInButton />
      </SignedOut>

      <SignedIn>
        <p>You are signed in 🎉</p>
        <UserButton />
      </SignedIn>
    </main>
  )
}
'use client'

import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6">
      <h1 className="text-4xl font-bold">Gluten Safe</h1>

      <SignedOut>
        <SignInButton />
      </SignedOut>

      <SignedIn>
        <p>You are signed in 🎉</p>
        <UserButton />
      </SignedIn>
    </main>
  )
}
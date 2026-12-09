This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Next.js 16 notes

- We `await params` because Next.js 16 provides route parameters as a promise.
- `loading.tsx` appears while a route is loading; `error.tsx` appears when rendering that route throws an error.
- `error.tsx` starts with `"use client"` because error boundaries need client-side behavior, such as handling the retry button.

## Favorite button exercise

GitHub link: [Sarah's finished app](https://github.com/cosgafasarah66-crypto/cosgafasarah)

1. **Which file has `"use client"`, and why does it need it?**
   `app/projects/[slug]/favorite-button.tsx` has the directive because it uses React state and responds to button clicks in the browser.

2. **Why does your project page not have `"use client"`?**
   The project page can run as a Server Component: it awaits route params and renders project data, but has no browser-only state or event handlers.

3. **What did the error say when you removed `"use client"`?**
   Next.js said `useState` was imported into a Server Component, where it is unavailable, and instructed me to mark the file (or its parent) with `"use client"`.

4. **If you refresh the page, does the button go back to "Add to favorites"? Why?**
   Yes. The favorite is only kept in component state, so reloading recreates it with the initial value `false`.

## Server and Client Components

1. **Which of your files are Client Components, and why?**
   `app/projects/project-search.tsx` and `app/projects/[slug]/favorite-button.tsx` are Client Components because they use state and respond to user input. `app/projects/error.tsx` is also a Client Component so it can handle the interactive retry action.

2. **Why is your `/projects` page not a Client Component?**
   It only renders project data and the search component, so it does not need browser-side state or event handlers. Keeping it on the server avoids sending unnecessary page code to the browser.

3. **How does the list get from the server page to the search box?**
   The `/projects` server page imports the project data and passes it to `ProjectSearch` as its `projects` prop. The search component uses that prop to filter and render the links.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

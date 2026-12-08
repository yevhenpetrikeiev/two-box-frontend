# Two Box Frontend

Two Box is a marketplace frontend prototype built with Next.js, React, TypeScript,
Material UI, and Tailwind CSS. It currently provides a responsive product catalog,
product details, and sign-in/sign-up interface using local mock data.

## Features

- Responsive marketplace home page
- Product cards with image, title, description, price, and detail link
- Dynamic product detail pages
- Seller avatar and rating display
- Sign-in and sign-up forms
- Responsive navigation with a mobile drawer
- Storybook stories for pages and shared components

## Technology stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 16 App Router |
| Language | TypeScript 5 |
| UI | React 19, Material UI 9 |
| Styling | Tailwind CSS 4, CSS layers, Emotion |
| Icons | Lucide React |
| Component development | Storybook 10 |
| Testing | Vitest Browser + Playwright |
| Package manager | npm |

## Requirements

- Node.js 20 or later
- npm

## Getting started

From the repository root:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available routes

| Route | Purpose |
| --- | --- |
| `/` | Marketplace home page |
| `/products/1` | Macbook product detail page |
| `/products/2` | Dell product detail page |
| `/sign-in` | Sign-in form |
| `/sign-up` | Sign-up form |

Unknown product IDs currently have no explicit not-found handling.

## Project structure

```text
app/
  (auth)/                 Authentication layouts and pages
  (home)/                 Marketplace home layout and page
  components/
    auth-form/            Reusable sign-in/sign-up form
    navbar/               Desktop and mobile navigation
    product-card/         Marketplace product card
  products/
    [id]/                 Dynamic product detail route
    product.mock.json     Local product and seller data
  globals.css             Tailwind theme and global styles
.storybook/               Storybook decorators and preview configuration
public/                   Static images and logos
next.config.ts            Next.js build and Turbopack configuration
vitest.config.ts          Storybook browser test configuration
```

Route groups such as `(auth)` and `(home)` organize layouts without adding route
segments to the URL.

## Mock product data

Products are stored in `app/products/product.mock.json` as an object keyed by
product ID. A product includes:

- `id`, `title`, `description`, `imageUrl`, `price`
- `seller`: ID, name, profile image, and rating
- `specs`: label/value specification pairs
- `condition`, `category`, `stock`, `location`, and `createdAt`
- `reviews`: average score and review count

Example:

```json
{
  "1": {
    "id": "1",
    "title": "Macbook Pro 16-inch",
    "price": 2000,
    "imageUrl": "/macbook.jpg"
  }
}
```

The home page currently renders product IDs `1` and `2` explicitly.

## Components

### `Navbar`

The shared navbar is responsive:

- Desktop navigation is displayed in the toolbar.
- Narrow screens show a menu button that opens a right-side drawer.
- The drawer can be closed with the close icon or drawer backdrop.

### `ProductCard`

`ProductCard` displays product summary information and links to
`/products/[id]`.

Props are defined in `app/components/product-card/product-card.type.ts`.

### `AuthForm`

`AuthForm` accepts `type="sign-in"` or `type="sign-up"`. Sign-up additionally
shows a name field. The form is currently presentational and is not connected to
authentication API services.

## Styling

Global styling is defined in `app/globals.css`:

- Tailwind CSS is imported with `@import 'tailwindcss'`
- The primary color is available as `--color-primary`
- Material UI components participate in CSS layers for predictable precedence
- Emotion cache providers initialize MUI styles in Next.js App Router layouts
- Geist Sans and Geist Mono are loaded through `next/font/google`

The primary brand color is currently `#2563eb`.

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run storybook` | Start Storybook on port 6006 |
| `npm run build-storybook` | Build the static Storybook site |

Run Storybook with:

```bash
npm run storybook
```

Open [http://localhost:6006](http://localhost:6006).

## Testing Storybook stories

The Vitest configuration discovers Storybook stories and runs them in a headless
Chromium browser through Playwright.

Run the configured browser test project with:

```bash
npx vitest run --project storybook
```

There is no separate Jest or unit-test suite in the package scripts.

## Current limitations

This repository is a frontend prototype. The following are not yet implemented:

- Authentication and session management
- Cart and checkout behavior
- Search, filtering, and sorting
- Editable or linked navbar destinations
- Backend/API integration
- Product creation or inventory management
- Dynamic not-found and loading states for invalid product IDs

Several form and action buttons are intentionally UI-only. The product data and
seller information are sourced from local mock JSON.

## Adding a product

1. Add the product image to `public/`.
2. Append a new keyed entry to `app/products/product.mock.json`.
3. Add or update a link/card that targets the product ID.
4. Verify the detail page at `/products/<id>`.

TypeScript types for product details are available in
`app/products/[id]/product-page.type.ts`.

## Development guidelines

- Use the `@/*` path alias for imports rooted at the repository
- Keep reusable UI components inside `app/components`
- Keep route-specific data and pages inside the matching `app` route folder
- Add a Storybook story for significant new components or pages
- Run `npm run lint` and `npm run build` before submitting changes
- Follow strict TypeScript settings and avoid bypassing types

## Deployment

Build and serve the application:

```bash
npm run build
npm run start
```

The project can also be deployed to platforms that support Next.js server
applications, such as Vercel. Static asset and route behavior should be verified
after deployment because product data is currently local to the frontend.

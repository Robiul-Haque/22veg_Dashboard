  # Veneta Frontend Guide
  This repository contains the Veneta venue and supplier dashboard frontend. It is a Vite, React, and TypeScript application styled with Tailwind CSS. The UI uses React components, local hooks, typed data models, and mock data while backend/API integration is being prepared.

  ## Start Here

  ```bash
  npm install
  npm run dev
  ```

  Available commands:

  ```bash
  npm run build       # TypeScript project build and Vite production build
  npm run lint        # ESLint
  npm run preview     # Preview the production build
  ```

  ## Project Structure

  ```text
  src/
    components/       Reusable UI and feature components
      ui/              Shared presentational primitives
      auth/            Authentication and onboarding components
      dashboard/       Shared dashboard layout components
      venueDashboard/  Venue workflow components
      supplierDashboard/ Supplier workflow components
    pages/             Route-level screens
    hooks/             Reusable state and filtering logic
    data/              Mock data used by the current frontend
    types/             TypeScript domain contracts
    constants/         Reusable class names, layout, and status tokens
    styles/            Design tokens and styling helpers
    store/             Redux store and feature state
    router/            React Router configuration
    lib/               Small shared utilities such as cn()
  ```

  ## Architecture Rules For AI Changes

  1. First inspect the target component, its parent page, its nearest sibling, and the relevant type/data file. Keep the change local unless the existing contract must change.
  2. Route-level components belong in `src/pages`. Reusable visual pieces belong in `src/components/ui`. Feature-specific pieces stay in the relevant dashboard or auth folder.
  3. Prefer typed props and existing types from `src/types` over `any`. If a type is missing, add a small domain type in the nearest appropriate type file before changing the component.
  4. Keep state in the nearest owner that needs it. A page or hook should own shared workflow state; a presentational component should receive data and callbacks through props.
  5. Preserve existing public prop contracts unless the parent and all usages are updated together.
  6. Use existing shared components and utilities before creating new ones: `Card`, `Button`, `IconButton`, `Input`, `SearchInput`, `Badge`, `cn`, and the constants in `src/constants`.
  7. Do not replace real interactions with `console.log` or static markup when implementing a requested workflow. Keep mock data behind the same prop or hook boundary that an API can later use.
  8. After an edit, run the narrowest useful check first, then run `npm run build` for TypeScript and production integration validation.

  ## Shared UI API

  ### `Card`

  File: `src/components/ui/Card.tsx`

  ```tsx
  <Card className="p-6">
    {children}
  </Card>
  ```

  `Card` renders a semantic `<section>` and automatically applies `ui.card` from `src/constants/ui.ts`. Pass only additional layout or feature-specific classes through `className`.

  ### `Button`

  File: `src/components/ui/Button.tsx`

  ```tsx
  <Button onClick={handleSubmit}>Continue</Button>
  <Button variant="secondary">Cancel</Button>
  ```

  Supported variants are `primary`, `secondary`, and `icon`. Native button props such as `disabled`, `type`, and `onClick` are forwarded.

  ### `IconButton`

  File: `src/components/ui/IconButton.tsx`

  ```tsx
  <IconButton
    size="sm"
    aria-label="Increase quantity"
    onClick={handleIncrease}
  >
    <Plus size={16} />
  </IconButton>
  ```

  Supported variants are `default` and `primary`; supported sizes are `sm` and `md`. Icon-only controls must have an accessible `aria-label` when the icon does not have visible text.

  ### Styling Constants

  - `src/constants/ui.ts`: reusable card, typography, form, button, badge, and quantity classes.
  - `src/constants/layout.ts`: page spacing and responsive grid classes.
  - `src/constants/colors.ts`: status color class mappings.
  - `src/styles/design.ts`: semantic design tokens used by the project.
  - `src/lib/cn.ts`: combines conditional class names and Tailwind classes.

  The project uses the `font-cormorant` typography style and a green primary brand color. Follow the existing visual language and responsive Tailwind patterns. Avoid introducing a second button/card system or unrelated color tokens.

  ## Create Order Flow

  The main create-order workflow is under `src/components/venueDashboard/CreateOrder` and `src/pages/venueDashboard/CreateOrderPage.tsx`.

  Typical data flow:

  ```text
  CreateOrderPage
    -> useCreateOrder()
       -> search, category, products, selected, updateQuantity()
    -> CategorySidebar
    -> ProductGrid
    -> CompareProducts
    -> OrderSummary
  ```

  `useCreateOrder` currently owns:

  - `search` and `setSearch`
  - `category` and `setCategory`
  - filtered `products`
  - selected product records in `selected`
  - `updateQuantity(productId, variantId, quantity)`

  Do not create a second search/category state inside a child component. Use the hook in the page-level owner and pass controlled values and callbacks down.

  ## CurrentOrder Contract

  File: `src/components/venueDashboard/CreateOrder/SearchProduct/CurrentOrder.tsx`

  The component currently reads `mockCurrentOrder` and displays rows shaped like:

  ```ts
  {
    product: {
      id: string;
      name: string;
      unit: string;
      price: number;
      // additional product fields may exist in mock data
    };
    quantity: number;
  }
  ```

  Its props are:

  ```ts
  interface Props {
    onIncrease?: (id: string) => void;
    onDecrease?: (id: string) => void;
    onCompare?: () => void;
  }
  ```

  Important behavior:

  - When `onIncrease` or `onDecrease` is supplied, the parent owns quantity changes and the callback receives only `product.id`.
  - When those callbacks are absent, the component updates its own local order state.
  - Decreasing quantity to zero removes the row.
  - `onCompare` is called by the `Compare Suppliers` button.
  - The component should remain responsive: use a full-width card, horizontal overflow for the table, and a stable minimum table width on small screens.
  - Empty orders should show an empty state and disable the compare action.

  If the component is migrated to `useCreateOrder`, first define how the current order maps to `SelectedProduct` and variants. Do not silently mix the current `{ product, quantity }` mock shape with `{ productId, variantId, quantity }` selected records.

  ## Domain Types And Mock Data

  Important type files:

  - `src/types/createOrder.ts`: `Product`, `ProductVariant`, `SelectedProduct`, `OrderSummary`, `CompareProduct`, `SummaryItem`, and `CreateOrderStep`.
  - `src/types/order.ts`: order records and order status contracts.

  Important mock data files:

  - `src/data/mockDataProducts.ts`: product catalogue data.
  - `src/data/mockCategories.ts`: create-order category data.
  - `src/data/mockCurrentOrder.ts`: current order rows.
  - `src/data/mockCompare.ts`: supplier comparison data.
  - `src/data/mockSummary.ts`: order summary data.
  - `src/data/mockOrders.ts`: venue order list data.

  Known repository issues to check before changing related code:

  - `useCreateOrder.ts` imports `../data/mockProducts`, while the visible product mock file is `mockDataProducts.ts`. Verify the import before building.
  - Some product and grid components still use `any`; prefer gradual typing when touching them.
  - The declared `Product` type requires `image` and `variants`, but some mock product data may not contain both fields. Align the type and data contract deliberately instead of using unsafe casts.
  - Category identifiers must remain consistent between `useCreateOrder`, `mockCategories`, and product data. Do not add a new casing or ID format casually.
  - `mockCurrentOrder` is currently typed as `any`; add a dedicated row type if the component is being refactored.

  ## AI Prompt Template

  Paste this context together with the target component and the requested behavior:

  ```text
  You are modifying a Vite React TypeScript frontend in the Veneta repository.

  Before editing:
  1. Read the target component, its parent page, the nearest sibling implementation, and the relevant type/data files.
  2. Identify the existing prop contract and whether state is controlled by the parent or local to the component.
  3. Reuse Card, Button, IconButton, Input, SearchInput, cn(), and constants/ui.ts where applicable.

  Implementation rules:
  - Keep the change scoped to the requested feature.
  - Use TypeScript types instead of any for new or modified code.
  - Preserve existing behavior, callbacks, accessibility, responsive layout, and styling conventions.
  - Do not invent a new state model when an existing hook owns the data.
  - Do not use console.log as a final implementation.
  - If a repository inconsistency blocks the change, fix the smallest root cause and explain it.

  After editing:
  1. Run the narrowest relevant validation.
  2. Run npm run build.
  3. Report changed files, behavior, and any remaining unrelated errors.

  Requested change:
  [Describe the exact component behavior and acceptance criteria here.]
  ```

  ## Verification Checklist

  Before considering a component change complete, verify:

  - `npm run lint` passes or existing unrelated lint errors are identified.
  - `npm run build` passes.
  - The component works with empty, loading, and normal data states where applicable.
  - Buttons have the correct `type`, disabled behavior, and accessible labels.
  - Quantity and selection updates do not create duplicate records or negative quantities.
  - The layout remains usable on narrow screens.
  - Parent callbacks and existing route behavior still work.

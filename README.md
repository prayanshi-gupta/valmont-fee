# VALMONT — Smart Mall Simulator (Evaluation III)

A React.js Smart Mall Operating Platform connecting customers, flagship stores, dining venues, tenant applicants, and mall administration in one cohesive web application.

## Run Locally

```bash
npm install
npm run dev
```

## Run Tests & Build

```bash
npm test
npm run build
```

## Demo Accounts

| Role     | Email                 | Password |
|----------|-----------------------|----------|
| Customer | customer@valmont.com  | anything |
| Admin    | admin@valmont.com     | anything |
| Tenant   | aurelia@valmont.com   | anything |

New customers can register at `/register`.

## Key Features

- **Midnight Navy & Champagne Gold Theme**: Unified luxury design with light/dark mode toggle (`ThemeContext`) and custom local mall assets.
- **Store Directory & Offers**: Search and filter mall stores and save promotional offers (`SavedContext`).
- **Restaurant Directory with Pop-Up Menus**: Clicking any restaurant opens a pop-up menu modal displaying that restaurant's menu categories and prices (discovery only, no ordering system).
- **Static Mall Map**: `/customer/map` displays the Valmont Galleria floor plan image and level guide.
- **Lost & Found & Tenant Applications**: Controlled forms using plain JavaScript validation (`src/utils/validation.js`, no regex).
- **Performance Optimizations**: `React.lazy()` + `Suspense` route code splitting, `React.memo()` on cards, `useMemo`, and `useRef`.
- **Automated Testing**: Unit and UI tests using Jest, React Testing Library, and `@testing-library/user-event`.

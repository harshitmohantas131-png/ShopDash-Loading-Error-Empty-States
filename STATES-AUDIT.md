# STATES-AUDIT.md — ShopDash State Gaps & Implementation Plan

This document identifies the gaps in ShopDash's loading, error, and empty states, plans the state components, and outlines the implementation checklist.

---

## Move 1: Identify the Gaps

### 1. Dashboard Overview Screen
- **What does the user see while data is loading?**
  The user sees a blank screen under the heading "Overview Dashboard". The layout structure (the grid cards and chart placeholder) renders but the stat values themselves are missing, resulting in blank space and a visual jump once loaded.
- **What does the user see if the API call fails?**
  The screen remains blank in the stats section. The statistics do not render at all, and no error message is displayed to the user.
- **What does the user see if the API returns empty/null?**
  The stats grid contains only empty space or fails to render, leaving the user with an incomplete interface.

### 2. Recent Orders Screen
- **What does the user see while data is loading?**
  The screen is completely blank below the header "Recent Orders" and "Export Report" button.
- **What does the user see if the API call fails?**
  The page displays a blank container. There is no message explaining the error or how to recover.
- **What does the user see if the API returns an empty array?**
  A blank white container is shown below the header, leaving the user wondering if the system is still loading or broken.

### 3. Product Inventory Screen
- **What does the user see while data is loading?**
  A blank white space below the header "Product Inventory" and control buttons.
- **What does the user see if the API call fails?**
  The inventory grid remains empty with no user feedback.
- **What does the user see if the API returns an empty array?**
  The screen shows a blank layout with no visual indication that the catalog is empty.

### 4. Customer List Screen
- **What does the user see while data is loading?**
  The table header "Customer, Order History, Total Value, Details" renders, but the body below it is a blank white container.
- **What does the user see if the API call fails?**
  The table is empty, and there is no error notification.
- **What does the user see if the API returns an empty array?**
  An empty table structure is rendered, with no indication that no customers exist.

---

## Move 2: Document Missing States

| Screen | Loading State Missing? | Error State Missing? | Empty State Missing? |
| :--- | :---: | :---: | :---: |
| **Dashboard Overview** | Yes | Yes | Yes |
| **Manage Orders** | Yes | Yes | Yes |
| **Inventory Hub** | Yes | Yes | Yes |
| **Customer List** | Yes | Yes | Yes |

---

## Move 3: Plan Loading State

### Decision: Skeleton vs. Spinner
- **Decision**: Skeletons will be used for list/grid items (Orders, Products, Customers) and the Dashboard stats grid, whereas a spinner will be used as a fallback or for individual visual sections where a structural layout skeleton is less applicable.
- **Reasoning**: Skeleton screens mimic the exact shape and layout of the loading content, reducing cognitive strain and providing a perceived performance boost with smoother visual transitions compared to generic spinners.

### Orders Skeleton Plan
We will design a skeleton structure mirroring `OrderCard.jsx`. It will render 4 skeleton items inside a grid:
- **Container Class**: `bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex justify-between items-center animate-pulse`
- **Left Side elements (ID & Customer)**:
  - ID block: `h-4 bg-gray-200 rounded w-24 mb-2`
  - Customer block: `h-3 bg-gray-200 rounded w-32`
- **Right Side elements (Price & Status)**:
  - Price block: `h-5 bg-gray-200 rounded w-16 mb-2`
  - Status badge: `h-5 bg-gray-200 rounded-full w-20`
- **Tailwind utilities used**: `animate-pulse`, `bg-gray-200`, `rounded`, `rounded-full`, `w-X`, `h-X`.

---

## Move 4: Plan Error State

Every error state must show a clear icon, a specific copy answering what went wrong and how to fix it, and a visible retry button.

| Screen | Error Copy (What went wrong + What to do) | Action Button |
| :--- | :--- | :--- |
| **Dashboard Overview** | "We couldn't load your overview metrics. Please check your network connection and try again." | `Retry Load` |
| **Manage Orders** | "We couldn't fetch your recent orders. Make sure you are online or try reloading the page." | `Retry Orders` |
| **Inventory Hub** | "We failed to load the product database. The database server may be temporarily down." | `Retry Fetch` |
| **Customer List** | "Authentication or server timeout occurred while loading customers. Please retry." | `Retry Load` |

---

## Move 5: Plan Empty State

Each screen will have a customized message tailored to whether it's a first-time setup or a lack of results, along with a helpful call-to-action (CTA).

| Screen | Empty State Title | Empty State Message | CTA Button Label |
| :--- | :--- | :--- | :--- |
| **Dashboard Overview** | "No Activity Data Yet" | "There is no metrics history recorded for this dashboard period." | `Refresh metrics` |
| **Manage Orders** | "No Orders Found" | "You haven't received any customer orders yet. They will appear here once placed." | `Create Manual Order` |
| **Inventory Hub** | "Your Catalog is Empty" | "Get started by adding your first product to the inventory database." | `Add Product` |
| **Customer List** | "No Registered Customers" | "No customer profiles exist in your database yet. Add a new customer to get started." | `Add Customer` |

// Created by Harshit Mohanta
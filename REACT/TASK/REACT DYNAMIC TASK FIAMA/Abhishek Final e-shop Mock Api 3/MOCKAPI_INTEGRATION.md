# MockAPI integration

## Required hosted resources

This project uses the two existing resources in the configured MockAPI project. No additional resource is required.

- `GET/POST/PATCH/DELETE /users`: registration, login lookup, profile/password updates, and account deletion. MockAPI's generated `id` is the actual user ID used by the app.
- `GET/POST/PATCH /myaccountdata`: one account-data record per user. `userId` references the corresponding `/users` ID. Cart, wishlist, compare, addresses, orders, downloads, and payment history are stored in this record.

The app writes the configured field names `wishList` and `paymentHistory`. Legacy lowercase values are accepted when reading older records, but new writes use the configured casing.

## Orders

There is no separate `/orders` resource. Orders are nested in `myaccountdata.orders`. Each order receives an application-generated unique `ORD-...` identifier; it is not a MockAPI record ID. Payment entries are nested in `myaccountdata.paymentHistory` and reference the order identifier.

## Product catalogue

Products and categories are read from DummyJSON by default. Override them with `VITE_PRODUCTS_API` and `VITE_CATEGORIES_API`. A failed catalogue request is surfaced as an API error; fabricated fallback catalogue items are not inserted.

## Environment

A working `.env` file is included with the configured MockAPI base URL and DummyJSON catalogue endpoints. If you use a different MockAPI project, change `VITE_MOCK_API_URL` to its base URL. The value must end at `/api/v1`; do not append a resource path. `.env.example` is included as a reference copy.

## Persistence and Redux

Redux Toolkit holds the active in-memory application state. Cart, wishlist, and compare changes are synchronized to the signed-in user's `myaccountdata` record. Orders are fetched from and written to that same record. The browser's localStorage is used only to retain the signed-in session user between reloads; it is not the source of truth for shopping data or orders.

## Important security note

This is a front-end demonstration integration. Password hashing in a browser is not equivalent to server-side authentication, and public MockAPI resources are not a production authentication or payment system. Do not store real payment-card details or production credentials in this demo.

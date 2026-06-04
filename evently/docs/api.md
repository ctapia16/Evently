# API

Evently uses Supabase generated APIs plus Edge Functions.

## `generate-event-plan`

`POST /functions/v1/generate-event-plan`

Request:

```json
{
  "eventType": "Beach wedding",
  "eventDate": "2026-12-12",
  "guestCount": 80,
  "location": "Tulum, Quintana Roo",
  "budget": 18000,
  "preferences": "Elegant tropical dinner with live music"
}
```

Response:

```json
{
  "summary": "string",
  "budgetAllocation": [{ "item": "Venue", "amount": 4200, "note": "string" }],
  "checklist": ["string"],
  "timeline": [{ "time": "4:00 PM", "task": "Guest arrival" }],
  "recommendedProviders": ["string"]
}
```

## `recommend-providers`

`POST /functions/v1/recommend-providers`

Request:

```json
{
  "category": "Venues",
  "location": "Tulum",
  "limit": 6
}
```

## Booking Functions

Each booking function accepts `{ "bookingId": "uuid" }`. `booking-rejected` also accepts `reason`.

- `booking-created`: notifies the provider.
- `booking-accepted`: marks accepted and notifies the client.
- `booking-rejected`: marks rejected and notifies the client.
- `booking-completed`: marks completed and asks the client for a review.

## `provider-verification`

Request:

```json
{
  "providerId": "uuid",
  "verified": true
}
```

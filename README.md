# RegiPaw — Cebu City DVMF Staff Portal

Proposed QR-enabled online pet registration and information retrieval system for authorized Cebu City Department of Veterinary Medicine and Fisheries (DVMF) personnel, aligned with the CIT-U CCS-DIT specification (`RegiPaw.xlsx`).

## Run locally

Requires Node.js 22.5+ (uses built-in `node:sqlite`).

```powershell
npm install
npm run dev
```

Open `http://127.0.0.1:5173`. Records and generated QR codes persist locally in `data/regipaw.sqlite`.

## Implemented Modules & Use Cases (`RegiPaw.xlsx`)

1. **Pet Registration (`UC-01` / `AD-01`)**
   - Supports **New Owner** and **Existing Owner** (multi-pet association) modes.
   - Displays provisional registration categories and fees (`New registration`: `₱150.00`, `Renewal`: `₱100.00`) and payment status (`Unpaid` / `Paid`) without collecting payments.
   - Generates a unique `RP-YYYY-######` registration number and scannable QR code (`Active` status), with retry support if QR generation fails (`Pending` / `Failed`).
2. **Pet Records (`UC-02` / `AD-02`)**
   - Centralized search by pet name, owner name, mobile number, breed, or `RP-YYYY-######` registration ID.
   - **Multi-Pet Owner View** (`Owner.getPets()`) displaying an owner's profile and all associated pets, with one-click registration of additional pets under that owner.
   - View and update pet details, owner contact info, registration type/fee, registration status (`Active` / `Pending verification`), and payment status (`Unpaid` / `Paid`).
3. **QR Scanner (`UC-03` / `AD-03`)**
   - Live device camera QR scanning (`jsQR`), QR image file upload, manual `RP-YYYY-######` lookup, and unavailable/unlinked QR exception handling (`Test unavailable code`).

## Scope & Provisional Rules

Payment processing/gateways, public pet-owner self-service accounts, account administration, and analytics reports are outside the established scope. Field requirements, registration categories, fees, and privacy/access rules remain subject to official DVMF confirmation.

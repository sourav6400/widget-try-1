# Zoho CRM Attachment Widget

React widget for inspecting and deleting attachments that belong to a Zoho CRM record. The UI is designed for the Zoho Widget runtime and relies on the Zoho CRM Embedded App SDK that Zoho injects at runtime (`window.ZOHO`).

## Getting Started

1. Ensure the widget is loaded inside Zoho CRM so the SDK is available and authorized.
2. Install dependencies with Bun:

```bash
bun install
```

3. Build the widget bundle before uploading it to Zoho CRM:

```bash
bun run build
```

The generated assets will be placed in `dist/`.

## How It Works

- `src/lib/zoho.ts` wraps the SDK calls for fetching related attachments and deleting them.
- `src/App.tsx` provides the UI, including module/record selection and per-attachment delete actions.
- `src/types/zoho.d.ts` contains the minimal ambient types used by the widget.

## Environment Notes

- The Zoho CRM widget container must expose `window.ZOHO`.
- When testing locally, mock this object or sideload the SDK script from Zoho.
- All package management commands should be run with Bun, as configured in `package.json`.

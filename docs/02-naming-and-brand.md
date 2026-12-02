# 02 · Naming and Brand

## Name: **AbKya**

From *"Ab kya?"* ("What now?"), the question every student hears after Class 10 and 12. Final as of 1 December 2026.

| Where | Form |
|---|---|
| Logo, headings, text | **AbKya** (capital A and K) |
| Logo tagline | 10th · 12th ke baad ka har raasta |
| Website headline | Everyone's asking "What next?" — Find your own path after 10th & 12th with AbKya |

Internal names (database, login cookie, request header, package name) still use `abkyakarun`. Students never see them.

**Still to do:** `abkya.in`, `.co.in` and `.com` were already registered when checked on 1 December 2026, while `abkyakarun.in` was free. Check trademark class 41 at ipindia.gov.in and the Instagram handle.

## Logo: the question is a road

A question mark drawn as a road with dashed lane markings, ending at a glowing chartreuse destination. "Ab" is italic in the accent colour, "Kya" is bold.

Files are in [brand/abkya/](brand/abkya/):

| File | Use |
|---|---|
| `abkya-logo-horizontal-dark.svg` / `-light.svg` | Primary logo with tagline |
| `abkya-logo-compact-dark.svg` / `-light.svg` | Without tagline |
| `abkya-submark-dark.svg` / `-light.svg` | App icon, profile photo |
| `abkya-submark-mono-black.svg` / `-mono-white.svg` | One-colour print, on photos |
| `favicon.svg` / `favicon-light.svg` | Browser tab (night / day theme) |

In the website the logo is `apps/web/src/components/brand/Logo.tsx`; icons are in `apps/web/public/`.
The wordmark uses Georgia. Phones without Georgia show a similar serif; convert the text to outlines before printing.

Other folders in `brand/` are earlier drafts.

## Brand voice

Talk like a senior who has been through it: honest, warm, direct. Short sentences, numbers instead of praise, no sales language. Writing rules are in [05-content-and-data.md §6](05-content-and-data.md#6-writing-style-guide).

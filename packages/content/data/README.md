# Career data

All information shown on the website comes from the files in this folder.

| Folder | What is inside | How it is grouped |
|---|---|---|
| `streams/` | The 6 streams after Class 10 | one file each |
| `categories/` | Degree fields (Law, Medical, Design ...) | one file each |
| `degrees/<category>.yaml` | All degrees of one field | one list per category, e.g. `degrees/law.yaml` |
| `diplomas/after-10th/<field>.yaml`, `diplomas/after-12th/<field>.yaml` | Diplomas and ITI | one list per level and field |
| `exams/<field>/` | Entrance exams | engineering, medical, law, defence, university, design-architecture, commerce-management |
| `colleges/` | Top colleges per field (government and private) | one file per ranking; add `fees`, `placement`, `hostel`, `attendance`, `website` to a college after checking it |
| `switch-rules/` | "Can I change my stream?" rules | one file each |

A degree shows a college list when it has `collegeList: engineering` (or another list name).
A diploma shows lateral entry options listed under its `lateralEntry:` field.

## Add something new

```powershell
npm run content:new -- degree law bcom-llb-hons
npm run content:new -- diploma after-12th design-fashion dip-print
```

Fill in the new entry, then check it:

```powershell
npm run content:check
```

In a list file every course starts with `- slug:`, and the lines below it are indented by two spaces.
Streams, categories, exams, colleges and switch rules are still one item per file, named after `slug`. Mark `status: published` only after a second person has checked every fact
against an official source, and fill in `lastVerified` and `verifiedBy`.

## Specialisations and ordering

- `specialisations` (name and description) on a degree or diploma lists the directions a student can move into. It is shown on the detail page and is searchable.
- The order of fields and courses for each stream is set in `apps/web/src/features/explore/relevance.ts`.

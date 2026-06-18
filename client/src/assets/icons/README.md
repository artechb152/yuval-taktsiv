# Custom hero icons go here

Drop your character and company icons into this folder. The game auto-detects
them and uses them in place of the emoji — no code changes needed. Until a file
exists for a given slot, the original emoji is shown as a fallback, so nothing
ever looks broken.

## Format
- **SVG** (preferred) or **PNG** (export @2x, ideally square, transparent).
- Square artwork looks best (rendered ~56px on cards, larger in popups).

## Exact filenames

### Characters (`char-<key>.svg`)
| File | Character | Current emoji |
|------|-----------|---------------|
| `char-teenager-pocket-money.svg` | Teen on Pocket Money | 🧒 |
| `char-freelancer.svg` | The Freelancer | 💻 |
| `char-saving-for-trip.svg` | Saving for a Trip | 🎒 |
| `char-intern.svg` | The Intern | ☕ |
| `char-student.svg` | The Student | 🎓 |
| `char-young-family-4.svg` | Young Family of 4 | 👨‍👩‍👧‍👦 |
| `char-couple-before-moving.svg` | Couple Before Moving | 📦 |
| `char-minus-in-bank.svg` | In the Red | 📉 |

### Companies (`company-<key>.svg`)
| File | Company | Current emoji |
|------|---------|---------------|
| `company-safebyte.svg` | SafeByte Industries | 🛡️ |
| `company-lunamoon.svg` | LunaMoon Rockets | 🚀 |
| `company-greengro.svg` | GreenGro Organics | 🥦 |
| `company-chainlinkz.svg` | ChainLinkz | 🪙 |
| `company-medirex.svg` | MediRex Pharma | 💊 |

A visual reference sheet of every current emoji (and these exact filenames)
lives in `client/icon-reference/` — open `index.html` in a browser.

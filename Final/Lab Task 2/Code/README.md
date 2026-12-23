# AIUB Transport Pass Application

A simple, responsive web application for AIUB students to apply for a monthly bus pass. The project was developed as **Lab Task 03** using Next.js, TypeScript, and Tailwind CSS v4.

## Home Screen Screenshot

![AIUB Transport Pass home screen](assets/ss01_fresh.png)

> The screenshot above shows the application header and page introduction. Add the complete fresh-form screenshot as `screenshots/ss01_fresh.png` when you capture it.

## About the Project

The AIUB Transport Pass Application allows students to submit their transport-pass details through a browser-based form. It checks the entered information, displays field-specific validation messages, and shows a confirmation card after a valid application is submitted.

This is a frontend lab project. It does not connect to a backend or store applications in a database.

## Features

- Student transport-pass application form.
- Responsive layout: two columns on larger screens and one column on mobile.
- Field validation for name, student ID, AIUB email, mobile number, route, pickup slot, months, password, confirm password, and terms.
- Validation messages appear after a field is touched.
- Live validation updates after the user starts interacting with a field.
- Red styling for invalid fields and green styling for valid touched fields.
- Password strength indicator with weak, medium, and strong states.
- Apply button remains disabled until all fields are valid.
- Error count displayed when fields need attention.
- Confirmation card after successful submission.
- Fare calculation at **1,500 Tk per month**.
- Apply Again button to reset the form.

## Technologies Used

- [Next.js](https://nextjs.org/) — React framework and App Router.
- [React](https://react.dev/) — UI and component state.
- [TypeScript](https://www.typescriptlang.org/) — typed JavaScript.
- [Tailwind CSS v4](https://tailwindcss.com/) — utility-first styling.
- [pnpm](https://pnpm.io/) — package manager.

## Requirements

Install the following before running the project:

- Node.js (LTS version recommended).
- pnpm.
- A code editor such as Visual Studio Code.

Check your installed versions:

```bash
node -v
pnpm -v
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd <your-project-folder>
```

### 2. Install project dependencies

If the project already contains `package.json` and `pnpm-lock.yaml`, install its dependencies with:

```bash
pnpm install
```

### 3. Install Tailwind CSS v4 (if it is not already installed)

```bash
pnpm add tailwindcss @tailwindcss/postcss postcss
```

### 4. Configure PostCSS

Create `postcss.config.mjs` in the project root:

```javascript
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

### 5. Import Tailwind CSS

The first line of `src/app/globals.css` should be:

```css
@import "tailwindcss";
```

Make sure `src/app/layout.tsx` imports the stylesheet:

```tsx
import "./globals.css";
```

### 6. Start the development server

```bash
pnpm dev
```

Open the application at:

- Home page: [http://localhost:3000](http://localhost:3000)
- Transport application: [http://localhost:3000/transport](http://localhost:3000/transport)

## Project Structure

```text
src/
└── app/
    ├── globals.css
    ├── layout.tsx
    ├── page.tsx
    └── transport/
        ├── page.tsx
        ├── validate.ts
        └── components/
            ├── FormField.tsx
            ├── StrengthMeter.tsx
            └── PassCard.tsx

postcss.config.mjs
```

## Form Validation Rules

| Field | Validation rule |
|---|---|
| Full Name | At least 3 characters; letters and spaces only |
| Student ID | Format: `XX-XXXXX-X`, for example `23-51234-1` |
| AIUB Email | Must end with `@student.aiub.edu` |
| Mobile | 11 digits and starts with 013–019 |
| Route | Must select one of the available routes |
| Pickup Slot | Must select a pickup time |
| Months | Whole number from 1 to 6 |
| Password | At least 8 characters, one uppercase letter, and one digit |
| Confirm Password | Must match the password |
| Terms | Must be accepted |

## Transport Fare

The monthly transport fare is **1,500 Tk**.

```text
Total fare = Number of months × 1,500 Tk
```

For example, selecting 2 months results in a total fare of **3,000 Tk**.

## Testing

Test the following cases before submission:

1. Open the page without entering data: no field errors should appear and Apply should be disabled.
2. Enter an invalid student ID such as `2351234`, then leave the field.
3. Test `rahim@gmail.com` and `rahim@student.aiub.edu`.
4. Test mobile number `01234567890`.
5. Check password strength using `abc`, `abcdefgh1`, and `Abcdefgh1`.
6. Complete all fields correctly and submit the form.
7. Confirm that the PassCard displays the correct details and total fare.
8. Test the layout at a viewport width of **375px**.

## Screenshots

Save the lab-task screenshots in a `screenshots/` folder using these filenames:

| Screenshot | Filename |
|---|---|
| Fresh page | `ss01_fresh.png` |
| Invalid Student ID | `ss02_id_error.png` |
| Email validation | `ss03_email.png` |
| Password strength states | `ss04_strength.png` |
| Error count | `ss05_count.png` |
| Successful PassCard | `ss06_passcard.png` |
| Mobile view (375px) | `ss07_phone.png` |
| VS Code showing `validate.ts` | `ss08_code.png` |

## Notes

- This project uses Tailwind CSS utility classes for styling.
- No validation library is used; validation is implemented in `validate.ts`.
- Applications are held in React component state only. They are not saved to a server or database.
- Do not commit `node_modules/` or `.next/` to GitHub.

---

**Lab Task:** Lab Task 03  
**Project:** AIUB Transport Pass Application

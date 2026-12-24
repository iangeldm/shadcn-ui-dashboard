<div align="center">

# shadcn/ui Dashboard

### A gallery of shadcn/ui components inside a dashboard

[![CI](https://github.com/iangeldm/shadcn-ui-dashboard/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/iangeldm/shadcn-ui-dashboard/actions/workflows/ci.yml)
[![Version](https://img.shields.io/badge/version-0.2.0-10B981)](CHANGELOG.md)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/license-MIT-000000)](LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-iangeldm-FFDD00?logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/iangeldm)

[**Visit the site**](https://shadcn-ui-dashboard.vercel.app) &nbsp;•&nbsp;
[**Getting started**](#getting-started) &nbsp;•&nbsp;
[**Changelog**](CHANGELOG.md) &nbsp;•&nbsp;
[**Contributing**](CONTRIBUTING.md) &nbsp;•&nbsp;
[**Support**](#support-the-project)

<!-- Preview image: add it here, 880 px wide -->

</div>

---

## What it is

A practice project that puts the [shadcn/ui](https://ui.shadcn.com/) components to
work inside a dashboard, with one page per component: from the button to a data
table with sorting, filters and pagination.

- **One route per component** under `/dashboard`: accordion, alert, calendar, carousel, combobox, command, form, sheet, tabs, toast and more.
- **Data table** of payments with [TanStack Table](https://tanstack.com/table), in `src/features/payments/`.
- **Validated form** with React Hook Form and Zod.

## Stack

[Next.js](https://nextjs.org/) with the App Router,
[React](https://react.dev/) and [TypeScript](https://www.typescriptlang.org/).
The components are [shadcn/ui](https://ui.shadcn.com/) over
[Radix UI](https://www.radix-ui.com/), styled with
[Tailwind CSS](https://tailwindcss.com/).

## Getting started

Requirements:

- **Node.js** 26.13.0 or later (the version is in `.nvmrc`)
- **pnpm** 12.30.1 (set in `packageManager`; don't use npm or yarn)

```bash
git clone https://github.com/iangeldm/shadcn-ui-dashboard.git
cd shadcn-ui-dashboard
pnpm install
pnpm dev
```

| Command               | What it does                                  |
| --------------------- | --------------------------------------------- |
| `pnpm dev`            | Development server on `http://localhost:3000` |
| `pnpm build`          | Production build                              |
| `pnpm start`          | Serve the production build                    |
| `pnpm check`          | Type check                                    |
| `pnpm lint`           | Lint                                          |
| `pnpm eslint`         | Lint                                          |
| `pnpm eslint:fix`     | Lint and fix                                  |
| `pnpm prettier`       | Format the code                               |
| `pnpm prettier:check` | Check the formatting without writing          |

## Structure

```text
src/
├── app/dashboard/       one folder per component
├── components/ui/       shadcn/ui components
├── config/site.ts       identity and SEO
└── features/payments/   data, columns and table of the example
```

## Documentation

| Document                             | Contents                                           |
| ------------------------------------ | -------------------------------------------------- |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | How to contribute: bugs, branches, commits and PRs |
| [`SECURITY.md`](SECURITY.md)         | How to report a vulnerability privately            |
| [`CHANGELOG.md`](CHANGELOG.md)       | History of changes                                 |

## Support the project

If shadcn/ui Dashboard is useful to you, you can buy me a coffee or give the repo a star ⭐.

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-Support%20shadcn%2Fui%20Dashboard-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/iangeldm)

## License

Code released under the [MIT](LICENSE) license. You can use, copy, modify and
distribute it for anything you like, on one condition: keep the copyright notice.

## Author

**Angel De La Torre**

- GitHub: [@iangeldm](https://github.com/iangeldm)
- LinkedIn: [@iangeldm](https://www.linkedin.com/in/iangeldm)
- X: [@iangeldm](https://x.com/iangeldm)
- Website: [angeldm.dev](https://angeldm.dev)

---

<div align="center">

If anything in this repo helped you, leave a star ⭐

A project by [Angel DM](https://angeldm.dev)

</div>

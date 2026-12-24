# Contributing to shadcn/ui Dashboard

Thanks for your interest in contributing to this project! 🎉

## 🚀 Ways to contribute

### 🐛 Report bugs

- Use the [Issues tab](https://github.com/iangeldm/shadcn-ui-dashboard/issues) with the **Bug report** template
- Describe the problem and include the steps to reproduce it
- **Never** include keys, passwords or personal data in an issue

### 💡 Suggest improvements

- Open an issue with the **Feature request** template
- Explain what problem it solves and why it would be useful

### 🔐 Vulnerabilities

Don't report them in a public issue: follow [SECURITY.md](SECURITY.md).

### 🛠️ Contribute code

1. **Fork** the repository and clone your fork
2. **Create** a branch (`git checkout -b feat/my-feature`)
3. **Make** your changes
4. **Check** them with `pnpm check`, `pnpm eslint`, `pnpm prettier:check` and `pnpm build`
5. **Commit** following [Conventional Commits](#-commit-structure)
6. **Open** a Pull Request against `main`

## 📋 Development environment

The requirements and the installation steps are in the
[README](README.md#getting-started).

## 🎨 Code standards

- **TypeScript** in strict mode
- **ESLint** and **Prettier** decide the style: run `pnpm prettier` before you commit

## 📝 Commit structure

```
type(scope): description
```

- `feat`: new feature
- `fix`: bug fix
- `docs`: documentation
- `style`: formatting
- `refactor`: refactoring
- `perf`: performance improvement
- `test`: tests
- `chore`: dependencies, configuration, CI

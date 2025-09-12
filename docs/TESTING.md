# Testing Guide

This guide explains how to run, write, and expand tests for this project.

## Test Frameworks
- Unit/Integration tests: [Vitest](https://vitest.dev/) (recommended for Vite projects)
- UI testing (optional): [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)

## 1. Running Tests
Ensure dependencies are installed:
```
pnpm install
```
Run tests (replace with actual command if different):
```
pnpm test
```
Or using Vitest:
```
pnpm vitest
```

## 2. Writing Tests
- Place your test files beside source files: `src/components/Button.test.tsx`, etc.
- Use `.test.ts(x)` or `.spec.ts(x)` naming for files.

Example (using Vitest and React Testing Library):
```ts
import { render, screen } from '@testing-library/react';
import Button from './Button';

test('renders Button', () => {
  render(<Button label="Click me" />);
  expect(screen.getByText('Click me')).toBeInTheDocument();
});
```

## 3. Expanding Test Coverage
- Add tests for reducers/hooks/utility functions.
- Write integration tests for complex UI flows.
- For mocking APIs, consider `msw` (Mock Service Worker).

## 4. Linting
Run ESLint checks with:
```
pnpm lint
```

---

For further setup (CI, coverage reports, etc.), customize as needed in your project.

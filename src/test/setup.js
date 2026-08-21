import '@testing-library/jest-dom/vitest';

/** Reset browser storage between isolated component and utility tests. */
afterEach(() => window.localStorage.clear());

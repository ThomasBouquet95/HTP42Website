# Client logos

Drop the real assets here, then point at them from `src/content/site.ts`:

```ts
export const clients: Client[] = [
  { name: "Novartis", logo: "/logos/novartis.svg" },
  ...
];
```

SVG is preferred. The row sits on the dark hero and renders each logo in white
at a fixed height (24px, 28px above the md breakpoint), letting the width
follow, so supply single colour assets trimmed to the wordmark.

Any client without a `logo` path falls back to its name set in type.

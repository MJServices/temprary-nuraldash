# Setup Instructions

## Required Dependencies

To complete the shadcn/ui setup, run:

```bash
npm install class-variance-authority clsx tailwind-merge @radix-ui/react-slot
```

These packages are required for the shadcn/ui components to work properly:
- `class-variance-authority` - For component variants
- `clsx` - For conditional className joining
- `tailwind-merge` - For merging Tailwind classes
- `@radix-ui/react-slot` - For the Button component's asChild prop

## After Installation

Once dependencies are installed, you can:

1. **Run the dev server:**
   ```bash
   npm run dev
   ```

2. **Add more shadcn/ui components:**
   ```bash
   npx shadcn@latest add [component-name]
   ```

   Popular components to add:
   - `button` (already included)
   - `input`
   - `form`
   - `dialog`
   - `dropdown-menu`
   - `select`
   - `toast`
   - `tabs`

3. **Browse all available components:**
   Visit https://ui.shadcn.com/docs/components

## Project Status

✅ Next.js 16 installed
✅ TypeScript configured
✅ Tailwind CSS configured
✅ shadcn/ui configuration created
✅ Utility functions created
✅ Button and Card components added
⏳ Dependencies need to be installed (see above)

## Troubleshooting

If you encounter network issues with npm, try:
- Using a different network connection
- Clearing npm cache: `npm cache clean --force`
- Using a different registry: `npm config set registry https://registry.npmjs.org/`

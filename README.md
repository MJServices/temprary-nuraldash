# Noral Bond Website Admin

A modern Next.js web application built with TypeScript, Tailwind CSS, and shadcn/ui.

## 🚀 Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible component library

## 📦 Installation

### Complete the Setup

Due to network issues during initial setup, you need to install the shadcn/ui dependencies:

```bash
npm install class-variance-authority clsx tailwind-merge @radix-ui/react-slot
```

### Install Additional Components

Once the dependencies are installed, you can add more shadcn/ui components:

```bash
# Add individual components
npx shadcn@latest add button
npx shadcn@latest add input
npx shadcn@latest add form
npx shadcn@latest add dialog

# Or add multiple at once
npx shadcn@latest add button input form dialog
```

## 🛠️ Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
noral-bond-website-admin/
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── globals.css     # Global styles with Tailwind
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Home page
│   ├── components/
│   │   └── ui/             # shadcn/ui components
│   │       ├── button.tsx
│   │       └── card.tsx
│   └── lib/
│       └── utils.ts        # Utility functions (cn helper)
├── public/                  # Static assets
├── components.json          # shadcn/ui configuration
├── tailwind.config.ts       # Tailwind configuration
└── tsconfig.json           # TypeScript configuration
```

## 🎨 Available Components

Currently configured components:
- **Button** - Versatile button component with multiple variants
- **Card** - Container component for content display

## 🌙 Dark Mode

Dark mode is built-in and configured. To toggle dark mode, add a theme switcher component or use the `dark` class on the `<html>` element.

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## 🔧 Configuration Files

- `components.json` - shadcn/ui configuration
- `tailwind.config.ts` - Tailwind CSS theme and plugins
- `tsconfig.json` - TypeScript compiler options
- `next.config.ts` - Next.js configuration

## 📝 Next Steps

1. Install the required dependencies (see Installation section)
2. Add more shadcn/ui components as needed
3. Customize the theme in `tailwind.config.ts` and `globals.css`
4. Start building your application!

## 🤝 Contributing

This is a starter template. Feel free to modify and extend it according to your needs.

## 📄 License

MIT

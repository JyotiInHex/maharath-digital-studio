import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { ButtonHTMLAttributes } from 'react';
const variants = cva('inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors', {variants:{variant:{default:'bg-brand text-white hover:bg-blue-800',outline:'border border-border bg-white hover:bg-slate-50'}},defaultVariants:{variant:'default'}});
export function Button({asChild,variant,className,...props}:ButtonHTMLAttributes<HTMLButtonElement>&VariantProps<typeof variants>&{asChild?:boolean}) { const Component=asChild?Slot:'button'; return <Component className={twMerge(clsx(variants({variant}),className))} {...props}/>; }

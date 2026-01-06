import * as React from 'react';
import { Text } from 'react-native';
import { cn } from '../../lib/utils';

export function TypographyH1({ className, ...props }: React.ComponentProps<typeof Text>) {
    return (
        <Text
            className={cn(
                'scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl text-slate-900',
                className
            )}
            {...props}
        />
    );
}

export function TypographyH2({ className, ...props }: React.ComponentProps<typeof Text>) {
    return (
        <Text
            className={cn(
                'scroll-m-20 border-b border-slate-200 pb-2 text-3xl font-semibold tracking-tight first:mt-0 text-slate-900',
                className
            )}
            {...props}
        />
    );
}

export function TypographyH3({ className, ...props }: React.ComponentProps<typeof Text>) {
    return (
        <Text
            className={cn(
                'scroll-m-20 text-2xl font-semibold tracking-tight text-slate-900',
                className
            )}
            {...props}
        />
    );
}

export function TypographyP({ className, ...props }: React.ComponentProps<typeof Text>) {
    return (
        <Text
            className={cn('leading-7 [&:not(:first-child)]:mt-6 text-slate-700', className)}
            {...props}
        />
    );
}

export function TypographyLead({ className, ...props }: React.ComponentProps<typeof Text>) {
    return (
        <Text
            className={cn('text-xl text-slate-500', className)}
            {...props}
        />
    );
}

export function TypographySmall({ className, ...props }: React.ComponentProps<typeof Text>) {
    return (
        <Text
            className={cn('text-sm font-medium leading-none text-slate-900', className)}
            {...props}
        />
    );
}

export function TypographyMuted({ className, ...props }: React.ComponentProps<typeof Text>) {
    return (
        <Text
            className={cn('text-sm text-slate-500', className)}
            {...props}
        />
    );
}

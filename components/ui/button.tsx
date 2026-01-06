import { cva, type VariantProps } from 'class-variance-authority';
import { Text, TouchableOpacity, View } from 'react-native';
import { cn } from '../../lib/utils'; // Adjust path if needed

const buttonVariants = cva(
    'flex flex-row items-center justify-center rounded-md',
    {
        variants: {
            variant: {
                default: 'bg-slate-900',
                destructive: 'bg-red-500',
                outline: 'border border-slate-200 bg-white',
                secondary: 'bg-slate-100',
                ghost: 'bg-transparent',
                link: 'text-slate-900 underline-offset-4',
            },
            size: {
                default: 'h-10 px-4 py-2',
                sm: 'h-9 rounded-md px-3',
                lg: 'h-11 rounded-md px-8',
                icon: 'h-10 w-10',
            },
        },
        defaultVariants: {
            variant: 'default',
            size: 'default',
        },
    }
);

const buttonTextVariants = cva(
    'text-sm font-medium',
    {
        variants: {
            variant: {
                default: 'text-slate-50',
                destructive: 'text-slate-50',
                outline: 'text-slate-900',
                secondary: 'text-slate-900',
                ghost: 'text-slate-900',
                link: 'text-slate-900 underline',
            },
        },
        defaultVariants: {
            variant: 'default',
        },
    }
);

interface ButtonProps
    extends React.ComponentPropsWithoutRef<typeof TouchableOpacity>,
    VariantProps<typeof buttonVariants> {
    label?: string;
    labelClasses?: string;
}

function Button({
    className,
    variant,
    size,
    label,
    labelClasses,
    children,
    ...props
}: ButtonProps) {
    return (
        <TouchableOpacity
            className={cn(buttonVariants({ variant, size, className }))}
            {...props}
        >
            {label ? (
                <Text
                    className={cn(buttonTextVariants({ variant }), labelClasses)}
                >
                    {label}
                </Text>
            ) : (
                children
            )}
        </TouchableOpacity>
    );
}

export { Button, buttonVariants };

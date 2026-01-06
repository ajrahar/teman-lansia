import * as React from 'react';
import { TextInput, View, Text } from 'react-native';
import { cn } from '../../lib/utils';

export interface InputProps
    extends React.ComponentPropsWithoutRef<typeof TextInput> {
    label?: string;
    error?: string;
}

const Input = React.forwardRef<React.ElementRef<typeof TextInput>, InputProps>(
    ({ className, label, error, ...props }, ref) => {
        return (
            <View className="gap-1.5">
                {label && (
                    <Text className="text-sm font-medium leading-none text-slate-700 peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                        {label}
                    </Text>
                )}
                <TextInput
                    ref={ref}
                    className={cn(
                        'flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm placeholder:text-slate-500 disabled:opacity-50',
                        error && 'border-red-500',
                        className
                    )}
                    placeholderTextColor="#94a3b8"
                    {...props}
                />
                {error && <Text className="text-xs text-red-500">{error}</Text>}
            </View>
        );
    }
);

Input.displayName = 'Input';

export { Input };

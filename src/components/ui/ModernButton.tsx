import React from 'react';
import { LucideIcon, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Slot } from "@radix-ui/react-slot";

interface ModernButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'blue' | 'black';
    size?: 'default' | 'sm';
    icon?: LucideIcon;
    asChild?: boolean;
}

const ModernButton = React.forwardRef<HTMLButtonElement, ModernButtonProps>(
    ({ className, variant = 'blue', size = 'default', icon: Icon = ArrowRight, asChild = false, children, ...props }, ref) => {
        const Comp = asChild ? Slot : "button";

        const bgColor = variant === 'blue' ? 'bg-[#006BDD] hover:bg-[#0056B3]' : 'bg-black hover:bg-black/90';
        const sizeClasses = size === 'sm' ? 'px-6 py-3 text-base font-normal' : 'px-10 py-5 text-lg font-normal';

        const content = (
            <>
                <span className="relative z-10">{asChild && React.isValidElement(children) ? children.props.children : children}</span>
                {Icon && <Icon className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />}
                {/* Stylish button animation */}
                <div className="absolute inset-0 w-[40%] h-full bg-white/20 -skew-x-[45deg] -translate-x-[200%] group-hover:translate-x-[400%] transition-transform duration-1000 ease-in-out" />
            </>
        );

        return (
            <Comp
                className={cn(
                    "relative group overflow-hidden text-white rounded-[6px] transition-all flex items-center justify-center gap-3",
                    bgColor,
                    sizeClasses,
                    className
                )}
                ref={ref}
                {...props}
            >
                {asChild && React.isValidElement(children)
                    ? React.cloneElement(children, { children: content } as any)
                    : content}
            </Comp>
        );
    }
);

ModernButton.displayName = "ModernButton";

export { ModernButton };

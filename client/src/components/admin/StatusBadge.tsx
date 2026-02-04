import { cn } from "@/lib/utils";

interface StatusBadgeProps {
    status: string;
    variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
    className?: string;
}

const statusVariants = {
    default: 'bg-gray-600 text-white',
    success: 'bg-green-600 text-white',
    warning: 'bg-yellow-600 text-white',
    danger: 'bg-red-600 text-white',
    info: 'bg-blue-600 text-white',
} as const;

const statusLabels: Record<string, string> = {
    // Order statuses
    pending: 'Pending',
    processing: 'Processing',
    shipped: 'Shipped',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
    refunded: 'Refunded',
    // User statuses
    active: 'Active',
    inactive: 'Inactive',
    blocked: 'Blocked',
    // Product statuses
    in_stock: 'In Stock',
    low_stock: 'Low Stock',
    out_of_stock: 'Out of Stock',
    // Payment statuses
    paid: 'Paid',
    unpaid: 'Unpaid',
    failed: 'Failed',
};

export function StatusBadge({ status, variant = 'default', className }: StatusBadgeProps) {
    const statusKey = status.toLowerCase().replace(/\s+/g, '_');
    const label = statusLabels[statusKey] || status;

    // Auto-detect variant based on status
    const autoVariant = variant === 'default' ? getVariantFromStatus(statusKey) : variant;

    return (
        <span
            className={cn(
                "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
                statusVariants[autoVariant],
                className
            )}
        >
            {label}
        </span>
    );
}

function getVariantFromStatus(status: string): 'success' | 'warning' | 'danger' | 'info' {
    const positive = ['active', 'paid', 'delivered', 'in_stock', 'shipped', 'processing'];
    const warning = ['pending', 'processing', 'low_stock', 'unpaid'];
    const danger = ['cancelled', 'refunded', 'failed', 'blocked', 'out_of_stock'];
    const info = ['inactive'];

    if (positive.includes(status)) return 'success';
    if (warning.includes(status)) return 'warning';
    if (danger.includes(status)) return 'danger';
    return 'info';
}

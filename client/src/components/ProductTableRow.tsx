import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Product } from '@/api/products';
import { ShoppingCart, Eye } from 'lucide-react';

interface ProductTableRowProps {
    product: Product;
    onAddToCart: (product: Product) => void;
    onQuickInquiry: (product: Product) => void;
}

export const ProductTableRow: React.FC<ProductTableRowProps> = ({
    product,
    onAddToCart,
    onQuickInquiry,
}) => {
    const navigate = useNavigate();

    return (
        <div className="bg-gray-800 rounded-lg p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center hover:bg-gray-750 transition-colors">
            {/* Image */}
            <div className="w-full sm:w-24 h-24 rounded-lg overflow-hidden bg-gray-700 flex-shrink-0">
                <img
                    src={product.image || '/placeholder-image.png'}
                    alt={product.name}
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Product Info */}
            <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                    <div>
                        <h3
                            className="font-semibold text-white hover:text-yellow-500 cursor-pointer truncate"
                            onClick={() => navigate(`/products/${product._id}`)}
                        >
                            {product.name}
                        </h3>
                        <div className="flex flex-wrap gap-2 mt-1">
                            <Badge variant="outline" className="text-xs">
                                {product.brand}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                                {product.category}
                            </Badge>
                        </div>
                    </div>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-sm text-gray-400">
                    <span>SKU: {product.sku}</span>
                    {product.oemCode && <span className="text-yellow-500">OEM: {product.oemCode}</span>}
                </div>
                <p className="text-sm text-gray-400 mt-2 line-clamp-2">
                    {product.description}
                </p>
            </div>

            {/* Price & Stock */}
            <div className="text-left sm:text-right flex-shrink-0">
                <div className="text-2xl font-bold text-primary">
                    ${product.price.toLocaleString()}
                </div>
                <div className="mt-1">
                    {product.stock > 0 ? (
                        <Badge className={product.stock > 10 ? 'bg-green-500' : 'bg-yellow-500'}>
                            {product.stock > 10 ? 'In Stock' : 'Low Stock'} ({product.stock})
                        </Badge>
                    ) : (
                        <Badge className="bg-red-500">Out of Stock</Badge>
                    )}
                </div>
                <div className="flex items-center gap-1 mt-1 text-sm text-gray-400">
                    <span>⭐ {product.rating}</span>
                    <span>({product.reviews})</span>
                </div>
            </div>

            {/* Actions */}
            <div className="flex sm:flex-col gap-2 flex-shrink-0">
                <Button
                    size="sm"
                    variant="outline"
                    onClick={() => navigate(`/products/${product._id}`)}
                >
                    <Eye className="w-4 h-4 mr-1" />
                    View
                </Button>
                <Button
                    size="sm"
                    className="btn-industrial"
                    onClick={() => onAddToCart(product)}
                >
                    <ShoppingCart className="w-4 h-4 mr-1" />
                    Add
                </Button>
            </div>
        </div>
    );
};

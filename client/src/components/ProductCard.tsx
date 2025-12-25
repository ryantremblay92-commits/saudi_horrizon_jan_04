import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { MessageCircle, ShoppingCart, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Product } from '@/api/products';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onQuickInquiry: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onQuickInquiry,
}) => {
  const navigate = useNavigate();

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-105">
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 h-48">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        {product.inStock && (
          <Badge className="absolute top-2 right-2 bg-green-500 hover:bg-green-600">
            In Stock
          </Badge>
        )}
      </div>

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <CardTitle className="text-sm font-semibold line-clamp-2">
              {product.name}
            </CardTitle>
            <CardDescription className="text-xs mt-1">
              {product.brand} • {product.sku}
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pb-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-blue-600">
              ${product.price.toLocaleString()}
            </span>
            <div className="flex items-center gap-1">
              <span className="text-sm font-medium">{product.rating}</span>
              <span className="text-xs text-muted-foreground">({product.reviews})</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground line-clamp-2">
            {product.description}
          </p>
        </div>
      </CardContent>

      <CardFooter className="flex gap-2 pt-3">
        <Button
          size="sm"
          variant="outline"
          className="flex-1"
          onClick={() => navigate(`/products/${product._id}`)}
        >
          <Eye className="w-4 h-4 mr-1" />
          View
        </Button>
        <Button
          size="sm"
          className="flex-1 bg-blue-600 hover:bg-blue-700"
          onClick={() => onAddToCart(product)}
        >
          <ShoppingCart className="w-4 h-4 mr-1" />
          Add
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => onQuickInquiry(product)}
        >
          <MessageCircle className="w-4 h-4" />
        </Button>
      </CardFooter>
    </Card>
  );
};
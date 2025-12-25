import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { MessageCircle, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Machinery } from '@/api/machinery';

interface MachineryCardProps {
  machinery: Machinery;
  onQuickInquiry: (machinery: Machinery) => void;
}

export const MachineryCard: React.FC<MachineryCardProps> = ({
  machinery,
  onQuickInquiry,
}) => {
  const navigate = useNavigate();

  const conditionColor = {
    New: 'bg-green-500',
    Used: 'bg-yellow-500',
    Refurbished: 'bg-blue-500',
  };

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-105">
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 h-48">
        <img
          src={machinery.image}
          alt={machinery.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <Badge className={`absolute top-2 right-2 ${conditionColor[machinery.condition]}`}>
          {machinery.condition}
        </Badge>
      </div>

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <CardTitle className="text-sm font-semibold">
              {machinery.name}
            </CardTitle>
            <CardDescription className="text-xs mt-1">
              {machinery.brand} • {machinery.year}
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pb-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-blue-600">
              ${machinery.price.toLocaleString()}
            </span>
            <div className="flex items-center gap-1">
              <span className="text-sm font-medium">{machinery.rating}</span>
              <span className="text-xs text-muted-foreground">({machinery.reviews})</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            📍 {machinery.location}
          </p>
        </div>
      </CardContent>

      <CardFooter className="flex gap-2 pt-3">
        <Button
          size="sm"
          variant="outline"
          className="flex-1"
          onClick={() => navigate(`/machinery/${machinery._id}`)}
        >
          <Eye className="w-4 h-4 mr-1" />
          View
        </Button>
        <Button
          size="sm"
          className="flex-1 bg-blue-600 hover:bg-blue-700"
          onClick={() => onQuickInquiry(machinery)}
        >
          Quote
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => onQuickInquiry(machinery)}
        >
          <MessageCircle className="w-4 h-4" />
        </Button>
      </CardFooter>
    </Card>
  );
};
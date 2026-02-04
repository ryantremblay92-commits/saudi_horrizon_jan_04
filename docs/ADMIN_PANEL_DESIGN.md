# Admin Panel Design Documentation

## Overview

This document outlines the design specifications for the Saudi Horizon Admin Panel, ensuring consistency with the main website's visual design while providing optimized interfaces for administrative tasks.

## Design System

### Color Palette

The admin panel uses the same industrial orange color scheme as the main website:

```css
/* Primary Colors */
--primary: 25 100% 50%;      /* #FF6B00 - Industrial Orange */
--primary-hover: 25 95% 45%;  /* Darker orange for hover states */
--primary-foreground: 0 0% 100%; /* White text on orange */

/* Background Colors */
--background: 222.2 84% 4.9%;  /* #020817 - Very dark blue/black */
--foreground: 210 40% 98%;      /* #F8FAFC - Nearly white */
--card: 217.2 32.6% 17%;       /* Dark card background */
--card-foreground: 210 40% 98%;
--muted: 217.2 32.6% 25%;      /* Muted dark background */
--muted-foreground: 215 20.2% 65.1%;

/* Accent Colors */
--accent: 25 100% 50%;         /* Industrial Orange */
--accent-foreground: 0 0% 100%;
--border: 217.2 32.6% 30%;     /* Dark border */
--input: 217.2 32.6% 30%;
--ring: 25 100% 50%;
```

### Typography

Same typography scale as main website:
- **Heading 1**: 2.5rem / 40px, Bold
- **Heading 2**: 2rem / 32px, Bold
- **Heading 3**: 1.5rem / 24px, Semibold
- **Body**: 1rem / 16px, Regular
- **Small**: 0.875rem / 14px, Regular
- **Caption**: 0.75rem / 12px, Regular

### Spacing System

8-point spacing scale:
- `space-1`: 4px
- `space-2`: 8px
- `space-3`: 12px
- `space-4`: 16px
- `space-5`: 20px
- `space-6`: 24px
- `space-8`: 32px
- `space-10`: 40px
- `space-12`: 48px
- `space-16`: 64px

## Layout Structure

### Sidebar Navigation

The admin panel uses a left sidebar for navigation with the following structure:

```tsx
// Sidebar.tsx structure
<aside className="w-64 bg-gray-900 border-r border-gray-700 min-h-screen">
  <Logo />
  <nav>
    <NavItem icon={Dashboard} label="Dashboard" path="/admin" />
    <NavItem icon={Users} label="Users" path="/admin/users" />
    <NavItem icon={Package} label="Products" path="/admin/products" />
    <NavItem icon={ShoppingCart} label="Orders" path="/admin/orders" />
    <NavItem icon={Box} label="Inventory" path="/admin/inventory" />
    <NavItem icon={BarChart} label="Analytics" path="/admin/analytics" />
  </nav>
  <UserMenu />
</aside>
```

### Page Layout

```tsx
// AdminLayout.tsx structure
<div className="min-h-screen bg-gray-900">
  <Sidebar />
  <main className="ml-64">
    <Header>
      <Breadcrumb />
      <UserActions />
    </Header>
    <Content className="p-6">
      {children}
    </Content>
  </main>
</div>
```

## Component Specifications

### Cards

```tsx
<Card className="bg-gray-800 border-gray-700">
  <CardHeader>
    <CardTitle className="text-white">Title</CardTitle>
    <CardDescription className="text-gray-400">
      Description text
    </CardDescription>
  </CardHeader>
  <CardContent>
    {/* Content */}
  </CardContent>
</Card>
```

### Buttons

```tsx
// Primary Button
<Button className="bg-primary hover:bg-primary/90 text-white">
  Action
</Button>

// Secondary Button
<Button variant="secondary" className="bg-gray-700 text-white hover:bg-gray-600">
  Action
</Button>

// Outline Button
<Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
  Action
</Button>

// Destructive Button
<Button variant="destructive" className="bg-red-600 hover:bg-red-700 text-white">
  Action
</Button>
```

### Forms

```tsx
<div className="space-y-2">
  <Label className="text-gray-200">Label</Label>
  <Input 
    className="bg-gray-800 border-gray-600 text-white focus:border-primary" 
    placeholder="Enter value"
  />
  <p className="text-sm text-gray-400">Helper text</p>
</div>

// Select
<Select>
  <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
    <SelectValue placeholder="Select option" />
  </SelectTrigger>
  <SelectContent className="bg-gray-800 border-gray-700">
    <SelectItem value="option1" className="text-white focus:bg-gray-700">
      Option 1
    </SelectItem>
  </SelectContent>
</Select>
```

### Tables

```tsx
<DataTable columns={columns} data={data}>
  <Table className="bg-gray-800 border-gray-700">
    <TableHeader className="bg-gray-700">
      <TableRow className="border-gray-600 hover:bg-transparent">
        <TableHead className="text-gray-200">Column</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow className="border-gray-700 hover:bg-gray-700">
        <TableCell className="text-gray-300">Value</TableCell>
      </TableRow>
    </TableBody>
  </Table>
</DataTable>
```

### Stats Cards

```tsx
<Card className="bg-gray-800 border-gray-700">
  <CardContent className="pt-6">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-400">Metric Label</p>
        <p className="text-3xl font-bold text-white">1,234</p>
        <p className="text-sm text-green-400">+12% from last month</p>
      </div>
      <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
        <Icon className="w-6 h-6 text-primary" />
      </div>
    </div>
  </CardContent>
</Card>
```

### Charts

Use the same color scheme for charts:

```tsx
<ResponsiveContainer width="100%" height={300}>
  <AreaChart data={data}>
    <defs>
      <linearGradient id="colorPrimary" x1="0" y1="0" x2="0" y2="1">
        <stop offset="5%" stopColor="#FF6B00" stopOpacity={0.3}/>
        <stop offset="95%" stopColor="#FF6B00" stopOpacity={0}/>
      </linearGradient>
    </defs>
    <XAxis dataKey="name" stroke="#9CA3AF" />
    <YAxis stroke="#9CA3AF" />
    <Tooltip 
      contentStyle={{ 
        backgroundColor: '#1F2937', 
        border: '1px solid #374151',
        borderRadius: '8px'
      }} 
    />
    <Area 
      type="monotone" 
      dataKey="value" 
      stroke="#FF6B00" 
      fillOpacity={1} 
      fill="url(#colorPrimary)" 
    />
  </AreaChart>
</ResponsiveContainer>
```

## Dashboard Layout

### Overview Stats

```
┌─────────────┬─────────────┬─────────────┬─────────────┐
│   Users      │  Products   │   Orders    │   Revenue   │
│   1,234     │    720      │     156     │   $45.2K    │
│   +12%      │    +5%      │    +23%     │   +18%      │
└─────────────┴─────────────┴─────────────┴─────────────┘
```

### Main Content Area

```
┌───────────────────────────────────────────────────────┐
│  Recent Orders                          View All >    │
├───────────────────────────────────────────────────────┤
│  Order #1234  -  Customer Name  -  $1,234  -  Pending│
│  Order #1235  -  Customer Name  -  $567    -  Shipped│
│  Order #1236  -  Customer Name  -  $890    -  Delivrd│
└───────────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────────┐
│  Top Products                          View All >    │
├───────────────────────────────────────────────────────┤
│  [Img]  Product Name       234 sold    $1,234     │
│  [Img]  Product Name       189 sold    $567       │
│  [Img]  Product Name       156 sold    $890       │
└───────────────────────────────────────────────────────┘
```

## Page Specifications

### Dashboard (`/admin`)

- **Stats Cards**: 4 cards in a row (Users, Products, Orders, Revenue)
- **Charts**: Revenue trends (area chart), Orders by status (pie chart)
- **Recent Activity**: List of recent actions
- **Quick Actions**: Buttons for common tasks

### Users Management (`/admin/users`)

- **Search**: Search by name, email, role
- **Table**: Name, Email, Role, Status, Actions
- **Filters**: By role (Admin, Manager, User), Status (Active, Inactive)
- **Actions**: Edit, Delete, View Details

### Products Management (`/admin/products`)

- **Search**: Search by name, SKU, brand
- **Table**: Image, Name, Category, Price, Stock, Actions
- **Filters**: By category, brand, stock status
- **Actions**: Add New, Edit, Delete, View Details

### Orders Management (`/admin/orders`)

- **Search**: Search by order ID, customer name
- **Table**: Order ID, Customer, Date, Total, Status, Actions
- **Filters**: By status (Pending, Processing, Shipped, Delivered, Cancelled)
- **Actions**: View Details, Update Status, Refund

### Inventory (`/admin/inventory`)

- **Stock Levels**: Current stock, low stock alerts
- **Categories**: Filter by product category
- **Actions**: Update Stock, Add Stock, Remove Stock
- **Reports**: Stock movement history

### Analytics (`/admin/analytics`)

- **Revenue Chart**: Monthly revenue trend
- **Sales by Category**: Pie chart
- **Top Products**: Bar chart
- **User Activity**: Line chart
- **Export**: Download reports (CSV, PDF)

## Interactive Elements

### Hover Effects

```css
/* Cards */
.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(255, 107, 0, 0.15);
}

/* Table Rows */
.table-row:hover {
  background-color: rgba(255, 107, 0, 0.05);
}

/* Buttons */
.btn-primary:hover {
  background-color: #E65C00;
  transform: translateY(-1px);
}
```

### Loading States

```tsx
// Skeleton Loader
<Skeleton className="h-4 w-full bg-gray-700" />
<Skeleton className="h-4 w-3/4 bg-gray-700" />

// Spinner
<Loader2 className="h-8 w-8 animate-spin text-primary" />
```

### Toast Notifications

```tsx
// Success
toast({
  title: "Success",
  description: "Item has been updated successfully",
  variant: "default",
  className: "bg-green-600 text-white"
});

// Error
toast({
  title: "Error",
  description: "Failed to save changes",
  variant: "destructive",
  className: "bg-red-600 text-white"
});
```

## Responsive Design

### Breakpoints

- **Mobile**: < 640px - Single column layout
- **Tablet**: 640px - 1024px - Two column layout
- **Desktop**: > 1024px - Full sidebar + content

### Mobile Navigation

```tsx
// Hamburger menu for mobile
<Sheet>
  <SheetTrigger asChild>
    <Button variant="ghost" size="icon">
      <Menu className="h-6 w-6 text-white" />
    </Button>
  </SheetTrigger>
  <SheetContent side="left" className="bg-gray-900 w-64">
    {/* Sidebar content */}
  </SheetContent>
</Sheet>
```

## Accessibility

- **Skip to content**: Skip link for keyboard users
- **Focus indicators**: Orange outline on focus (`focus-visible:ring-2 focus-visible:ring-primary`)
- **ARIA labels**: All interactive elements have proper labels
- **Color contrast**: Minimum 4.5:1 ratio
- **Keyboard navigation**: Full keyboard support
- **Screen reader**: Proper heading hierarchy and landmarks

## Icons

Use Lucide React icons with primary color:

```tsx
import { 
  Dashboard, Users, Package, ShoppingCart, 
  Box, BarChart, Settings, LogOut,
  Search, Filter, MoreVertical, Edit,
  Trash, Eye, Download, Upload
} from 'lucide-react';

<Icon className="w-5 h-5 text-primary" />
```

## File Structure

```
admin/
├── AdminLayout.tsx       # Main layout wrapper
├── AdminSidebar.tsx      # Navigation sidebar
├── AdminHeader.tsx       # Top header with search/actions
├── pages/
│   ├── AdminDashboard.tsx
│   ├── AdminUsers.tsx
│   ├── AdminProducts.tsx
│   ├── AdminOrders.tsx
│   ├── AdminInventory.tsx
│   └── AdminAnalytics.tsx
└── components/
    ├── StatsCard.tsx
    ├── DataTable.tsx
    ├── StatusBadge.tsx
    └── ExportButton.tsx
```

## Implementation Checklist

- [ ] Sidebar navigation with icons
- [ ] Responsive layout (sidebar collapses on mobile)
- [ ] Dashboard with stats cards and charts
- [ ] Data tables with search, filter, pagination
- [ ] Form pages for adding/editing records
- [ ] Toast notifications
- [ ] Loading states (skeletons)
- [ ] Error handling
- [ ] Export functionality (CSV, PDF)
- [ ] Keyboard navigation
- [ ] Focus indicators
- [ ] Screen reader support

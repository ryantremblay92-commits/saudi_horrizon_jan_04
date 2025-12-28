# Admin Dashboard Guide

## Overview

The MachineHub admin dashboard provides comprehensive management capabilities for administrators to oversee users, products, orders, and platform analytics. This guide covers all admin features and functionality.

## Accessing the Admin Dashboard

### Prerequisites
- Administrator account with `admin` role
- Valid authentication credentials
- Access to the admin dashboard URL

### Navigation
1. Log in with admin credentials
2. Navigate to `/admin` to access the main dashboard
3. Use the sidebar navigation to access different admin sections

## Dashboard Overview

### Main Statistics
The admin dashboard displays key metrics:
- **Total Users**: Number of registered users
- **Total Products**: Number of products in catalog
- **Total Orders**: Total number of orders placed
- **Total Revenue**: Cumulative revenue from all orders

### Recent Activity
- **Recent Orders**: Latest 5 orders with customer details and status
- **Monthly Revenue**: Revenue breakdown by month for the current year

## User Management

### Accessing User Management
Navigate to `/admin/users` from the admin sidebar.

### User List Features
- **Search**: Search users by email or ID
- **Filter by Role**: Filter between 'user' and 'admin' roles
- **Filter by Status**: Filter active/inactive users
- **Pagination**: Navigate through user pages

### User Actions
- **Role Management**: Change user roles between 'user' and 'admin'
- **Status Management**: Activate/deactivate user accounts
- **Bulk Operations**: Select multiple users for bulk updates
  - Bulk activate/deactivate
  - Bulk role changes (make admin/make user)

### Individual User Management
For each user, you can:
- View user details (email, role, creation date, last login)
- Change user role using dropdown
- Toggle active status with one click
- View user creation and login timestamps

### Export Users
- Select specific users or export all users
- Export format: CSV with user data
- File naming: `users-export-{date}.csv`

## Product Management

### Accessing Product Management
Navigate to `/admin/products` from the admin sidebar.

### Product List Features
- **Search**: Search products by name, SKU, or category
- **Filter by Category**: Filter by product categories
- **Filter by Stock**: Filter in-stock vs out-of-stock products
- **Product Images**: View product thumbnails
- **Pagination**: Navigate through product pages

### Adding New Products
1. Click "Add Product" button
2. Fill in required fields:
   - **Name**: Product name
   - **SKU**: Unique product identifier
   - **Price**: Product price
   - **Stock**: Available quantity
   - **Category**: Product category
   - **Image URL**: Product image link (optional)

### Product Management Actions
- **Edit Products**: Modify product details
- **Delete Products**: Remove products from catalog
- **Bulk Operations**: Select multiple products for bulk deletion
- **Stock Monitoring**: Track inventory levels

### Export Products
- Export selected products or entire catalog
- Export format: CSV with product details
- Includes: ID, Name, SKU, Price, Stock, Category, In Stock status, Created date

## Order Management

### Accessing Order Management
Navigate to `/admin/orders` from the admin sidebar.

### Order Status Overview
Visual dashboard showing order counts by status:
- **Pending**: Orders awaiting processing
- **Paid**: Payment received, awaiting shipment
- **Shipped**: Orders in transit
- **Delivered**: Completed orders
- **Cancelled**: Cancelled orders

### Order List Features
- **Search**: Search orders by ID, customer email, or shipping location
- **Filter by Status**: Filter orders by current status
- **Pagination**: Navigate through order pages

### Order Management Actions
- **View Order Details**: Click "View" to see full order information
- **Update Status**: Change order status using dropdown
- **Customer Information**: View customer email and details
- **Shipping Information**: View shipping address details
- **Order Timeline**: Track order creation and updates

### Individual Order Management
For each order, you can:
- View complete order details
- Change order status using preset options
- View customer and shipping information
- Track order value and payment status

### Export Orders
- Export selected orders or entire order history
- Export format: CSV with order details
- Includes: ID, Customer Email, Total Amount, Status, Created date, Shipping info

## Security Features

### Admin Authentication
- **Role-based Access**: Only users with 'admin' role can access admin features
- **Token Validation**: JWT tokens validated on each request
- **Session Management**: Secure session handling with refresh tokens

### Access Control
- **Protected Routes**: Admin routes protected by authentication middleware
- **Permission Checks**: Users must have active admin accounts
- **Automatic Redirects**: Non-admin users redirected to appropriate pages

### Security Best Practices
- Admin accounts should have strong passwords
- Regular review of admin user access
- Monitor admin login activity
- Use secure HTTPS connections

## Bulk Operations

### User Bulk Operations
- **Select Users**: Use checkboxes to select multiple users
- **Bulk Actions**:
  - Activate selected users
  - Deactivate selected users
  - Make selected users administrators
  - Make selected users regular users

### Product Bulk Operations
- **Select Products**: Use checkboxes to select multiple products
- **Bulk Actions**:
  - Delete selected products (with confirmation)

### Order Bulk Operations
- **Select Orders**: Use checkboxes to select multiple orders
- **Bulk Status Updates**: Set multiple orders to same status

## Export Functionality

### Supported Formats
- **CSV**: Comma-separated values for spreadsheet applications
- **UTF-8 Encoding**: Proper character encoding for international data

### Export Data
- **Users**: ID, Email, Role, Status, Creation date, Last login
- **Products**: ID, Name, SKU, Price, Stock, Category, Status, Creation date
- **Orders**: ID, Customer, Amount, Status, Date, Shipping info

### Download Process
1. Select items to export (or leave empty for all)
2. Click "Export" button
3. Browser downloads CSV file automatically
4. File named with current date for organization

## Search and Filtering

### Search Capabilities
- **Multi-field Search**: Search across multiple data fields
- **Case-insensitive**: Searches are case-insensitive
- **Partial Matching**: Supports partial text matching

### Filter Options
- **Role Filters**: Filter by user roles (user/admin)
- **Status Filters**: Filter by active/inactive status
- **Category Filters**: Filter products by categories
- **Stock Filters**: Filter by inventory status
- **Order Status**: Filter orders by fulfillment status

### Pagination
- **Configurable Page Size**: Default 10 items per page
- **Navigation Controls**: Previous/Next buttons and page numbers
- **Result Display**: Shows current page and total results

## Error Handling

### Common Error Messages
- **Authentication Errors**: Invalid tokens or expired sessions
- **Permission Errors**: Insufficient privileges for actions
- **Validation Errors**: Invalid data in forms
- **Network Errors**: Connection or server issues

### Error Recovery
- **Automatic Token Refresh**: Expired tokens are automatically refreshed
- **Retry Mechanisms**: Failed requests can be retried
- **User Feedback**: Clear error messages and suggested actions

## Best Practices

### User Management
- Regular review of admin account access
- Monitor user registration patterns
- Respond promptly to user issues
- Maintain user data privacy

### Product Management
- Regular inventory audits
- Update product information promptly
- Monitor stock levels and reorder points
- Maintain accurate product categorization

### Order Management
- Process orders in a timely manner
- Keep shipping information up to date
- Monitor order fulfillment metrics
- Handle customer service issues promptly

### Data Security
- Regular password updates for admin accounts
- Monitor admin login activity
- Review access logs regularly
- Implement data backup procedures

## Troubleshooting

### Common Issues

#### Cannot Access Admin Features
- Verify user has admin role
- Check authentication token validity
- Ensure user account is active
- Contact system administrator

#### Bulk Operations Not Working
- Check selected items are valid
- Verify network connectivity
- Ensure sufficient permissions
- Try individual operations first

#### Export Downloads Failing
- Check browser download permissions
- Verify network connectivity
- Try different browsers
- Contact IT support if persistent

#### Data Not Loading
- Refresh the page
- Check network connection
- Verify server status
- Contact system administrator

### Performance Tips
- Use filters to reduce data load
- Export large datasets during off-peak hours
- Clear browser cache regularly
- Use modern browsers for best performance

## Support and Contact

For technical issues or questions about the admin dashboard:
1. Check this documentation first
2. Contact your system administrator
3. Review error messages for specific guidance
4. Document steps to reproduce issues for support teams

---

*This guide covers the core functionality of the MachineHub admin dashboard. Features may be updated or enhanced over time.*
import React, { useState, useEffect } from 'react';
import { 
  Users,
  Shield,
  Plus,
  Edit3,
  Trash2,
  Eye,
  Search,
  Filter,
  UserCheck,
  UserX,
  Settings,
  Lock,
  Unlock,
  CheckSquare,
  Square,
  AlertTriangle,
  Save,
  RefreshCw,
  Download,
  Upload,
  Crown,
  UserCog,
  UserShield,
  MessageSquare,
  Package,
  ShoppingCart,
  BarChart3,
  FileText,
  Globe
} from 'lucide-react';

interface Permission {
  id: string;
  name: string;
  description: string;
  category: string;
  resource: string;
  action: string;
}

interface Role {
  id: string;
  name: string;
  description: string;
  color: string;
  permissions: string[];
  userCount: number;
  isSystem: boolean;
}

interface UserPermission {
  id: string;
  userId: string;
  userEmail: string;
  userName: string;
  role: string;
  customPermissions: string[];
  isActive: boolean;
  lastLogin: string;
  createdAt: string;
}

export function AdminUserPermissions() {
  const [activeTab, setActiveTab] = useState('roles');
  const [roles, setRoles] = useState<Role[]>([]);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [userPermissions, setUserPermissions] = useState<UserPermission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [showUserModal, setShowUserModal] = useState(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set());

  // Mock data
  const mockPermissions: Permission[] = [
    // Dashboard permissions
    { id: 'view_dashboard', name: 'View Dashboard', description: 'Access to admin dashboard', category: 'Dashboard', resource: 'dashboard', action: 'read' },
    { id: 'view_analytics', name: 'View Analytics', description: 'Access to analytics and reports', category: 'Dashboard', resource: 'analytics', action: 'read' },
    
    // User management
    { id: 'view_users', name: 'View Users', description: 'View user list and profiles', category: 'User Management', resource: 'users', action: 'read' },
    { id: 'create_users', name: 'Create Users', description: 'Create new user accounts', category: 'User Management', resource: 'users', action: 'create' },
    { id: 'edit_users', name: 'Edit Users', description: 'Modify user accounts', category: 'User Management', resource: 'users', action: 'update' },
    { id: 'delete_users', name: 'Delete Users', description: 'Delete user accounts', category: 'User Management', resource: 'users', action: 'delete' },
    { id: 'manage_user_roles', name: 'Manage User Roles', description: 'Assign and modify user roles', category: 'User Management', resource: 'roles', action: 'manage' },
    
    // Product management
    { id: 'view_products', name: 'View Products', description: 'View product catalog', category: 'Product Management', resource: 'products', action: 'read' },
    { id: 'create_products', name: 'Create Products', description: 'Add new products', category: 'Product Management', resource: 'products', action: 'create' },
    { id: 'edit_products', name: 'Edit Products', description: 'Modify product information', category: 'Product Management', resource: 'products', action: 'update' },
    { id: 'delete_products', name: 'Delete Products', description: 'Remove products from catalog', category: 'Product Management', resource: 'products', action: 'delete' },
    { id: 'manage_inventory', name: 'Manage Inventory', description: 'Manage stock levels and inventory', category: 'Product Management', resource: 'inventory', action: 'manage' },
    
    // Order management
    { id: 'view_orders', name: 'View Orders', description: 'View order history and details', category: 'Order Management', resource: 'orders', action: 'read' },
    { id: 'create_orders', name: 'Create Orders', description: 'Create orders on behalf of customers', category: 'Order Management', resource: 'orders', action: 'create' },
    { id: 'edit_orders', name: 'Edit Orders', description: 'Modify order details and status', category: 'Order Management', resource: 'orders', action: 'update' },
    { id: 'delete_orders', name: 'Delete Orders', description: 'Cancel and remove orders', category: 'Order Management', resource: 'orders', action: 'delete' },
    { id: 'process_orders', name: 'Process Orders', description: 'Fulfill and ship orders', category: 'Order Management', resource: 'orders', action: 'process' },
    
    // System settings
    { id: 'view_settings', name: 'View Settings', description: 'Access system settings', category: 'System', resource: 'settings', action: 'read' },
    { id: 'edit_settings', name: 'Edit Settings', description: 'Modify system settings', category: 'System', resource: 'settings', action: 'update' },
    { id: 'manage_roles', name: 'Manage Roles', description: 'Create and modify roles', category: 'System', resource: 'roles', action: 'manage' },
    { id: 'view_logs', name: 'View Activity Logs', description: 'Access system activity logs', category: 'System', resource: 'logs', action: 'read' },
    { id: 'backup_system', name: 'Backup System', description: 'Perform system backups', category: 'System', resource: 'backup', action: 'manage' },
    
    // Content management
    { id: 'view_content', name: 'View Content', description: 'Access website content', category: 'Content', resource: 'content', action: 'read' },
    { id: 'edit_content', name: 'Edit Content', description: 'Modify website content', category: 'Content', resource: 'content', action: 'update' },
    { id: 'manage_news', name: 'Manage News', description: 'Create and edit news articles', category: 'Content', resource: 'news', action: 'manage' },
    
    // Customer service
    { id: 'view_customers', name: 'View Customers', description: 'Access customer information', category: 'Customer Service', resource: 'customers', action: 'read' },
    { id: 'communicate_customers', name: 'Communicate with Customers', description: 'Send messages and support tickets', category: 'Customer Service', resource: 'communication', action: 'manage' },
    { id: 'process_refunds', name: 'Process Refunds', description: 'Handle refund requests', category: 'Customer Service', resource: 'refunds', action: 'process' }
  ];

  const mockRoles: Role[] = [
    {
      id: 'admin',
      name: 'Administrator',
      description: 'Full system access with all permissions',
      color: 'red',
      permissions: mockPermissions.map(p => p.id),
      userCount: 1,
      isSystem: true
    },
    {
      id: 'manager',
      name: 'Manager',
      description: 'Management level access with user and product oversight',
      color: 'purple',
      permissions: [
        'view_dashboard', 'view_analytics', 'view_users', 'edit_users', 'view_products', 'create_products', 
        'edit_products', 'manage_inventory', 'view_orders', 'edit_orders', 'process_orders', 
        'view_settings', 'view_content', 'edit_content', 'view_customers'
      ],
      userCount: 2,
      isSystem: true
    },
    {
      id: 'customer_service',
      name: 'Customer Service',
      description: 'Customer support and communication focused',
      color: 'blue',
      permissions: [
        'view_dashboard', 'view_customers', 'view_orders', 'communicate_customers', 
        'process_refunds', 'view_content'
      ],
      userCount: 3,
      isSystem: true
    },
    {
      id: 'inventory_manager',
      name: 'Inventory Manager',
      description: 'Product and inventory management focused',
      color: 'green',
      permissions: [
        'view_dashboard', 'view_products', 'create_products', 'edit_products', 
        'manage_inventory', 'view_orders'
      ],
      userCount: 1,
      isSystem: false
    },
    {
      id: 'content_editor',
      name: 'Content Editor',
      description: 'Website content and news management',
      color: 'yellow',
      permissions: [
        'view_dashboard', 'view_content', 'edit_content', 'manage_news'
      ],
      userCount: 1,
      isSystem: false
    }
  ];

  const mockUserPermissions: UserPermission[] = [
    {
      id: '1',
      userId: 'admin-1',
      userEmail: 'admin@machinehub.com',
      userName: 'System Administrator',
      role: 'admin',
      customPermissions: [],
      isActive: true,
      lastLogin: '2025-12-28T09:10:00Z',
      createdAt: '2025-01-15T10:00:00Z'
    },
    {
      id: '2',
      userId: 'manager-1',
      userEmail: 'manager@machinehub.com',
      userName: 'Sales Manager',
      role: 'manager',
      customPermissions: [],
      isActive: true,
      lastLogin: '2025-12-28T08:45:00Z',
      createdAt: '2025-02-01T14:30:00Z'
    },
    {
      id: '3',
      userId: 'cs-1',
      userEmail: 'support@machinehub.com',
      userName: 'Customer Support',
      role: 'customer_service',
      customPermissions: ['view_analytics'],
      isActive: true,
      lastLogin: '2025-12-28T07:20:00Z',
      createdAt: '2025-03-10T09:15:00Z'
    }
  ];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      // Simulate API calls
      await new Promise(resolve => setTimeout(resolve, 1000));
      setPermissions(mockPermissions);
      setRoles(mockRoles);
      setUserPermissions(mockUserPermissions);
    } catch (err: any) {
      setError('Failed to load permissions data');
    } finally {
      setLoading(false);
    }
  };

  const getPermissionCategoryIcon = (category: string) => {
    switch (category) {
      case 'Dashboard': return <BarChart3 className="w-4 h-4" />;
      case 'User Management': return <Users className="w-4 h-4" />;
      case 'Product Management': return <Package className="w-4 h-4" />;
      case 'Order Management': return <ShoppingCart className="w-4 h-4" />;
      case 'System': return <Settings className="w-4 h-4" />;
      case 'Content': return <FileText className="w-4 h-4" />;
      case 'Customer Service': return <MessageSquare className="w-4 h-4" />;
      default: return <Shield className="w-4 h-4" />;
    }
  };

  const getRoleColor = (color: string) => {
    const colors = {
      red: 'bg-red-100 text-red-800 border-red-200',
      purple: 'bg-purple-100 text-purple-800 border-purple-200',
      blue: 'bg-blue-100 text-blue-800 border-blue-200',
      green: 'bg-green-100 text-green-800 border-green-200',
      yellow: 'bg-yellow-100 text-yellow-800 border-yellow-200'
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const hasPermission = (role: Role, permissionId: string) => {
    return role.permissions.includes(permissionId);
  };

  const togglePermission = (role: Role, permissionId: string) => {
    const updatedPermissions = role.permissions.includes(permissionId)
      ? role.permissions.filter(id => id !== permissionId)
      : [...role.permissions, permissionId];
    
    const updatedRole = { ...role, permissions: updatedPermissions };
    setRoles(roles.map(r => r.id === role.id ? updatedRole : r));
  };

  const exportPermissions = () => {
    const exportData = {
      roles: roles,
      permissions: permissions,
      userPermissions: userPermissions,
      exportedAt: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `user-permissions-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const groupedPermissions = permissions.reduce((acc, permission) => {
    if (!acc[permission.category]) {
      acc[permission.category] = [];
    }
    acc[permission.category].push(permission);
    return acc;
  }, {} as Record<string, Permission[]>);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-2 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="animate-pulse">
              <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-32 bg-gray-200 rounded"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">User Permissions & Roles</h1>
              <p className="text-gray-600 mt-1">Manage user access and system permissions</p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={exportPermissions}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
              >
                <Download className="w-4 h-4" />
                <span>Export</span>
              </button>
              <button
                onClick={loadData}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Refresh</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Display */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex">
              <AlertTriangle className="h-5 w-5 text-red-400" />
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">Error</h3>
                <div className="mt-2 text-sm text-red-700">
                  <p>{error}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('roles')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'roles'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <UserShield className="w-4 h-4" />
                  <span>Roles</span>
                </div>
              </button>
              <button
                onClick={() => setActiveTab('permissions')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'permissions'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Lock className="w-4 h-4" />
                  <span>Permissions</span>
                </div>
              </button>
              <button
                onClick={() => setActiveTab('users')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'users'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4" />
                  <span>User Assignments</span>
                </div>
              </button>
            </nav>
          </div>
        </div>

        {/* Roles Tab */}
        {activeTab === 'roles' && (
          <div className="space-y-6">
            {/* Search and Actions */}
            <div className="flex items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search roles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <button
                onClick={() => {
                  setEditingRole(null);
                  setShowRoleModal(true);
                }}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Create Role</span>
              </button>
            </div>

            {/* Roles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {roles
                .filter(role => 
                  role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  role.description.toLowerCase().includes(searchTerm.toLowerCase())
                )
                .map((role) => (
                <div key={role.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getRoleColor(role.color)}`}>
                        {role.isSystem ? <Crown className="w-5 h-5" /> : <UserCog className="w-5 h-5" />}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{role.name}</h3>
                        <p className="text-sm text-gray-500">{role.description}</p>
                      </div>
                    </div>
                    {role.isSystem && (
                      <span className="bg-gray-100 text-gray-600 px-2 py-1 text-xs font-medium rounded">
                        System
                      </span>
                    )}
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Users</span>
                      <span className="font-medium text-gray-900">{role.userCount}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Permissions</span>
                      <span className="font-medium text-gray-900">{role.permissions.length}</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => {
                          setSelectedRole(role);
                          setShowRoleModal(true);
                        }}
                        className="flex-1 bg-blue-50 text-blue-700 px-3 py-2 rounded-lg hover:bg-blue-100 transition-colors flex items-center justify-center space-x-1"
                      >
                        <Eye className="w-4 h-4" />
                        <span>View</span>
                      </button>
                      {!role.isSystem && (
                        <button className="bg-red-50 text-red-700 px-3 py-2 rounded-lg hover:bg-red-100 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Permissions Tab */}
        {activeTab === 'permissions' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Permission Categories</h3>
              <div className="space-y-6">
                {Object.entries(groupedPermissions).map(([category, categoryPermissions]) => (
                  <div key={category} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-4">
                      {getPermissionCategoryIcon(category)}
                      <h4 className="font-medium text-gray-900">{category}</h4>
                      <span className="bg-gray-100 text-gray-600 px-2 py-1 text-xs font-medium rounded">
                        {categoryPermissions.length} permissions
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {categoryPermissions.map((permission) => (
                        <div key={permission.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                          <div className="flex-shrink-0 mt-1">
                            <Shield className="w-4 h-4 text-gray-400" />
                          </div>
                          <div className="flex-1">
                            <h5 className="text-sm font-medium text-gray-900">{permission.name}</h5>
                            <p className="text-xs text-gray-600 mt-1">{permission.description}</p>
                            <p className="text-xs text-gray-500 mt-1">
                              {permission.resource}.{permission.action}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* User Assignments Tab */}
        {activeTab === 'users' && (
          <div className="space-y-6">
            {/* Search and Filters */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center space-x-4">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search users..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="">All Roles</option>
                  {roles.map(role => (
                    <option key={role.id} value={role.id}>{role.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Users Table */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        User
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Role
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Custom Permissions
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Last Login
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {userPermissions
                      .filter(user => 
                        user.userEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        user.userName.toLowerCase().includes(searchTerm.toLowerCase())
                      )
                      .map((userPermission) => {
                        const role = roles.find(r => r.id === userPermission.role);
                        return (
                          <tr key={userPermission.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="flex-shrink-0 h-10 w-10">
                                  <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                                    <UserCheck className="w-5 h-5 text-gray-500" />
                                  </div>
                                </div>
                                <div className="ml-4">
                                  <div className="text-sm font-medium text-gray-900">{userPermission.userName}</div>
                                  <div className="text-sm text-gray-500">{userPermission.userEmail}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              {role && (
                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getRoleColor(role.color)}`}>
                                  {role.name}
                                </span>
                              )}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {userPermission.customPermissions.length > 0 ? (
                                <span className="text-blue-600">{userPermission.customPermissions.length} custom</span>
                              ) : (
                                <span className="text-gray-500">None</span>
                              )}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className={`w-2 h-2 rounded-full mr-2 ${
                                  userPermission.isActive ? 'bg-green-500' : 'bg-red-500'
                                }`}></div>
                                <span className="text-sm text-gray-900">
                                  {userPermission.isActive ? 'Active' : 'Inactive'}
                                </span>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {formatDate(userPermission.lastLogin)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                              <button
                                onClick={() => {
                                  setSelectedRole(role || null);
                                  setShowUserModal(true);
                                }}
                                className="text-blue-600 hover:text-blue-900"
                                title="Edit permissions"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
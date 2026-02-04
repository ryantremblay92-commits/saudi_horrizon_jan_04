import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    Users,
    Settings,
    Menu,
    X,
    Bell,
    Search,
    Download,
    RefreshCw,
    Truck,
    LogOut,
    User,
    BarChart3,
    Box,
    Cookie
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuth } from "@/contexts/AuthContext";

interface AdminLayoutProps {
    children: React.ReactNode;
    title?: string;
    description?: string;
    onRefresh?: () => void;
    onExport?: () => void;
    actions?: React.ReactNode;
}

const navigation = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
    { name: 'Cookie Consent', href: '/admin/cookie-consent', icon: Cookie },
    { name: 'Inventory', href: '/admin/inventory', icon: Box },
    { name: 'Orders', href: '/admin/orders', icon: ShoppingCart },
    { name: 'Products', href: '/admin/products', icon: Package },
    { name: 'Users', href: '/admin/users', icon: Users },
    { name: 'Shipping', href: '/admin/shipping', icon: Truck },
    { name: 'Settings', href: '/admin/settings', icon: Settings },
];

export function AdminLayout({ children, title, description, onRefresh, onExport, actions }: AdminLayoutProps) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    // Update current navigation based on location
    const currentNav = navigation.map(item => ({
        ...item,
        current: item.href === location.pathname || (item.href !== '/admin' && location.pathname.startsWith(item.href))
    }));

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="flex h-screen bg-gray-900">
            {/* Mobile sidebar backdrop */}
            {sidebarOpen && (
                <div className="fixed inset-0 z-50 lg:hidden" onClick={() => setSidebarOpen(false)}>
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" />
                </div>
            )}

            {/* Mobile sidebar */}
            <div className={`fixed inset-y-0 left-0 z-50 w-64 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
                <div className="fixed inset-y-0 left-0 w-64 bg-gray-900 border-r border-gray-700 flex flex-col">
                    <div className="flex h-16 items-center justify-between px-4 border-b border-gray-700">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                                <LayoutDashboard className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-lg font-bold text-white">Admin Panel</h1>
                                <p className="text-xs text-gray-400">Management</p>
                            </div>
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setSidebarOpen(false)}
                            className="text-gray-400 hover:text-white"
                        >
                            <X className="h-5 w-5" />
                        </Button>
                    </div>
                    <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">
                        {currentNav.map((item) => (
                            <button
                                key={item.name}
                                onClick={() => {
                                    navigate(item.href);
                                    setSidebarOpen(false);
                                }}
                                className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${item.current
                                    ? 'bg-primary text-white'
                                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                                    }`}
                            >
                                <item.icon className={`mr-3 h-5 w-5 ${item.current ? 'text-white' : 'text-gray-400'}`} />
                                {item.name}
                            </button>
                        ))}
                    </nav>
                    <div className="p-4 border-t border-gray-700">
                        <div className="flex items-center space-x-3">
                            <Avatar className="h-9 w-9">
                                <AvatarFallback className="bg-gray-700 text-white">
                                    <User className="h-5 w-5" />
                                </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-white truncate">{user?.email || 'admin@example.com'}</p>
                                <p className="text-xs text-gray-400">Administrator</p>
                            </div>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={handleLogout}
                                className="text-gray-400 hover:text-white"
                            >
                                <LogOut className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Desktop sidebar */}
            <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0">
                <div className="flex flex-col flex-grow bg-gray-900 border-r border-gray-700">
                    <div className="flex items-center h-16 px-6 border-b border-gray-700">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                                <LayoutDashboard className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-lg font-bold text-white">Admin Panel</h1>
                                <p className="text-xs text-gray-400">Management System</p>
                            </div>
                        </div>
                    </div>
                    <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">
                        {currentNav.map((item) => (
                            <button
                                key={item.name}
                                onClick={() => navigate(item.href)}
                                className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${item.current
                                    ? 'bg-primary text-white'
                                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                                    }`}
                            >
                                <item.icon className={`mr-3 h-5 w-5 ${item.current ? 'text-white' : 'text-gray-400'}`} />
                                {item.name}
                            </button>
                        ))}
                    </nav>
                    <div className="p-4 border-t border-gray-700">
                        <div className="flex items-center space-x-3">
                            <Avatar className="h-9 w-9">
                                <AvatarFallback className="bg-gray-700 text-white">
                                    <User className="h-5 w-5" />
                                </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-white truncate">{user?.email || 'admin@example.com'}</p>
                                <p className="text-xs text-gray-400">Administrator</p>
                            </div>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={handleLogout}
                                className="text-gray-400 hover:text-white"
                            >
                                <LogOut className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main content */}
            <div className="lg:pl-64 flex flex-col flex-1">
                {/* Header */}
                <div className="sticky top-0 z-40 bg-gray-800 border-b border-gray-700">
                    <div className="flex h-16 items-center justify-between px-4 sm:px-6">
                        <div className="flex items-center">
                            <Button
                                variant="ghost"
                                size="icon"
                                className="lg:hidden mr-2 text-gray-300 hover:text-white"
                                onClick={() => setSidebarOpen(true)}
                            >
                                <Menu className="h-5 w-5" />
                            </Button>
                            <div>
                                <h1 className="text-xl font-bold text-white">{title || 'Dashboard'}</h1>
                                {description && (
                                    <p className="text-sm text-gray-400 mt-0.5">{description}</p>
                                )}
                            </div>
                        </div>

                        <div className="flex items-center space-x-4">
                            {/* Search */}
                            <div className="hidden md:block">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                                    <Input
                                        placeholder="Search..."
                                        className="pl-10 w-64 bg-gray-700 border-gray-600 text-white placeholder:text-gray-400 focus:border-primary"
                                    />
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center space-x-2">
                                {onExport && (
                                    <Button variant="outline" size="sm" onClick={onExport} className="border-gray-600 text-gray-200 hover:bg-gray-700 hover:border-primary">
                                        <Download className="h-4 w-4 mr-2" />
                                        Export
                                    </Button>
                                )}

                                {onRefresh && (
                                    <Button variant="outline" size="sm" onClick={onRefresh} className="border-gray-600 text-gray-200 hover:bg-gray-700 hover:border-primary">
                                        <RefreshCw className="h-4 w-4 mr-2" />
                                        Refresh
                                    </Button>
                                )}

                                {actions}

                                {/* Notifications */}
                                <Button variant="ghost" size="icon" className="relative text-gray-300 hover:text-white">
                                    <Bell className="h-5 w-5" />
                                    <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center text-xs bg-primary text-white border-0">
                                        3
                                    </Badge>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <main className="flex-1 overflow-y-auto bg-gray-900">
                    <div className="py-6">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            {children}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

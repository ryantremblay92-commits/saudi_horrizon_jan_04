import { useState } from "react";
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
    BarChart3
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useNavigate } from "react-router-dom";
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
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard, current: true },
    { name: 'Analytics', href: '/admin/analytics', icon: BarChart3, current: false },
    { name: 'Inventory', href: '/admin/inventory', icon: Package, current: false },
    { name: 'Orders', href: '/admin/orders', icon: ShoppingCart, current: false },
    { name: 'Products', href: '/admin/products', icon: Package, current: false },
    { name: 'Users', href: '/admin/users', icon: Users, current: false },
    { name: 'Shipping', href: '/admin/shipping', icon: Truck, current: false },
    { name: 'Settings', href: '/admin/settings', icon: Settings, current: false },
];

export function AdminLayout({ children, title, description, onRefresh, onExport, actions }: AdminLayoutProps) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    
    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="flex h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
            {/* Mobile sidebar */}
            <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
                <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
                <div className="fixed inset-y-0 left-0 flex w-64 flex-col bg-white/95 backdrop-blur-xl shadow-2xl rounded-r-2xl">
                    <div className="flex h-20 items-center justify-between px-6 border-b border-gray-100">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                                <LayoutDashboard className="w-6 h-6 text-white" />
                            </div>
                            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Admin Panel</h1>
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setSidebarOpen(false)}
                            className="text-gray-500 hover:text-gray-700"
                        >
                            <X className="h-6 w-6" />
                        </Button>
                    </div>
                    <nav className="flex-1 space-y-2 px-4 py-6">
                        {navigation.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                className={`group flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${
                                    item.current
                                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25'
                                        : 'text-gray-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600'
                                }`}
                            >
                                <item.icon className={`mr-3 h-5 w-5 flex-shrink-0 ${
                                    item.current ? 'text-white' : 'text-gray-400 group-hover:text-blue-600'
                                }`} />
                                {item.name}
                            </a>
                        ))}
                    </nav>
                </div>
            </div>

            {/* Desktop sidebar */}
            <div className="hidden lg:flex lg:w-72 lg:flex-col lg:fixed lg:inset-y-0">
                <div className="flex flex-col flex-grow bg-white/95 backdrop-blur-xl border-r border-gray-100 pt-6 pb-4 overflow-y-auto shadow-xl rounded-r-2xl">
                    <div className="flex items-center flex-shrink-0 px-6 pb-6 border-b border-gray-100">
                        <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
                                <LayoutDashboard className="w-7 h-7 text-white" />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Admin Panel</h1>
                                <p className="text-xs text-gray-500">Management System</p>
                            </div>
                        </div>
                    </div>
                    <nav className="mt-8 flex-1 space-y-2 px-4">
                        {navigation.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                className={`group flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${
                                    item.current
                                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25'
                                        : 'text-gray-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 hover:shadow-md'
                                }`}
                            >
                                <item.icon className={`mr-3 h-5 w-5 flex-shrink-0 transition-colors ${
                                    item.current ? 'text-white' : 'text-gray-400 group-hover:text-blue-600'
                                }`} />
                                {item.name}
                            </a>
                        ))}
                    </nav>
                    
                    {/* User profile section */}
                    <div className="mt-auto px-4 pb-4">
                        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4">
                            <div className="flex items-center space-x-3">
                                <Avatar className="h-10 w-10">
                                    <AvatarFallback className="bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                                        <User className="w-5 h-5" />
                                    </AvatarFallback>
                                </Avatar>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-900 truncate">{user?.email}</p>
                                    <p className="text-xs text-gray-500">Administrator</p>
                                </div>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={handleLogout}
                                    className="text-gray-400 hover:text-red-600 transition-colors"
                                >
                                    <LogOut className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main content */}
            <div className="lg:pl-72 flex flex-col flex-1">
                <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-xl shadow-sm border-b border-gray-100">
                    <div className="flex h-20 items-center justify-between px-6 sm:px-8">
                        <div className="flex items-center">
                            <Button
                                variant="ghost"
                                size="icon"
                                className="lg:hidden mr-2 text-gray-600 hover:text-gray-900"
                                onClick={() => setSidebarOpen(true)}
                            >
                                <Menu className="h-6 w-6" />
                            </Button>
                            <div className="lg:ml-0">
                                <h1 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">{title}</h1>
                                {description && (
                                    <p className="text-sm text-gray-600 mt-1">{description}</p>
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
                                        className="pl-10 w-72 bg-gray-50/80 border-gray-200 focus:bg-white transition-colors"
                                    />
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center space-x-3">
                                {onExport && (
                                    <Button variant="outline" size="sm" onClick={onExport} className="border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors">
                                        <Download className="h-4 w-4 mr-2" />
                                        Export
                                    </Button>
                                )}
                                
                                {onRefresh && (
                                    <Button variant="outline" size="sm" onClick={onRefresh} className="border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors">
                                        <RefreshCw className="h-4 w-4 mr-2" />
                                        Refresh
                                    </Button>
                                )}

                                {actions}

                                {/* Notifications */}
                                <Button variant="ghost" size="icon" className="relative text-gray-600 hover:text-blue-600 transition-colors">
                                    <Bell className="h-5 w-5" />
                                    <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center text-xs bg-gradient-to-r from-red-500 to-pink-500 text-white border-0">
                                        3
                                    </Badge>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                <main className="flex-1 overflow-y-auto">
                    <div className="py-8">
                        <div className="max-w-7xl mx-auto px-6 sm:px-8">
                            {children}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
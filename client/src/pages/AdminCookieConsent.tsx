import { useState, useEffect } from 'react';
import {
    Cookie,
    Shield,
    Eye,
    Settings,
    CheckCircle,
    XCircle,
    ChevronDown,
    ChevronUp,
    Save,
    RefreshCw
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CookieCategory {
    id: string;
    name: string;
    description: string;
    enabled: boolean;
    required: boolean;
    cookies: string[];
}

interface CookieConsent {
    necessary: boolean;
    functional: boolean;
    analytics: boolean;
    marketing: boolean;
    timestamp: string;
    version: string;
}

export function AdminCookieConsent() {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
    const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['necessary']));
    const [categories, setCategories] = useState<CookieCategory[]>([
        {
            id: 'necessary',
            name: 'Strictly Necessary Cookies',
            description: 'These cookies are essential for the website to function properly. They cannot be disabled.',
            enabled: true,
            required: true,
            cookies: ['session_id', 'auth_token', 'csrf_token', 'preferences']
        },
        {
            id: 'functional',
            name: 'Functional Cookies',
            description: 'These cookies enable enhanced functionality and personalization, such as remembering your preferences.',
            enabled: true,
            required: false,
            cookies: ['language', 'theme', 'currency', 'last_viewed_products']
        },
        {
            id: 'analytics',
            name: 'Analytics Cookies',
            description: 'These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously.',
            enabled: false,
            required: false,
            cookies: ['_ga', '_gid', '_gat', 'analytics_session', 'page_views']
        },
        {
            id: 'marketing',
            name: 'Marketing Cookies',
            description: 'These cookies are used to track visitors across websites to display relevant advertisements.',
            enabled: false,
            required: false,
            cookies: ['ads_session', 'remarketing_id', 'conversion_id', 'personalized_ads']
        }
    ]);

    const [consentSettings, setConsentSettings] = useState<CookieConsent>({
        necessary: true,
        functional: true,
        analytics: false,
        marketing: false,
        timestamp: '',
        version: '1.0'
    });

    const [bannerSettings, setBannerSettings] = useState({
        enabled: true,
        position: 'bottom' as 'top' | 'bottom',
        showPreferences: true,
        acceptAllButton: true,
        rejectAllButton: true,
        customizeButton: true,
        privacyPolicyUrl: '/privacy',
        bannerText: 'We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic.',
        buttonTextAccept: 'Accept All',
        buttonTextReject: 'Reject All',
        buttonTextCustomize: 'Customize'
    });

    const [consentLog, setConsentLog] = useState<Array<{
        id: string;
        userId: string;
        timestamp: string;
        consent: CookieConsent;
        ipAddress: string;
    }>>([]);

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        setLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));

        // Load mock data
        setConsentLog([
            {
                id: '1',
                userId: 'user_abc123',
                timestamp: new Date().toISOString(),
                consent: { necessary: true, functional: true, analytics: false, marketing: false, timestamp: new Date().toISOString(), version: '1.0' },
                ipAddress: '192.168.1.100'
            },
            {
                id: '2',
                userId: 'anonymous',
                timestamp: new Date(Date.now() - 86400000).toISOString(),
                consent: { necessary: true, functional: false, analytics: false, marketing: false, timestamp: new Date(Date.now() - 86400000).toISOString(), version: '1.0' },
                ipAddress: '192.168.1.101'
            }
        ]);

        setLoading(false);
    };

    const saveSettings = async () => {
        setSaving(true);
        setMessage(null);

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            setMessage({ type: 'success', text: 'Cookie settings saved successfully!' });

            // Auto-hide message after 3 seconds
            setTimeout(() => setMessage(null), 3000);
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to save settings. Please try again.' });
        } finally {
            setSaving(false);
        }
    };

    const toggleSection = (sectionId: string) => {
        const newExpanded = new Set(expandedSections);
        if (newExpanded.has(sectionId)) {
            newExpanded.delete(sectionId);
        } else {
            newExpanded.add(sectionId);
        }
        setExpandedSections(newExpanded);
    };

    const updateCategory = (categoryId: string, enabled: boolean) => {
        setCategories(prev => prev.map(cat => {
            if (cat.id === categoryId && !cat.required) {
                return { ...cat, enabled };
            }
            return cat;
        }));

        // Update consent settings
        setConsentSettings(prev => ({
            ...prev,
            [categoryId]: enabled,
            timestamp: new Date().toISOString()
        }));
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleString();
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-900 p-6">
                <div className="max-w-6xl mx-auto">
                    <div className="mb-6">
                        <div className="h-8 bg-gray-700 rounded w-1/3 mb-2 animate-pulse"></div>
                        <div className="h-4 bg-gray-700 rounded w-1/2 animate-pulse"></div>
                    </div>
                    <div className="space-y-4">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="bg-gray-800 p-6 rounded-lg border border-gray-700 h-32 animate-pulse"></div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-900">
            {/* Header */}
            <div className="bg-gray-800 border-b border-gray-700">
                <div className="max-w-6xl mx-auto px-6 py-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <Cookie className="w-8 h-8 text-primary" />
                            <div>
                                <h1 className="text-3xl font-bold text-white">Cookie Consent Management</h1>
                                <p className="text-gray-400 mt-1">Manage cookie preferences and GDPR compliance</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-3">
                            <Button
                                onClick={loadSettings}
                                variant="outline"
                                className="border-gray-600 text-gray-300 hover:bg-gray-700"
                            >
                                <RefreshCw className="w-4 h-4 mr-2" />
                                Refresh
                            </Button>
                            <Button
                                onClick={saveSettings}
                                disabled={saving}
                                className="bg-primary text-white hover:bg-primary/90"
                            >
                                <Save className="w-4 h-4 mr-2" />
                                {saving ? 'Saving...' : 'Save Changes'}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 py-8">
                {/* Message */}
                {message && (
                    <div className={`mb-6 p-4 rounded-lg border ${message.type === 'success'
                            ? 'bg-green-900/30 border-green-700 text-green-300'
                            : 'bg-red-900/30 border-red-700 text-red-300'
                        }`}>
                        {message.type === 'success' ? (
                            <div className="flex items-center">
                                <CheckCircle className="w-5 h-5 mr-2" />
                                {message.text}
                            </div>
                        ) : (
                            <div className="flex items-center">
                                <XCircle className="w-5 h-5 mr-2" />
                                {message.text}
                            </div>
                        )}
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cookie Categories */}
                    <div className="lg:col-span-2 space-y-4">
                        <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                            <h2 className="text-xl font-semibold text-white mb-2">Cookie Categories</h2>
                            <p className="text-gray-400 text-sm mb-6">
                                Configure which cookie categories users can enable or disable. Required cookies cannot be disabled.
                            </p>

                            <div className="space-y-4">
                                {categories.map((category) => (
                                    <div key={category.id} className="border border-gray-700 rounded-lg overflow-hidden">
                                        <button
                                            onClick={() => toggleSection(category.id)}
                                            className="w-full px-4 py-3 bg-gray-700/50 hover:bg-gray-700 flex items-center justify-between transition-colors"
                                        >
                                            <div className="flex items-center space-x-3">
                                                <div className={`w-3 h-3 rounded-full ${category.enabled ? 'bg-green-500' : 'bg-gray-500'
                                                    }`}></div>
                                                <div className="text-left">
                                                    <p className="font-medium text-white">{category.name}</p>
                                                    <p className="text-sm text-gray-400">{category.cookies.length} cookies</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                {category.required && (
                                                    <span className="px-2 py-1 bg-blue-900/50 text-blue-400 text-xs rounded-full">
                                                        Required
                                                    </span>
                                                )}
                                                {expandedSections.has(category.id) ? (
                                                    <ChevronUp className="w-5 h-5 text-gray-400" />
                                                ) : (
                                                    <ChevronDown className="w-5 h-5 text-gray-400" />
                                                )}
                                            </div>
                                        </button>

                                        {expandedSections.has(category.id) && (
                                            <div className="p-4 bg-gray-700/20 border-t border-gray-700">
                                                <p className="text-gray-300 mb-4">{category.description}</p>

                                                <div className="flex items-center justify-between mb-4">
                                                    <span className="text-sm text-gray-400">Enable this category</span>
                                                    <button
                                                        onClick={() => updateCategory(category.id, !category.enabled)}
                                                        disabled={category.required}
                                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${category.enabled ? 'bg-primary' : 'bg-gray-600'
                                                            } ${category.required ? 'opacity-50 cursor-not-allowed' : ''}`}
                                                    >
                                                        <span
                                                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${category.enabled ? 'translate-x-6' : 'translate-x-1'
                                                                }`}
                                                        />
                                                    </button>
                                                </div>

                                                <div className="bg-gray-800 rounded-lg p-3">
                                                    <p className="text-xs text-gray-500 mb-2 uppercase tracking-wider">Cookies in this category</p>
                                                    <div className="flex flex-wrap gap-2">
                                                        {category.cookies.map((cookie) => (
                                                            <span
                                                                key={cookie}
                                                                className="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded font-mono"
                                                            >
                                                                {cookie}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Banner Preview */}
                        <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                            <h2 className="text-xl font-semibold text-white mb-2">Banner Preview</h2>
                            <p className="text-gray-400 text-sm mb-6">Preview how the cookie consent banner will appear to users.</p>

                            <div className="bg-gray-900 rounded-lg p-4 border border-gray-600 relative">
                                {bannerSettings.enabled && (
                                    <div className={`${bannerSettings.position === 'top' ? 'mb-4' : 'mt-4'} bg-gray-800 rounded-lg p-4 border border-gray-700`}>
                                        <div className="flex items-start space-x-3">
                                            <Cookie className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                                            <div className="flex-1">
                                                <p className="text-sm text-gray-300 mb-3">{bannerSettings.bannerText}</p>
                                                <div className="flex flex-wrap gap-2">
                                                    <button className="px-3 py-1.5 bg-primary text-white text-sm rounded hover:bg-primary/90 transition-colors">
                                                        {bannerSettings.buttonTextAccept}
                                                    </button>
                                                    {bannerSettings.rejectAllButton && (
                                                        <button className="px-3 py-1.5 bg-gray-700 text-white text-sm rounded hover:bg-gray-600 transition-colors">
                                                            {bannerSettings.buttonTextReject}
                                                        </button>
                                                    )}
                                                    {bannerSettings.customizeButton && (
                                                        <button className="px-3 py-1.5 border border-gray-600 text-gray-300 text-sm rounded hover:bg-gray-700 transition-colors">
                                                            {bannerSettings.buttonTextCustomize}
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                <div className="text-center py-8 text-gray-500 text-sm">
                                    Website Content Preview
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar - Stats & Settings */}
                    <div className="space-y-6">
                        {/* Stats */}
                        <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                            <h3 className="text-lg font-semibold text-white mb-4">Consent Statistics</h3>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-400">Total Consents</span>
                                    <span className="text-white font-semibold">1,234</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-400">Accept All</span>
                                    <span className="text-green-400 font-semibold">892 (72.3%)</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-400">Custom Selection</span>
                                    <span className="text-blue-400 font-semibold">245 (19.9%)</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-400">Reject Non-Essential</span>
                                    <span className="text-yellow-400 font-semibold">97 (7.8%)</span>
                                </div>
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                            <h3 className="text-lg font-semibold text-white mb-4">Cookie Stats</h3>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-400">Total Cookies</span>
                                    <span className="text-white font-semibold">{categories.reduce((acc, cat) => acc + cat.cookies.length, 0)}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-400">Categories</span>
                                    <span className="text-white font-semibold">{categories.length}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-400">Consent Version</span>
                                    <span className="text-white font-semibold">{consentSettings.version}</span>
                                </div>
                            </div>
                        </div>

                        {/* Banner Settings */}
                        <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                            <div className="flex items-center space-x-2 mb-4">
                                <Settings className="w-5 h-5 text-primary" />
                                <h3 className="text-lg font-semibold text-white">Banner Settings</h3>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-400 text-sm">Enable Banner</span>
                                    <button
                                        onClick={() => setBannerSettings(prev => ({ ...prev, enabled: !prev.enabled }))}
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${bannerSettings.enabled ? 'bg-primary' : 'bg-gray-600'
                                            }`}
                                    >
                                        <span
                                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${bannerSettings.enabled ? 'translate-x-6' : 'translate-x-1'
                                                }`}
                                        />
                                    </button>
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Position</label>
                                    <select
                                        value={bannerSettings.position}
                                        onChange={(e) => setBannerSettings(prev => ({ ...prev, position: e.target.value as 'top' | 'bottom' }))}
                                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-primary"
                                    >
                                        <option value="top">Top of Page</option>
                                        <option value="bottom">Bottom of Page</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Banner Text</label>
                                    <textarea
                                        value={bannerSettings.bannerText}
                                        onChange={(e) => setBannerSettings(prev => ({ ...prev, bannerText: e.target.value }))}
                                        rows={3}
                                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-primary resize-none"
                                    />
                                </div>

                                <div className="grid grid-cols-3 gap-2">
                                    <div>
                                        <label className="block text-xs text-gray-500 mb-1">Accept</label>
                                        <input
                                            type="text"
                                            value={bannerSettings.buttonTextAccept}
                                            onChange={(e) => setBannerSettings(prev => ({ ...prev, buttonTextAccept: e.target.value }))}
                                            className="w-full px-2 py-1.5 bg-gray-700 border border-gray-600 rounded text-white text-xs focus:outline-none focus:border-primary"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs text-gray-500 mb-1">Reject</label>
                                        <input
                                            type="text"
                                            value={bannerSettings.buttonTextReject}
                                            onChange={(e) => setBannerSettings(prev => ({ ...prev, buttonTextReject: e.target.value }))}
                                            className="w-full px-2 py-1.5 bg-gray-700 border border-gray-600 rounded text-white text-xs focus:outline-none focus:border-primary"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs text-gray-500 mb-1">Customize</label>
                                        <input
                                            type="text"
                                            value={bannerSettings.buttonTextCustomize}
                                            onChange={(e) => setBannerSettings(prev => ({ ...prev, buttonTextCustomize: e.target.value }))}
                                            className="w-full px-2 py-1.5 bg-gray-700 border border-gray-600 rounded text-white text-xs focus:outline-none focus:border-primary"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Recent Consent Log */}
                        <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                            <h3 className="text-lg font-semibold text-white mb-4">Recent Consent</h3>
                            <div className="space-y-3">
                                {consentLog.map((log) => (
                                    <div key={log.id} className="bg-gray-700/50 rounded-lg p-3">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-sm text-gray-300">{log.userId === 'anonymous' ? 'Anonymous' : log.userId.slice(0, 8) + '...'}</span>
                                            <span className="text-xs text-gray-500">{formatDate(log.timestamp)}</span>
                                        </div>
                                        <div className="flex flex-wrap gap-1">
                                            {Object.entries(log.consent).filter(([key]) => key !== 'timestamp' && key !== 'version').map(([key, value]) => (
                                                <span
                                                    key={key}
                                                    className={`px-1.5 py-0.5 text-xs rounded ${value
                                                            ? 'bg-green-900/50 text-green-400'
                                                            : 'bg-gray-600 text-gray-400'
                                                        }`}
                                                >
                                                    {key.charAt(0).toUpperCase() + key.slice(1)}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* GDPR Compliance Info */}
                <div className="mt-8 bg-blue-900/20 border border-blue-700/50 rounded-lg p-6">
                    <div className="flex items-start space-x-3">
                        <Shield className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" />
                        <div>
                            <h3 className="text-lg font-semibold text-blue-300">GDPR Compliance</h3>
                            <p className="text-gray-300 text-sm mt-1">
                                Under GDPR, you must obtain explicit consent before setting non-essential cookies.
                                Users have the right to withdraw consent at any time, access their data, and request deletion.
                                Consent records should be retained for legal compliance.
                            </p>
                            <div className="flex items-center space-x-4 mt-4">
                                <Button size="sm" variant="outline" className="border-blue-600 text-blue-400 hover:bg-blue-900/50">
                                    Export Consent Records
                                </Button>
                                <Button size="sm" variant="outline" className="border-blue-600 text-blue-400 hover:bg-blue-900/50">
                                    Generate Compliance Report
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

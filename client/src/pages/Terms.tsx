import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, FileText, Shield, Users, Scale, AlertTriangle, Mail, Phone } from 'lucide-react';

export const Terms: React.FC = () => {
    const navigate = useNavigate();

    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white py-8">
            <div className="max-w-4xl mx-auto px-4">
                {/* Breadcrumb */}
                <Breadcrumb className="mb-8">
                    <BreadcrumbList>
                        <BreadcrumbItem>
                            <BreadcrumbLink onClick={() => navigate('/')}>Home</BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                            <BreadcrumbPage>Terms of Service</BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>

                {/* Back Button */}
                <Button
                    variant="ghost"
                    onClick={() => navigate('/')}
                    className="mb-6"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Home
                </Button>

                {/* Header */}
                <div className="text-center mb-12">
                    <div className="flex justify-center mb-4">
                        <FileText className="w-16 h-16 text-primary" />
                    </div>
                    <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
                    <p className="text-lg text-gray-200 max-w-2xl mx-auto">
                        Please read these terms of service carefully before using Saudi Horizon's B2B marketplace platform.
                    </p>
                    <p className="text-sm text-gray-400 mt-2">Last updated: December 28, 2024 • Effective: January 1, 2025</p>
                </div>

                {/* Table of Contents */}
                <Card className="mb-8">
                    <CardContent className="pt-6">
                        <h2 className="text-xl font-semibold mb-4">Table of Contents</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                            <button
                                onClick={() => scrollToSection('acceptance')}
                                className="text-left hover:text-primary transition-colors"
                            >
                                1. Acceptance of Terms
                            </button>
                            <button
                                onClick={() => scrollToSection('description')}
                                className="text-left hover:text-primary transition-colors"
                            >
                                2. Service Description
                            </button>
                            <button
                                onClick={() => scrollToSection('eligibility')}
                                className="text-left hover:text-primary transition-colors"
                            >
                                3. User Eligibility
                            </button>
                            <button
                                onClick={() => scrollToSection('accounts')}
                                className="text-left hover:text-primary transition-colors"
                            >
                                4. User Accounts
                            </button>
                            <button
                                onClick={() => scrollToSection('usage')}
                                className="text-left hover:text-primary transition-colors"
                            >
                                5. Acceptable Use
                            </button>
                            <button
                                onClick={() => scrollToSection('intellectual-property')}
                                className="text-left hover:text-primary transition-colors"
                            >
                                6. Intellectual Property
                            </button>
                            <button
                                onClick={() => scrollToSection('orders')}
                                className="text-left hover:text-primary transition-colors"
                            >
                                7. Orders and Transactions
                            </button>
                            <button
                                onClick={() => scrollToSection('liability')}
                                className="text-left hover:text-primary transition-colors"
                            >
                                8. Limitation of Liability
                            </button>
                            <button
                                onClick={() => scrollToSection('disputes')}
                                className="text-left hover:text-primary transition-colors"
                            >
                                9. Dispute Resolution
                            </button>
                            <button
                                onClick={() => scrollToSection('termination')}
                                className="text-left hover:text-primary transition-colors"
                            >
                                10. Termination
                            </button>
                            <button
                                onClick={() => scrollToSection('governing-law')}
                                className="text-left hover:text-primary transition-colors"
                            >
                                11. Governing Law
                            </button>
                            <button
                                onClick={() => scrollToSection('contact')}
                                className="text-left hover:text-primary transition-colors"
                            >
                                12. Contact Information
                            </button>
                        </div>
                    </CardContent>
                </Card>

                {/* Terms Content */}
                <div className="space-y-8 text-white">
                    <section id="acceptance">
                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                            <Shield className="w-6 h-6 text-primary" />
                            1. Acceptance of Terms
                        </h2>
                        <div className="space-y-4">
                            <p>
                                By accessing and using the Saudi Horizon website and services, you accept and agree to be bound by the terms and provision of this agreement.
                                If you do not agree to abide by the above, please do not use this service.
                            </p>
                            <p>
                                These Terms of Service ("Terms") govern your use of the Saudi Horizon B2B marketplace platform,
                                including all websites, applications, and services provided by Saudi Horizon.
                            </p>
                            <div className="bg-blue-900/30 p-4 rounded-lg border-l-4 border-blue-500">
                                <p className="text-sm text-gray-200">
                                    <strong className="text-blue-400">Important:</strong> This platform is intended exclusively for business-to-business transactions.
                                    Individual consumers should not use this service for personal purchases.
                                </p>
                            </div>
                        </div>
                    </section>

                    <Separator />

                    <section id="description">
                        <h2 className="text-2xl font-bold mb-4">2. Service Description</h2>
                        <div className="space-y-4">
                            <p>
                                Saudi Horizon provides a comprehensive B2B marketplace for construction machinery spare parts and equipment.
                                Our platform connects construction companies, equipment dealers, and maintenance contractors with quality products and services.
                            </p>
                            <h3 className="text-lg font-semibold">Services Include:</h3>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li><strong>Product Catalog:</strong> Extensive database of construction equipment parts and machinery</li>
                                <li><strong>Order Management:</strong> Secure ordering and transaction processing</li>
                                <li><strong>Technical Support:</strong> Expert assistance for product selection and usage</li>
                                <li><strong>Logistics Services:</strong> Shipping and delivery coordination</li>
                                <li><strong>Documentation:</strong> Technical specifications, manuals, and compliance certificates</li>
                                <li><strong>Communication Tools:</strong> Direct messaging and inquiry systems</li>
                            </ul>
                        </div>
                    </section>

                    <Separator />

                    <section id="eligibility">
                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                            <Users className="w-6 h-6 text-primary" />
                            3. User Eligibility
                        </h2>
                        <div className="space-y-4">
                            <p>To use Saudi Horizon services, you must:</p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>Be a registered business entity or authorized representative</li>
                                <li>Be at least 18 years of age</li>
                                <li>Have the legal authority to enter into binding agreements</li>
                                <li>Provide accurate and complete business information</li>
                                <li>Maintain current and valid contact information</li>
                                <li>Comply with all applicable laws and regulations</li>
                            </ul>
                            <div className="bg-amber-900/30 p-4 rounded-lg border-l-4 border-amber-500">
                                <p className="text-sm text-gray-200">
                                    <strong className="text-amber-400">Business Verification:</strong> Saudi Horizon reserves the right to verify business credentials
                                    and may require additional documentation to confirm eligibility.
                                </p>
                            </div>
                        </div>
                    </section>

                    <Separator />

                    <section id="accounts">
                        <h2 className="text-2xl font-bold mb-4">4. User Accounts</h2>
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold">Account Registration</h3>
                            <p>
                                You must create an account to access certain features of our platform. During registration,
                                you agree to provide accurate, current, and complete information and to update this information
                                as necessary to maintain its accuracy.
                            </p>

                            <h3 className="text-lg font-semibold">Account Security</h3>
                            <p>You are responsible for:</p>
                            <ul className="list-disc list-inside space-y-1 ml-4">
                                <li>Maintaining the confidentiality of your account credentials</li>
                                <li>All activities that occur under your account</li>
                                <li>Notifying us immediately of any unauthorized use</li>
                                <li>Ensuring only authorized personnel access your account</li>
                            </ul>

                            <h3 className="text-lg font-semibold">Account Suspension</h3>
                            <p>
                                We reserve the right to suspend or terminate accounts that violate these terms or engage
                                in fraudulent or suspicious activities.
                            </p>
                        </div>
                    </section>

                    <Separator />

                    <section id="usage">
                        <h2 className="text-2xl font-bold mb-4">5. Acceptable Use</h2>
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold">Permitted Use</h3>
                            <p>You may use our services solely for legitimate business purposes, including:</p>
                            <ul className="list-disc list-inside space-y-1 ml-4">
                                <li>Purchasing construction equipment and spare parts</li>
                                <li>Conducting product research and comparisons</li>
                                <li>Communicating with suppliers and service providers</li>
                                <li>Accessing technical documentation and support</li>
                            </ul>

                            <h3 className="text-lg font-semibold">Prohibited Activities</h3>
                            <p>You agree not to:</p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li>Use the service for any illegal or unauthorized purpose</li>
                                <li>Transmit harmful, threatening, or offensive content</li>
                                <li>Attempt to gain unauthorized access to our systems</li>
                                <li>Interfere with or disrupt service availability</li>
                                <li>Reverse engineer or copy our proprietary technology</li>
                                <li>Use automated tools to access our services without permission</li>
                                <li>Share account credentials with unauthorized users</li>
                                <li>Submit false or misleading information</li>
                            </ul>
                        </div>
                    </section>

                    <Separator />

                    <section id="intellectual-property">
                        <h2 className="text-2xl font-bold mb-4">6. Intellectual Property</h2>
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold">Saudi Horizon IP</h3>
                            <p>
                                All content, features, and functionality of our platform, including but not limited to text,
                                graphics, logos, icons, images, audio clips, digital downloads, and software, are owned by
                                Saudi Horizon or its licensors and are protected by copyright, trademark, and other intellectual property laws.
                            </p>

                            <h3 className="text-lg font-semibold">User Content</h3>
                            <p>
                                By submitting content to our platform, you grant Saudi Horizon a non-exclusive, royalty-free,
                                perpetual, and worldwide license to use, display, and distribute such content in connection
                                with our services.
                            </p>

                            <h3 className="text-lg font-semibold">Product Information</h3>
                            <p>
                                Product specifications, images, and documentation provided by manufacturers remain the property
                                of the respective manufacturers and are used with permission.
                            </p>
                        </div>
                    </section>

                    <Separator />

                    <section id="orders">
                        <h2 className="text-2xl font-bold mb-4">7. Orders and Transactions</h2>
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold">Order Acceptance</h3>
                            <p>
                                All orders are subject to acceptance and availability. We reserve the right to refuse or cancel
                                orders for any reason, including but not limited to product availability, errors in product information,
                                or payment issues.
                            </p>

                            <h3 className="text-lg font-semibold">Pricing and Payment</h3>
                            <ul className="list-disc list-inside space-y-1 ml-4">
                                <li>All prices are subject to change without notice</li>
                                <li>Payment terms are specified in individual agreements</li>
                                <li>Late payments may incur additional charges</li>
                                <li>All applicable taxes are additional to quoted prices</li>
                            </ul>

                            <h3 className="text-lg font-semibold">Shipping and Delivery</h3>
                            <p>
                                Delivery schedules are estimates only. We are not liable for delays caused by factors beyond
                                our reasonable control, including but not limited to weather, transportation issues, or supplier delays.
                            </p>

                            <h3 className="text-lg font-semibold">Returns and Warranties</h3>
                            <p>
                                Return policies and warranty terms vary by product and manufacturer. Please refer to specific
                                product documentation or contact our sales team for details.
                            </p>
                        </div>
                    </section>

                    <Separator />

                    <section id="liability">
                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                            <Scale className="w-6 h-6 text-primary" />
                            8. Limitation of Liability
                        </h2>
                        <div className="space-y-4">
                            <p>
                                To the maximum extent permitted by applicable law, Saudi Horizon shall not be liable for any
                                indirect, incidental, special, consequential, or punitive damages, including but not limited to
                                loss of profits, data, or business interruption.
                            </p>

                            <h3 className="text-lg font-semibold">Direct Damages</h3>
                            <p>
                                Our total liability for any claim arising out of or relating to these terms or our services
                                shall not exceed the amount paid by you for the specific service giving rise to the claim
                                in the 12 months preceding the claim.
                            </p>

                            <h3 className="text-lg font-semibold">Product Liability</h3>
                            <p>
                                We act as a marketplace facilitator and are not responsible for the quality, safety, or performance
                                of products supplied by manufacturers. Product warranties are provided by the respective manufacturers.
                            </p>

                            <div className="bg-red-900/30 p-4 rounded-lg border-l-4 border-red-500">
                                <div className="flex items-start gap-3">
                                    <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5" />
                                    <div>
                                        <p className="font-semibold text-red-400">Critical Equipment Notice</p>
                                        <p className="text-sm text-gray-200">
                                            Construction equipment and spare parts are critical to safety and operations.
                                            Users must verify product specifications and compliance with local regulations before use.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <Separator />

                    <section id="disputes">
                        <h2 className="text-2xl font-bold mb-4">9. Dispute Resolution</h2>
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold">Informal Resolution</h3>
                            <p>
                                We encourage you to contact us first to seek a resolution for any disputes. Most issues can be
                                resolved through our customer service team.
                            </p>

                            <h3 className="text-lg font-semibold">Mediation</h3>
                            <p>
                                If informal resolution is not possible, disputes may be submitted to mediation before pursuing
                                formal legal action. The mediation shall be conducted in Dubai, UAE.
                            </p>

                            <h3 className="text-lg font-semibold">Arbitration</h3>
                            <p>
                                Any disputes that cannot be resolved through mediation shall be resolved through binding
                                arbitration in accordance with the rules of the Dubai International Arbitration Centre.
                            </p>
                        </div>
                    </section>

                    <Separator />

                    <section id="termination">
                        <h2 className="text-2xl font-bold mb-4">10. Termination</h2>
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold">Termination by User</h3>
                            <p>
                                You may terminate your account at any time by contacting our customer service team.
                                Termination will not affect orders already placed or services already provided.
                            </p>

                            <h3 className="text-lg font-semibold">Termination by Saudi Horizon</h3>
                            <p>
                                We may terminate or suspend your account immediately, without prior notice or liability,
                                for any reason including but not limited to breach of these terms.
                            </p>

                            <h3 className="text-lg font-semibold">Effect of Termination</h3>
                            <p>
                                Upon termination, your right to use our services ceases immediately. All provisions of
                                these terms that by their nature should survive termination shall remain in effect.
                            </p>
                        </div>
                    </section>

                    <Separator />

                    <section id="governing-law">
                        <h2 className="text-2xl font-bold mb-4">11. Governing Law</h2>
                        <div className="space-y-4">
                            <p>
                                These Terms of Service shall be governed by and construed in accordance with the laws
                                of the United Arab Emirates, without regard to its conflict of law provisions.
                            </p>
                            <p>
                                Any legal action or proceeding arising under these terms will be brought exclusively
                                in the courts of Dubai, UAE, and you hereby consent to personal jurisdiction and venue therein.
                            </p>
                            <p>
                                This governing law provision shall survive any termination or expiration of these terms.
                            </p>
                        </div>
                    </section>

                    <Separator />

                    <section id="contact">
                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                            <Mail className="w-6 h-6 text-primary" />
                            12. Contact Information
                        </h2>
                        <div className="space-y-4">
                            <p>
                                If you have any questions about these Terms of Service, please contact us:
                            </p>

                            <div className="bg-gray-800 p-6 rounded-lg">
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3">
                                        <Mail className="w-5 h-5 text-primary" />
                                        <span className="text-white">Email: legal@machinehub.com</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Phone className="w-5 h-5 text-primary" />
                                        <span className="text-white">Phone: +971 50 123 4567</span>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Shield className="w-5 h-5 text-primary mt-0.5" />
                                        <div>
                                            <p className="font-semibold text-white">Legal Department</p>
                                            <p className="text-sm text-gray-400">Saudi Horizon, Dubai, UAE</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <p className="text-sm text-gray-400">
                                For urgent legal matters, please call our legal department directly.
                            </p>
                        </div>
                    </section>
                </div>

                {/* Footer Actions */}
                <div className="text-center mt-12 pt-8 border-t border-gray-700">
                    <p className="text-sm text-gray-400 mb-4">
                        These terms of service were last updated on December 28, 2024.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                            onClick={() => navigate('/contact')}
                        >
                            Contact Legal Team
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => navigate('/privacy')}
                        >
                            View Privacy Policy
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

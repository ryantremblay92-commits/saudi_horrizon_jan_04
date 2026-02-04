import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Shield, Eye, Lock, Users, Mail, Phone } from 'lucide-react';

export const Privacy: React.FC = () => {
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
                            <BreadcrumbPage>Privacy Policy</BreadcrumbPage>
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
                        <Shield className="w-16 h-16 text-primary" />
                    </div>
                    <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
                    <p className="text-lg text-gray-200 max-w-2xl mx-auto">
                        Your privacy is important to us. This policy explains how Saudi Horizon collects,
                        uses, and protects your personal information.
                    </p>
                    <p className="text-sm text-gray-400 mt-2">Last updated: December 28, 2024</p>
                </div>

                {/* Table of Contents */}
                <Card className="mb-8">
                    <CardContent className="pt-6">
                        <h2 className="text-xl font-semibold mb-4">Table of Contents</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                            <button
                                onClick={() => scrollToSection('information-collection')}
                                className="text-left hover:text-primary transition-colors"
                            >
                                1. Information We Collect
                            </button>
                            <button
                                onClick={() => scrollToSection('information-use')}
                                className="text-left hover:text-primary transition-colors"
                            >
                                2. How We Use Your Information
                            </button>
                            <button
                                onClick={() => scrollToSection('information-sharing')}
                                className="text-left hover:text-primary transition-colors"
                            >
                                3. Information Sharing
                            </button>
                            <button
                                onClick={() => scrollToSection('data-security')}
                                className="text-left hover:text-primary transition-colors"
                            >
                                4. Data Security
                            </button>
                            <button
                                onClick={() => scrollToSection('cookies')}
                                className="text-left hover:text-primary transition-colors"
                            >
                                5. Cookies and Tracking
                            </button>
                            <button
                                onClick={() => scrollToSection('user-rights')}
                                className="text-left hover:text-primary transition-colors"
                            >
                                6. Your Rights
                            </button>
                            <button
                                onClick={() => scrollToSection('international-transfers')}
                                className="text-left hover:text-primary transition-colors"
                            >
                                7. International Data Transfers
                            </button>
                            <button
                                onClick={() => scrollToSection('contact-us')}
                                className="text-left hover:text-primary transition-colors"
                            >
                                8. Contact Us
                            </button>
                        </div>
                    </CardContent>
                </Card>

                {/* Privacy Policy Content */}
                <div className="space-y-8 text-white">
                    <section id="information-collection">
                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                            <Eye className="w-6 h-6 text-primary" />
                            1. Information We Collect
                        </h2>
                        <div className="space-y-4">
                            <p>
                                Saudi Horizon collects information you provide directly to us, information we obtain automatically
                                when you use our services, and information from third-party sources.
                            </p>

                            <h3 className="text-lg font-semibold">Personal Information You Provide</h3>
                            <ul className="list-disc list-inside space-y-1 ml-4">
                                <li>Contact information (name, email address, phone number, company)</li>
                                <li>Account information (username, password)</li>
                                <li>Business information (company details, industry, location)</li>
                                <li>Communication preferences and marketing consents</li>
                                <li>Inquiry and order information</li>
                            </ul>

                            <h3 className="text-lg font-semibold">Information Collected Automatically</h3>
                            <ul className="list-disc list-inside space-y-1 ml-4">
                                <li>Device information (IP address, browser type, operating system)</li>
                                <li>Usage data (pages visited, time spent, click patterns)</li>
                                <li>Location information (approximate location based on IP)</li>
                                <li>Cookies and similar tracking technologies</li>
                            </ul>
                        </div>
                    </section>

                    <Separator />

                    <section id="information-use">
                        <h2 className="text-2xl font-bold mb-4">2. How We Use Your Information</h2>
                        <div className="space-y-4">
                            <p>We use the information we collect for the following purposes:</p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li><strong>Service Provision:</strong> To provide, maintain, and improve our B2B marketplace services</li>
                                <li><strong>Communication:</strong> To respond to your inquiries, provide customer support, and send important updates</li>
                                <li><strong>Personalization:</strong> To customize your experience and provide relevant product recommendations</li>
                                <li><strong>Marketing:</strong> To send promotional materials and industry updates (with your consent)</li>
                                <li><strong>Legal Compliance:</strong> To comply with legal obligations and protect our rights</li>
                                <li><strong>Analytics:</strong> To analyze usage patterns and improve our services</li>
                                <li><strong>Security:</strong> To detect and prevent fraud, abuse, and security incidents</li>
                            </ul>
                        </div>
                    </section>

                    <Separator />

                    <section id="information-sharing">
                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                            <Users className="w-6 h-6 text-primary" />
                            3. Information Sharing
                        </h2>
                        <div className="space-y-4">
                            <p>We do not sell, trade, or otherwise transfer your personal information to third parties, except in the following circumstances:</p>

                            <h3 className="text-lg font-semibold">Business Partners</h3>
                            <p>We may share information with trusted business partners who assist us in operating our website, conducting our business, or servicing you, provided they agree to keep this information confidential.</p>

                            <h3 className="text-lg font-semibold">Service Providers</h3>
                            <p>We may employ third-party companies and individuals to facilitate our services, provide services on our behalf, perform website-related services, or assist us in analyzing how our services are used.</p>

                            <h3 className="text-lg font-semibold">Legal Requirements</h3>
                            <p>We may disclose your information if required to do so by law or in response to valid legal processes, such as a court order or subpoena.</p>

                            <h3 className="text-lg font-semibold">Business Transfers</h3>
                            <p>In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of that transaction.</p>
                        </div>
                    </section>

                    <Separator />

                    <section id="data-security">
                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                            <Lock className="w-6 h-6 text-primary" />
                            4. Data Security
                        </h2>
                        <div className="space-y-4">
                            <p>
                                Saudi Horizon implements appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include:
                            </p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li><strong>Encryption:</strong> Data transmission and storage using industry-standard encryption</li>
                                <li><strong>Access Controls:</strong> Limited access to personal information on a need-to-know basis</li>
                                <li><strong>Regular Audits:</strong> Periodic security assessments and vulnerability testing</li>
                                <li><strong>Employee Training:</strong> Security awareness training for all personnel</li>
                                <li><strong>Incident Response:</strong> Procedures for responding to security incidents</li>
                                <li><strong>Data Minimization:</strong> Collection and retention of only necessary information</li>
                            </ul>
                            <p>
                                While we strive to protect your information, no method of transmission over the internet or electronic storage is 100% secure. We cannot guarantee absolute security.
                            </p>
                        </div>
                    </section>

                    <Separator />

                    <section id="cookies">
                        <h2 className="text-2xl font-bold mb-4">5. Cookies and Tracking Technologies</h2>
                        <div className="space-y-4">
                            <p>
                                We use cookies and similar tracking technologies to enhance your browsing experience, analyze site traffic, and personalize content.
                            </p>

                            <h3 className="text-lg font-semibold">Types of Cookies We Use</h3>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li><strong>Essential Cookies:</strong> Required for basic website functionality</li>
                                <li><strong>Analytics Cookies:</strong> Help us understand how visitors use our site</li>
                                <li><strong>Functional Cookies:</strong> Remember your preferences and settings</li>
                                <li><strong>Marketing Cookies:</strong> Used to deliver relevant advertisements</li>
                            </ul>

                            <p>You can control cookie preferences through your browser settings. However, disabling certain cookies may affect website functionality.</p>
                        </div>
                    </section>

                    <Separator />

                    <section id="user-rights">
                        <h2 className="text-2xl font-bold mb-4">6. Your Rights</h2>
                        <div className="space-y-4">
                            <p>You have the following rights regarding your personal information:</p>
                            <ul className="list-disc list-inside space-y-2 ml-4">
                                <li><strong>Access:</strong> Request access to your personal information</li>
                                <li><strong>Rectification:</strong> Request correction of inaccurate information</li>
                                <li><strong>Erasure:</strong> Request deletion of your personal information</li>
                                <li><strong>Restriction:</strong> Request limitation of processing in certain circumstances</li>
                                <li><strong>Portability:</strong> Request transfer of your data in a structured format</li>
                                <li><strong>Objection:</strong> Object to processing based on legitimate interests</li>
                                <li><strong>Withdraw Consent:</strong> Withdraw consent for marketing communications</li>
                            </ul>
                            <p>To exercise these rights, please contact us using the information provided below.</p>
                        </div>
                    </section>

                    <Separator />

                    <section id="international-transfers">
                        <h2 className="text-2xl font-bold mb-4">7. International Data Transfers</h2>
                        <div className="space-y-4">
                            <p>
                                Your information may be transferred to and processed in countries other than your country of residence.
                                We ensure appropriate safeguards are in place to protect your information during such transfers.
                            </p>
                            <p>
                                When we transfer data internationally, we comply with applicable data protection laws and implement
                                appropriate safeguards such as standard contractual clauses or adequacy decisions.
                            </p>
                        </div>
                    </section>

                    <Separator />

                    <section id="contact-us">
                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                            <Mail className="w-6 h-6 text-primary" />
                            8. Contact Us
                        </h2>
                        <div className="space-y-4">
                            <p>
                                If you have any questions about this Privacy Policy or our data practices, please contact us:
                            </p>

                            <div className="bg-gray-800 p-6 rounded-lg">
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3">
                                        <Mail className="w-5 h-5 text-primary" />
                                        <span className="text-white">Email: privacy@machinehub.com</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Phone className="w-5 h-5 text-primary" />
                                        <span className="text-white">Phone: +971 50 123 4567</span>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Shield className="w-5 h-5 text-primary mt-0.5" />
                                        <div>
                                            <p className="font-semibold text-white">Data Protection Officer</p>
                                            <p className="text-sm text-gray-400">Saudi Horizon, Dubai, UAE</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <p className="text-sm text-gray-400">
                                We will respond to your inquiry within 30 days of receipt.
                            </p>
                        </div>
                    </section>
                </div>

                {/* Footer Actions */}
                <div className="text-center mt-12 pt-8 border-t border-gray-700">
                    <p className="text-sm text-gray-400 mb-4">
                        This privacy policy was last updated on December 28, 2024.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                            onClick={() => navigate('/contact')}
                        >
                            Contact Us
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => navigate('/terms')}
                        >
                            View Terms of Service
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

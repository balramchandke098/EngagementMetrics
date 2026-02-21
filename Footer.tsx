
import React from 'react';

const FooterLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
    <li>
        <a href={href} className="text-gray-400 hover:text-white transition-colors duration-200">{children}</a>
    </li>
);

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="border-t border-gray-700 pt-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
                <div>
                    <h4 className="font-bold text-white mb-4">Product</h4>
                    <ul className="space-y-3">
                        <FooterLink href="#">Features</FooterLink>
                        <FooterLink href="#">Pricing</FooterLink>
                        <FooterLink href="#">API Docs</FooterLink>
                        <FooterLink href="#">Changelog</FooterLink>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-white mb-4">Company</h4>
                    <ul className="space-y-3">
                        <FooterLink href="#">About Us</FooterLink>
                        <FooterLink href="#">Careers</FooterLink>
                        <FooterLink href="#">Blog</FooterLink>
                        <FooterLink href="#">Press Kit</FooterLink>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-white mb-4">Resources</h4>
                    <ul className="space-y-3">
                        <FooterLink href="#">Help Center</FooterLink>
                        <FooterLink href="#">Community</FooterLink>
                        <FooterLink href="#">Tutorials</FooterLink>
                        <FooterLink href="#">Status</FooterLink>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-white mb-4">Legal</h4>
                    <ul className="space-y-3">
                        <FooterLink href="#">Privacy Policy</FooterLink>
                        <FooterLink href="#">Terms of Service</FooterLink>
                        <FooterLink href="#">Cookie Policy</FooterLink>
                        <FooterLink href="#">GDPR</FooterLink>
                    </ul>
                </div>
            </div>
            <div className="text-center text-gray-500 border-t border-gray-700 pt-6">
                <p>&copy; {currentYear} EngagementMetrics. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;

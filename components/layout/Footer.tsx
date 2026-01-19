import Link from 'next/link';

const footerLinks = [
    {
        title: 'Quick Links',
        links: [
            { href: '/events', label: 'Events' },
            { href: '/schedule', label: 'Schedule' },
            { href: '/auth/register', label: 'Register' }
        ]
    },
    {
        title: 'Categories',
        links: [
            { href: '/events?category=technical', label: 'Technical' },
            { href: '/events?category=cultural', label: 'Cultural' },
            { href: '/events?category=sports', label: 'Sports' }
        ]
    }
];

export function Footer() {
    return (
        <footer className="bg-[#050509] border-t border-[#1A1B25]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-xl font-bold text-white">
                                Astro<span className="text-[#00D9FF]">nix</span>
                            </span>
                            <span className="text-lg">🚀</span>
                        </div>
                        <p className="text-[#A0A0B0] text-sm max-w-xs">
                            The ultimate multi-event fest experience. Join us for three days of innovation, culture, and competition.
                        </p>
                        <div className="flex gap-4 mt-4">
                            <span className="text-sm text-[#606070]">March 15-17, 2024</span>
                            <span className="text-sm text-[#606070]">•</span>
                            <span className="text-sm text-[#606070]">Main Campus</span>
                        </div>
                    </div>

                    {/* Links */}
                    {footerLinks.map((section) => (
                        <div key={section.title}>
                            <h3 className="text-sm font-semibold text-white mb-4">{section.title}</h3>
                            <ul className="space-y-2">
                                {section.links.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-[#A0A0B0] hover:text-white transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom */}
                <div className="mt-12 pt-8 border-t border-[#1A1B25] flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-[#606070]">
                        © 2024 Astronix. All rights reserved.
                    </p>
                    <p className="text-sm text-[#606070]">
                        Made with ❤️ for the fest
                    </p>
                </div>
            </div>
        </footer>
    );
}

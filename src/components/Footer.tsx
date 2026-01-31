import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-white dark:bg-[#0a0a0a] border-t border-gray-100 dark:border-gray-900 pt-20 pb-10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
                    <div>
                        <h5 className="font-bold uppercase tracking-widest text-xs text-primary mb-6">Address</h5>
                        <p className="text-gray-600 dark:text-gray-400">Malappuram, Kerala<br />Trivandrum, India</p>
                    </div>
                    <div>
                        <h5 className="font-bold uppercase tracking-widest text-xs text-primary mb-6">Contact</h5>
                        <p className="text-gray-600 dark:text-gray-400">faslurahman9745@gmail.com<br />+91 7909208975</p>
                    </div>
                    <div>
                        <h5 className="font-bold uppercase tracking-widest text-xs text-primary mb-6">Newsletter</h5>
                        <div className="flex border-b border-gray-200 dark:border-gray-800 pb-2">
                            <input className="bg-transparent border-none focus:ring-0 p-0 text-sm w-full outline-none text-gray-700 dark:text-gray-300 placeholder-gray-400" placeholder="Email Address" type="email" />
                            <button className="material-icons-outlined text-primary font-bold">→</button>
                        </div>
                    </div>
                    <div>
                        <h5 className="font-bold uppercase tracking-widest text-xs text-primary mb-6">Follow Me</h5>
                        <div className="flex gap-4 text-sm font-bold text-gray-500">
                            <a href="#" className="hover:text-primary transition-colors">LN</a>
                            <a href="#" className="hover:text-primary transition-colors">GH</a>
                            <a href="#" className="hover:text-primary transition-colors">IG</a>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center border-t border-gray-100 dark:border-gray-900 pt-10 text-gray-500 text-sm">
                    <p>© 2026 Faslu Rahman. All rights reserved.</p>
                    <div className="flex gap-8 mt-4 md:mt-0">
                        <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
                        <a className="hover:text-primary transition-colors" href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

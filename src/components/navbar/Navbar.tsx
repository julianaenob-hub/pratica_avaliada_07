import { useState } from 'react';
import { Link } from 'react-router-dom';
import { List, X } from '@phosphor-icons/react';

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 left-0 w-full bg-white border-b border-slate-200 z-50">
            <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
                {/* Logo */}
                <Link to="/">
                    <img src="https://ik.imagekit.io/5vuiz7ql2/logo_startup.svg?updatedAt=1787061522520" alt="TechNexus Logo" className="h-8 w-auto object-contain" />
                </Link>

                {/* Menu Desktop */}
                <div className="hidden md:flex items-center gap-10 font-medium text-slate-700">
                    <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
                    <Link to="/about" className="hover:text-blue-600 transition-colors">Sobre Nós</Link>
                    <Link to="/contact" className="hover:text-blue-600 transition-colors">Contato</Link>
                </div>

                {/* Botão Mobile Hambúrguer */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-2xl text-slate-900 focus:outline-none"
                >
                    {isOpen ? <X /> : <List />}
                </button>
            </div>

            {/* Menu Mobile Dropdown */}
            {isOpen && (
                <div className="md:hidden bg-white border-b border-slate-200 px-6 py-4 flex flex-col gap-4 shadow-lg">
                    <Link
                        to="/"
                        onClick={() => setIsOpen(false)}
                        className="text-slate-700 font-medium hover:text-blue-600"
                    >
                        Home
                    </Link>
                    <Link
                        to="/about"
                        onClick={() => setIsOpen(false)}
                        className="text-slate-700 font-medium hover:text-blue-600"
                    >
                        Sobre Nós
                    </Link>
                    <Link
                        to="/contact"
                        onClick={() => setIsOpen(false)}
                        className="text-slate-700 font-medium hover:text-blue-600"
                    >
                        Contato
                    </Link>
                </div>
            )}
        </nav>
    );
}
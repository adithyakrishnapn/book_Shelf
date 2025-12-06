import React from 'react'
import { useLocation } from 'react-router-dom';

function Navbar() {
        const location = useLocation();
    return (
    <div>
        <nav className="bg-white shadow-md">
            <div className="max-w-6xl mx-auto px-4">
                <div className="flex justify-between">
                    <div className="flex space-x-4">
                        <div>
                            <a href="/" className="flex items-center py-5 px-2 text-gray-700 hover:text-gray-900">
                                <span className="font-bold text-xl">BookShelf</span>
                            </a>
                        </div>
                        <div>
                            <a href="/create" className={`${location.pathname === '/create' ? 'text-red-900' : 'text-gray-700'} flex items-center py-5 px-2 text-gray-700 hover:text-gray-900`} onClick={() => navigate('/create')}>
                                Create Book
                            </a>

                        </div>
                        <div>
                            <a href="/show" className={`${location.pathname === '/show' ? 'text-red-900' : 'text-gray-700'} flex items-center py-5 px-2 text-gray-700 hover:text-gray-900`}>
                                Show Books
                            </a>

                        </div>
                        <div>
                            <a href="/edit" className={`${location.pathname === '/edit' ? 'text-red-900' : 'text-gray-700'} flex items-center py-5 px-2 text-gray-700 hover:text-gray-900`}>
                                Manage Books
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    </div>
  )
}

export default Navbar
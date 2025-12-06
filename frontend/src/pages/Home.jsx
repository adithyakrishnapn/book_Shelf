import { React, useState, useEffect } from 'react';
import Spinner from '../components/Spinner';
import { GET } from '../lib/apiroutes';
import { useNavigate } from 'react-router-dom';
import Landing from '../components/Landing';

function Home() {
    const [books, setBooks] = useState([]);
    const [Loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        setLoading(true);
        GET('/books' + '?page=1&limit=6')
            .then((response) => {
                setBooks(response.data.books);
                setLoading(false);
            })
            .catch((error) => {
                console.log(error);
                setLoading(false);
            });
    }, []);

    return (
        <>
        <Landing />
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h1 className="text-4xl font-bold text-gray-800">Book Shelf</h1>
                            <p className="text-gray-600">Latest arrivals</p>
                        </div>
                        {Loading ? <Spinner /> : null}
                    </div>

                    {books.length === 0 && !Loading ? (
                        <div className="bg-white rounded-xl shadow-md p-8 text-center text-gray-600">
                            No books yet. Add one to get started.
                        </div>
                    ) : (
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {books.map((book) => (
                                <div
                                    key={book._id}
                                    className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
                                >
                                    <div className="h-48 bg-gray-100 overflow-hidden">
                                        {book.coverImage ? (
                                            <img
                                                src={import.meta.env.VITE_BACKEND_URL + '/uploads/' + book.coverImage}
                                                alt={book.title}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <div className="h-full w-full flex items-center justify-center text-gray-400 text-sm">
                                                No image
                                            </div>
                                        )}
                                    </div>
                                    <div className="p-5">
                                        <h2 className="text-xl font-semibold text-gray-800 mb-1">{book.title}</h2>
                                        <p className="text-gray-600">Author: {book.author}</p>
                                        <p className="text-gray-600">Year: {book.publishYear}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                    <div className='text-white flex justify-center mt-8'>
                        <button className='bg-violet-500 px-4 py-2 rounded' onClick={() => navigate('/show')}>View More</button>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Home
import React, { useEffect, useState } from 'react';
import { GET } from '../lib/apiroutes';
import { useNavigate } from 'react-router-dom';

function EditPage() {
    const [books, setBooks] = useState([]);
    const navigate = useNavigate();

    useEffect(()=>{
        GET('/books')
            .then((response) => {
                setBooks(response.data.books);
            })
            .catch((error) => {
                console.log(error);
            });
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
            <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl p-8">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-4xl font-bold text-gray-800">Manage Books</h1>
                        <p className="text-gray-600">Edit or delete existing entries</p>
                    </div>
                </div>

                {books.length === 0 ? (
                    <div className="bg-gray-50 border border-dashed border-gray-200 rounded-xl p-8 text-center text-gray-600">
                        No books found.
                    </div>
                ) : (
                    <div className="space-y-4">
                        {books.map((book) => (
                            <div
                                key={book._id}
                                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-50 border border-gray-200 rounded-xl p-5 shadow-sm"
                            >
                                <div>
                                    <h3 className="text-xl font-semibold text-gray-800">{book.title}</h3>
                                    <p className="text-gray-600">{book.author}</p>
                                    <p className="text-gray-500 text-sm">Year: {book.publishYear}</p>
                                </div>
                                <div className="flex gap-3">
                                    <button
                                        onClick={() => navigate(`/edit/${book._id}`)}
                                        className="bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-indigo-700 active:scale-95 transition-all shadow-sm"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => navigate(`/delete/${book._id}`)}
                                        className="bg-red-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-700 active:scale-95 transition-all shadow-sm"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default EditPage
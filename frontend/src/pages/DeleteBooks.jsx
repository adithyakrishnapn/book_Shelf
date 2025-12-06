import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { GET, DELETE } from '../lib/apiroutes';
function DeleteBooks() {
    const navigate = useNavigate();
    const params = useParams();
    const { id } = params;
    const [book, setBook] = useState({});

    useEffect(() => {
        GET('/books/' + id).then((response) => {
            setBook(response.data);
        });
    }, [id]);

    function handleDelete() {
        DELETE('/books/' + id)
            .then((response) => {
                console.log(response.data);
                alert('Book deleted successfully');
                navigate('/');
            })
            .catch((error) => {
                console.log(error);
                alert('Failed to delete book');
                navigate('/');
            });
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
            <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-xl p-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Delete Book</h1>
                <div className="flex flex-col items-center gap-4 mb-6">
                    <div className="h-48 w-full bg-gray-100 rounded-xl overflow-hidden">
                        {book.coverImage ? (
                            <img
                                src={import.meta.env.VITE_BACKEND_URL + '/uploads/' + book.coverImage}
                                alt={book.title}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <div className="h-full w-full flex items-center justify-center text-gray-400 text-sm">No image</div>
                        )}
                    </div>
                    <div className="text-center">
                        <h3 className="text-2xl font-semibold text-gray-800">{book.title}</h3>
                        <p className="text-gray-600">{book.author}</p>
                    </div>
                </div>
                <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-6">
                    This action cannot be undone. The book will be permanently removed.
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={handleDelete}
                        className="flex-1 bg-red-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-red-700 active:scale-95 transition-all shadow-md hover:shadow-lg"
                    >
                        Delete Book
                    </button>
                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className="flex-1 bg-gray-100 text-gray-800 font-semibold py-3 px-6 rounded-lg hover:bg-gray-200 active:scale-95 transition-all shadow-md"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
}

export default DeleteBooks
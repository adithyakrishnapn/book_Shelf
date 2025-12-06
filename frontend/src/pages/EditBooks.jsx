import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom';
import {GET, PUT} from '../lib/apiroutes';
import { redirect } from 'react-router-dom';

function EditBooks() {
    const params = useParams();
    const[coverImage, setCoverImage] = React.useState(null);
    const [title, setTitle] = React.useState('');
    const [author, setAuthor] = React.useState('');
    const [publishYear, setPublishYear] = React.useState('');
    const { id } = params;

    useEffect(() => {
        GET('/books/' + id)
        .then((response)=>{
            setCoverImage(response.data.coverImage);
            setTitle(response.data.title);
            setAuthor(response.data.author);
            setPublishYear(response.data.publishYear);
        })
    }, [])

    function handleSubmit(e){
        e.preventDefault();
        try{
            const formData = new FormData(e.target);
            PUT('/books/' + id, formData)
            .then((response)=>{
                console.log(response.data);
                alert('Book updated successfully');
                redirect('/');
            }).catch((error)=>{
                console.log(error);
                alert('Failed to update book');
                redirect('/');
            })
        }catch(err){
            console.log(err);
        }
    }
 
    return (
    <div className='min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4'>
        <div className='max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8'>
            <h1 className='text-4xl font-bold text-gray-800 mb-8 text-center'>Edit Book</h1>
            <form className='flex flex-col gap-6' encType='multipart/form-data' onSubmit={handleSubmit}>
                <div className='flex flex-col gap-2'>
                    <label className='text-sm font-semibold text-gray-700'>Cover Image</label>
                    <input 
                        type="file" 
                        name="coverImage" 
                        className='block w-full text-sm text-gray-500 file:mr-4 file:py-3 file:px-6 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer border border-gray-300 rounded-lg'
                    />
                </div>

                <div className='flex flex-col gap-2'>
                    <label className='text-sm font-semibold text-gray-700'>Title</label>
                    <input 
                        type="text" 
                        placeholder="Enter book title" 
                        name="title" 
                        value={title} 
                        onChange={(e)=>setTitle(e.target.value)}
                        className='px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition'
                    />
                </div>

                <div className='flex flex-col gap-2'>
                    <label className='text-sm font-semibold text-gray-700'>Author</label>
                    <input 
                        type="text" 
                        placeholder="Enter author name" 
                        name="author" 
                        value={author} 
                        onChange={(e)=>setAuthor(e.target.value)}
                        className='px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition'
                    />
                </div>

                <div className='flex flex-col gap-2'>
                    <label className='text-sm font-semibold text-gray-700'>Publish Year</label>
                    <input 
                        type="number" 
                        placeholder="Enter publish year" 
                        name="publishYear" 
                        value={publishYear} 
                        onChange={(e)=>setPublishYear(e.target.value)}
                        className='px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition'
                    />
                </div>

                <button 
                    type="submit"
                    className='mt-4 bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-indigo-700 active:scale-95 transition-all shadow-md hover:shadow-lg'
                >
                    Update Book
                </button>
            </form>
        </div>
    </div>
  )
}

export default EditBooks
import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToStoreBook } from '../../utility/AddToDb/AddToDb';

const BookDetails = () => {
    const { id } = useParams();
    const int = parseInt(id)
    // console.log(int)
    const data = useLoaderData();
    // console.log(data)
    const singleBook = data.find(book => book.bookId === int)
    // console.log(singleBook, 'saru')
    // console.log(typeof id, typeof singleBook)
    // console.log(id)
    const { bookName, image } = singleBook;

    const handleMarkAsRead = id =>{
        console.log('saru')

        addToStoreBook(id)
    }



    return (
        <div className='mt-2 w-3/4 mx-auto'>
            <h1>{bookName}</h1>
            <img className='w-50' src={image} alt="" />
            <button onClick={()=>handleMarkAsRead(id)} className="btn btn-accent m-2">Mark as Read</button>
            <button className="btn btn-info m-2">Add to WishList</button>
        </div>
    );
};

export default BookDetails;
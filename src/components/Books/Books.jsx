import React, { Suspense, useEffect, useState } from 'react';
import Book from '../Book/Book';

const Books = ({ data }) => {
    // console.log(data)


    const [allBooks, setAllBooks] = useState([]);

    // useEffect(()=>{
    //     fetch('booksData.json')
    //     .then(res => res.json())
    //     .then(data => setAllBooks(data))
    // },[])

    // console.log(allBooks)
    // const bookPromise = fetch('./booksData.json').then(res => res.json())



    return (
        <div>
            <h1>ami books</h1>
            {/* {
                allBooks.map(books => <Book key={books.bookId} books={books}></Book>)
            } */}
            <Suspense fallback={<span>Loading......</span>}>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                    {
                        data.map((singleBook => <Book key={singleBook.bookId} singleBook={singleBook}></Book>))
                    }
                </div>
            </Suspense>
        </div>
    );
};

export default Books;
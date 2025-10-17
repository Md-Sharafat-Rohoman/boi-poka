import React, { use } from 'react';
import { FaStarOfDavid } from 'react-icons/fa';
import { Link } from 'react-router';

const Book = ({ singleBook }) => {
    // console.log(singleBook)

    // const data = use(bookPromise)
    // console.log(data)
    const { bookId, author, bookName, category, image, publisher, rating, review, totalPages, yearOfPublishing, tags } = singleBook;


    return (
        <Link to={`/bookDetails/${bookId}`}>
            <div className="card bg-base-100 w-96 shadow-sm border-2 p-3">
                <figure className='p-4 bg-gray-100 w-2/3 mx-auto'>
                    <img className='h-[400px]  object-cover '
                        src={image}
                        alt="Shoes" />
                </figure>
                <div className="card-body">
                    <div className='flex justify-center gap-4'>
                        {
                            tags.map((tag) => <button className='btn'>{tag}</button>)
                        }
                    </div>
                    <h2 className="card-title">
                        {bookName}
                        <div className="badge badge-secondary">{yearOfPublishing}</div>
                    </h2>
                    <p>Book by : {publisher}</p>
                    <div className='border-t-2 border-dashed'></div>
                    <div className="card-actions justify-end">
                        <div className="badge badge-outline">{category}</div>
                        <div className="badge badge-outline">{rating} <FaStarOfDavid /> </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default Book;
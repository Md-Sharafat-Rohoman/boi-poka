import React from 'react';
import bookImage from '../../../public/asset/books.jpg'

const Bannar = () => {
    return (
        <div className='flex justify-between'>
            <div>
                <h1>hello world</h1>
                <button className='btn btn-primary'>show </button>
            </div>
            <div>
                <img src={bookImage} alt="" />
            </div>
        </div>
    );
};

export default Bannar;
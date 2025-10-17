import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { getStoreBook } from '../../utility/AddToDb/AddToDb';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import Book from '../../components/Book/Book';
import Books from '../../components/Books/Books';

const ReadList = () => {
    const [bookStore, setBookStore] = useState([]);
    const [sort, setSort] = useState('');


    const data = useLoaderData();
    console.log(data)

    useEffect(() => {
        const storedDataList = getStoreBook();
        // console.log(storedDataList)
        const convertedStoreBooks = storedDataList.map(id => parseInt(id));
        // setBookStore(storedDataList.map(book => parseInt(<Book key={book.bookId} singleBook={book}></Book>)))

        const myReadList = data.filter(book => convertedStoreBooks.includes(book.bookId));
        // console.log(myReadList)
        setBookStore(myReadList);

    }, [])


    const handleSort = (type) =>{
        setSort(type);
        if(type === 'pages'){
            const sortedByPages = [...bookStore].sort((a,b)=> a.totalPages-b.totalPages);
            setBookStore(sortedByPages);
        }
        if(type === 'pages'){
            const sortedByRatings = [...bookStore].sort((a,b)=> a.rating-b.rating)
            setBookStore(sortedByRatings)
        }
    }



    return (
        <div>
            <details className="dropdown">
                <summary className="btn m-1">Sort By : {sort? sort:''}</summary>
                <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                    <li><a onClick={()=>handleSort('pages')}>Pages</a></li>
                    <li><a onClick={()=>handleSort('ratings')}>Ratings</a></li>
                </ul>
            </details>
            <Tabs>
                <TabList>
                    <Tab>Read List Book</Tab>
                    <Tab>My Wish List</Tab>
                </TabList>

                <TabPanel>
                    <h2>Book i read : {bookStore.length}</h2>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4 w-3/4 mx-auto'>
                        {
                            bookStore.map(b => <Book key={b.bookId} singleBook={b}></Book>)
                        }
                    </div>
                </TabPanel>
                <TabPanel>
                    <h2>My Wish List</h2>
                </TabPanel>
            </Tabs>

        </div>
    );
};

export default ReadList;
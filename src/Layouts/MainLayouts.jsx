import React from 'react';
import Navbar from '../Components/Navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Components/Footer/Footer';

const MainLayouts = () => {
    return (
        <div className='min-h-lvh flex flex-col overflow-x-hidden'>
            <Navbar />
            <div className='flex-1 overflow-x-hidden'>
                <Outlet />
            </div>
            <Footer />
        </div>
    );
};

export default MainLayouts;
import React from 'react';
import Error from '../assets/error-404.png'

const PageError = () => {
    return (
        <div className='min-h-lvh w-full flex items-center justify-center'>
            <div>
                <img src={Error} alt="Error" />
            </div>
        </div>
    );
};

export default PageError;
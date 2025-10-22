import React from 'react';

const MyContainar = ({children, className}) => {
    return (
        <div className={`container mx-auto py-10 px-5 md:px-0 ${className}`}>
            {children}
        </div>
    );
};

export default MyContainar;
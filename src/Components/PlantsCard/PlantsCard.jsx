import React from 'react';
import Raging from '../../assets/star.png'
import { Link, useNavigate } from 'react-router';

const PlantsCard = ({ plant }) => {
    const { image, price, rating, plantName, plantId } = plant;

    // const navigate = useNavigate()
    
    const handleDetails = (id) => {
        console.log(id)
    }

    return (
        <div className='border p-5 rounded-md shadow-sm space-y-3'>
            <div className='w-full h-[300px] border border-gray-100 rounded-md'>
                <img className='mx-auto w-full h-full object-cover rounded-md' src={image} alt="" />
            </div>

            <div className='font-bold text-2xl'>
                <h1>{plantName}</h1>
            </div>

            <div className='flex items-center justify-between'>
                <p className='font-semibold md:text-xl '> {price} $</p>
                <p className='flex items-center font-semibold text-xl'>
                    <img className='w-5 h-5 mr-2' src={Raging} alt="" />
                    {rating}
                </p>
            </div>

            <div>
                <Link to={`/plants/${plantId}`}>
                    <button className='btn btn-outline'>View Details</button>
                </Link>
            </div>


        </div>
    );
};

export default PlantsCard;
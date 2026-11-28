import React from 'react';
import { assets } from '../assets/assets/frontend_assets/assets';
const OurPolicy = () => {
    return (
        <div className='flex flex-col sm:flex-row justify-around gap-12 text-center py-20 text-center py-20 sm:text-sm md:text-base text-gray-700 '>
            <div>
                <img src={assets.exchange_icon} className="w-10 m-auto mb-5" alt="exchange" />
                <p className='font-semibold'>Easy Exchange</p>

                <p className='text-gray-600'>We offers hassle free exchange policy</p>
            </div>
            <div>
                <img src={assets.quality_icon} className="w-10 m-auto mb-5" alt="exchange" />
                <p className='font-semibold'>7 Days Return Policy</p>

                <p className='text-gray-600'>We Provide 7 Days Free Return policy</p>
            </div>
            <div>
                <img src={assets.support_img} className="w-10 m-auto mb-5" alt="exchange" />
                <p className='font-semibold'>Best  Coustmer Support</p>

                <p className='text-gray-600'>we are Always Ready To Help You</p>
            </div>
        </div>
    )
}
export default OurPolicy

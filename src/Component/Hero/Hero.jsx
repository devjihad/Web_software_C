import React from 'react';
import background from '../../assets/heroBg.png'
import fire from '../../assets/Herofire.png'
import hert_rate from '../../assets/heart-rate.png'
import user from '../../assets/users.png'
import crown from '../../assets/crown.png'
import downlord from '../../assets/downloard.png'
const Hero = () => {
    return (
        <div className='bg-cover' style= {{backgroundImage: `url(${background})`}}>
            <div className='container flex '>
                <div className='w-1/2'>
                    <h4 className='flex gap-2 items-center bg-[#FBFF8D] px-3 py-1 rounded-2xl w-fit'><img src={fire} alt="" />Some overline text will be here with excitement</h4>
                    <h1 className='text-5xl font-bold text-white'> Start Your Programing <span className='bg-linear-to-r from-[#4E95FF] to-[#7F5CFF] bg-clip-text text-transparent'> Carrer With Confidence</span> </h1>
                    <div className='flex gap-5'>
                        <button className='bg-[#634071] border border-[#EDB5FF] px-3 py-1 flex gap-2 items-center text-[#EDB5FF] rounded-lg'>CTA Label <img src={hert_rate} alt="" /></button>
                        <button className='bg-[#3D6849] border border-[#96FFA2] px-3 py-1 flex gap-2 items-center text-[#96FFA2] rounded-lg'>CTA Label <img src={user} alt="" /></button>
                        <button className='bg-[#7C523D] border border-[#FFC081] px-3 py-1 flex gap-2 items-center text-[#FFC081] rounded-lg'>CTA Label <img src={crown} alt="" /></button>
                    </div>

                    <p className='text-web-gray2'>Lorem ipsum dolor sit amet consectetur. Orci est elit tincidunt eu est at non suscipit. Felis posuere maecenas interdum sit cras. Egestas sed nunc sodales arcu mi ut volutpat lobortis. Diam diam tellus ultricies. Lorem ipsum dolor sit amet consectetur. Orci est elit tincidunt eu est at non suscipit. Felis posuere maecenas interdum sit cras. </p>

                    <div className='flex gap-5 '>
                        <button className='flex gap-2 items-center border border-web-brand2 px-3 py-1 rounded-lg text-white'>Downloard Curriculam <img src={downlord} alt="" /></button>
                        <button className='flex gap-2 items-center bg-linear-to-r from-[#4E95FF] to-[#7F5CFF]  px-3 py-1 rounded-lg text-white'>CTA Lebel Here <img src={crown} alt="" /></button>
                    </div>

                </div>
                <div className='w-1/2'>

                </div>
            </div>
        </div>
    );
};

export default Hero;
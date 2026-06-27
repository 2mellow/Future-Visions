

import { Divider, Fab } from '@mui/material'
import React, { useState } from 'react'
import { FaArrowLeft, FaPause, FaPlay } from 'react-icons/fa'
import { formatSecondsToHHMMSS } from '../comps/help'
import { StepsCaloriesCard } from '../comps/metrics'
import { useNav } from '../utils/hooks'
import zIndex from '@mui/material/styles/zIndex'

const JogPage = () => {
    const { nav, back, popLastModal } = useNav()
    const steps = '12,500'
    const dist = '8.5'
    const distUnits = 'km'
    const distInfo = '8540 m'
    const calories = '5,390'
    const speed = '5 km/h'
    const secs = 234

    const data = [
        { name: '🏃 Distance', val: distInfo },
        { name: '🔥 Calories', val: calories },
        { name: '⚡ Speed', val: speed },
    ];

    return (
        <div className='min-h-[80vh] flex flex-col items-center gap-4 pb-[100px]' >
            <div className='pt-4 px-4 flex gap-4 items-center w-full' >
                <FaArrowLeft className='absolute '
                    onClick={() => popLastModal()} />
                <h3 className="px-8 text-center flex-1 text-centers text-lg font-semibold tracking-wide ">
                    Running Timer
                </h3>
            </div>
            <div className='flex flex-col items-center' >
                <div className='bg-pri/10 rounded-full px-20 max-w-[160px] h-[160px] flex flex-col justify-center items-center 
                shadow-sm shadow-front-dark/20  ' >
                    <h3 className='text-4xl font-extrabold' >{steps}</h3>
                    <p className='font-semibold ' >Steps </p>
                </div>
                <div className='bg-back-dark mt-[-25%] flex flex-col items-center justify-center rounded-full w-[65px] h-[65px]  
                shadow-sm shadow-front-dark/20 ' >
                    <div className='font-extrabold text-2xl mb-[-7px]' >{dist}</div>
                    <div className='font-semibold text-sm ' >{distUnits}</div>
                </div>
            </div>
            <div className='flex gap-8 ' >
                {data.map(d => {

                    return (
                        <div className=' flex flex-col items-center' >
                            <h4 className='text-front-light font-semibold  text-sm ' >{d.name}</h4>
                            <p className='text-xl font-bold ' >{d.val}</p>
                        </div>
                    )
                })}
            </div>
            <div className='flex-1 ' ></div>
            <div className='flex flex-col gap-2 items-center' >
                <Fab color='primary' size='large' className='z-[1]' style={{ zIndex: 10 }} >
                    <FaPlay className='text-front-dark' />
                    {/* <FaPause className='text-front-dark' /> */}
                </Fab>
                <p className='font-extrabold text-2xl text-front-light ' >{formatSecondsToHHMMSS(secs)}</p>
            </div>
            <Divider className='w-[80%] pt-8' />
            <StepsCaloriesCard ver='steps' />
            <Divider className='w-[80%] pt-4' />
            <StepsCaloriesCard ver='calories' />
        </div>
    )
}

export default JogPage
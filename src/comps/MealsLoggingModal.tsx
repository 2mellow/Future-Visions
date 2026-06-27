import { Button, Dialog, Divider } from '@mui/material'
import React, { useState } from 'react'
import { useNav } from '../utils/hooks'
import { FaCamera, FaHeart, FaSearch } from 'react-icons/fa'
import { CaloriesProgressDonut } from './metrics'
import DietItem from './DietItem'
import { DietLogItem } from '../pages/DietPage'
import { MdAdd } from 'react-icons/md'
import { DialogWrapper } from './DialogWrapper'
import FoodScanner from './FoodScanner'

export const MealLogModName = 'add_food'

const MealsLoggingModal = () => {
    const { hasModal, closeModal } = useNav()
    const open = hasModal(MealLogModName)
    const [tab, setTab] = useState(0)

    const onClose = (e: React.MouseEvent) => {
        e.stopPropagation()
        closeModal(MealLogModName)
    }

    const tabs = [
        { name: 'Search', icon: FaSearch },
        { name: 'Favorites', icon: FaHeart },
        { name: 'Scan', icon: FaCamera },
    ];

    const Logger = () => {
        const { openModal } = useNav()

        const data = [
            { name: 'Calories', val: '3500/5000' },
            { name: 'Progress', val: '80%' },
        ]
        const meals = [1, 2] as number[]
        const openScanner = () => {
            openModal('food_scanner')
        }
        return (
            <div className="flex-1 px-3 py-2  flex flex-col gap-4 "  >
                <div >
                    <h2 className='text-xl  font-bold text-center pb-2' >Log taken meals</h2>
                    <Divider />
                </div>
                <h3 className='text-md  font-bold text-cente ' >Today's data</h3>
                <div className='flex gap-4 items-center' >
                    <div className='w-[30%]' >
                        <CaloriesProgressDonut />
                    </div>
                    <div className='flex flex-col gap-2 ' >
                        {data.map(d => {
                            return (
                                <div className='flex gap-2' >
                                    <h3 className='min-w-[85px] text-front-light text-s ' >{d.name}</h3>
                                    <h4 className='font-bold' >{d.val}</h4>
                                </div>
                            )
                        })}
                    </div>
                </div>
                <h3 className='text-md  font-bold text-cente ' >Meals Added Today</h3>
                {meals.map(m => {
                    return <DietLogItem pos={m} />
                })}
                {meals.length === 0 && (
                    <h4>No meals added yet!</h4>
                )}
                <div className='flex-1' ></div>
                <div className='flex justify-center gap-4' >
                    <Button variant="contained" className="w-fit self-center mt-8 " size="large"
                        startIcon={<MdAdd />}  >
                        Add
                    </Button>
                    <Button variant="contained" className="w-fit self-center mt-8 " size="large"
                        startIcon={<FaCamera />} onClick={openScanner}  >
                        Scan
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <DialogWrapper name={MealLogModName} >
            <Logger />
        </DialogWrapper >
    )
}

export default MealsLoggingModal
import { Button, Dialog, Modal } from '@mui/material'
import React, { useState } from 'react'
import { useNav } from '../utils/hooks'
import { foodImages, getFood } from '../utils/data'
import { getRandomItem } from '../comps/help'
import { FaSave } from 'react-icons/fa'
import { MdAdd } from 'react-icons/md'

export const getFoodModName = (id: number) => {
    return "food_" + id
}

const FoodItemModal = ({ id }: { id: number }) => {
    const { hasModal, closeModal } = useNav()
    const [tab, setTab] = useState(1)

    const name = getFoodModName(id)
    const open = hasModal(name)

    const onClose = (e: React.MouseEvent) => {
        e.stopPropagation()
        closeModal(name)
    }
    const food = getFood(id)
    const tabs = [
        { name: 'per 100g' },
        { name: 'per potion' },
        { name: 'per grams' },
    ]
    const data = [
        { name: 'Kcal', val: food.cal || '-' },
        { name: 'Fat', val: food.cal || '-' },
        { name: 'Carbs', val: food.carbs || '-' },
        { name: 'Protein', val: food.prot || '-' },
    ]
    return (
        <Dialog open={open} onClose={onClose} className="flex items-center justify-center " >
            <div className="min-h-[70vh] flex flex-col bg-back-medium min-w-[max(60vw,300px)] max-w-[95vw] text-front-dark rounded-md 
            gap-6 py-4 px-4 items-center " >
                <h3 className='font-bold text-xl' >{food.name}</h3>
                <img src={food.img} alt={food.name} className='max-h-[170px] min-h-[100px] rounded-xs' />
                <div className='flex gap-2 items-center justify-center ' >
                    {tabs.map((t, i) => {
                        const isSel = i === tab
                        return (
                            <div key={t.name} className={`px-2 py-1 text-xs rounded-xl font-semibold  ${isSel ? 'bg-pri' : 'border-[0.5px] '}`} >
                                {t.name}
                            </div>
                        )
                    })}
                </div>
                <div className='flex justify-center gap-8 items-center ' >
                    {data.map(d => {
                        return (
                            <div key={d.name} className='flex flex-col items-center ' >
                                <p className='text-front-light text-sm font-semibold ' >{d.name}</p>
                                <h3 className='font-bold text-2xl ' >{d.val}</h3>
                            </div>
                        )
                    })}
                </div>
                <p className='mt-2 text-center text-front-light ' >
                    {food.desc}
                </p>
                <Button variant="contained" className="w-fit self-center mt-8 " size="large"
                    startIcon={<MdAdd size={22} />}  >
                    Add
                </Button>
            </div>
        </Dialog>
    )
}

export default FoodItemModal
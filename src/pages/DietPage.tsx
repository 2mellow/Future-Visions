import { useAtomValue } from 'jotai'
import { headerHeightAtom } from '../utils/state'
import { Header } from './Header'
import DietItem from '../comps/DietItem'
import { WeeklyCaloriesCard } from '../comps/metrics'
import { Fragment, useState } from 'react'
import { Divider, Fab } from '@mui/material'
import { FaEdit } from 'react-icons/fa'
import { DIET_LOGS, getFood } from '../utils/data'
import { formatDistanceToNow } from 'date-fns'
import { getRandomItem } from '../comps/help'
import { MdAdd, MdFastfood } from 'react-icons/md'
import MealsLoggingModal, { MealLogModName } from '../comps/MealsLoggingModal'
import { useNav } from '../utils/hooks'
import FoodScanner from '../comps/FoodScanner'

const MealPlanBox = () => {
  const data = [
    { name: 'Goal', val: '5000', },
    { name: 'Pace', val: 'Normal', },
    { name: 'Meals', val: '10', },
    { name: 'Weight', val: '80lb🔻', },
  ];

  const Box = ({ pos }: { pos: number }) => {
    const d = data[pos]
    return (
      <Fragment>
        <div className='flex flex-col w-[15vw] ' >
          <h3 className='text-nowrap text-sm text-front-light ' >{d.name}</h3>
          <h4 className='text-nowrap font-semibold text-lg' >{d.val}</h4>
        </div>
        <Divider className='h-full' orientation='vertical' style={{ height: '50px' }} />
      </Fragment>
    )
  }
  return (
    <div className='flex flex-wrap gap-4 bg-back-medium/40 px-4 py-4 rounded-md my-4 items-center ' >
      <div className='flex flex-col gap-1 items-center ' >
        <div className='flex gap-4' >
          <Box pos={0} />
          <Box pos={1} />
        </div>
        <Divider className='w-[98%] ' />
        <div className='flex gap-4' >
          <Box pos={2} />
          <Box pos={3} />
        </div>
      </div>
      <button className="ml-auto flex flex-col items-center gap-1 bg-pri  px-3 py-2 rounded-md hover:bg-pri/80 transition h-fit">
        <FaEdit className="text-sm" />
        <span className="text-sm font-medium">Edit</span>
      </button>
    </div>
  )
}

export const DietLogItem = ({ pos }: { pos: number }) => {
  const log = DIET_LOGS[pos]
  const food = getFood(log.food_id)
  const timeInfo = formatDistanceToNow(log.time, { addSuffix: true })
  const state = {
    icon: getRandomItem(['🔴', '🟢']), /// 🔴 🟢
    val: '24',
  }
  return (
    <div className='flex gap-4 items-center ' >
      <img src={food.img} alt="" className='w-10 h-10 object-cover rounded-md ' />
      <div className='flex-1' >
        <h3 className='' > {food.name} </h3>
        <p className='text-xs text-front-light  ' >{timeInfo}</p>
      </div>
      <div className='flex gap-2' >
        <p>{food.cal}kcal</p>
        <h3>{state.icon}</h3>
      </div>
    </div>
  )
}


const DietPage = () => {
  const headerHeight = useAtomValue(headerHeightAtom)
  const { openModal } = useNav()

  return (
    <div className='w-[100%] h-[100%] overflow-auto pb-6 relative ' >
      <Header small title='Diet Plan' />
      <div className='flex-1 min-w-0 overflow-auto px-4  ' style={{ paddingTop: headerHeight }} >
        <h3 className='pt-4 font-extrabold ' >Current Meal Plan</h3>
        <MealPlanBox />
        <div className=' flex justify-between items-center' >
          <h3 className='font-extrabold ' >Suggested Meals</h3>
          <p className='font-bold text-sm text-pri ' >See All</p>
        </div>
        <DietItem pos={0} />
        {/* <DietItem pos={1} /> */}
        <div className='mt-6 flex justify-between items-center' >
          <h3 className='font-extrabold ' >Calorie Chart</h3>
        </div>
        <WeeklyCaloriesCard />
        <div className=' flex justify-between items-center' >
          <h3 className='font-extrabold ' >Diet Logs</h3>
          <p className='font-bold text-sm text-pri ' >See All</p>
        </div>
        <div className='my-4 flex flex-col gap-4' >
          <DietLogItem pos={0} />
          <DietLogItem pos={1} />
          <DietLogItem pos={2} />
        </div>
        <div className='h-32' ></div>
        <div className='above-footer right-0 ' >
          <Fab color="primary" variant='circular'
            aria-label="add" className=" bottom-2 right-4 "
            onClick={() => {
              openModal(MealLogModName)
              console.log("Add new meal");
            }}
          >
            <MdAdd className='font-bold ' size={32} />
            {/* <MdFastfood className="text-2xl" /> Add Meals */}
          </Fab>
        </div>
        <MealsLoggingModal />
        <FoodScanner />
      </div>
    </div>
  )
}

export default DietPage
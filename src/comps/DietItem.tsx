import { Divider } from "@mui/material";
import { getRandomItem } from "./help";
import { FaChevronRight } from "react-icons/fa";
import { foodImages, getFood } from "../utils/data";
import FoodItemModal, { getFoodModName } from "../pages/FoodItemModal";
import { useNav } from "../utils/hooks";
import { Fragment } from "react/jsx-runtime";

const DietItem = ({ pos }: { pos: number }) => {
    const { openModal } = useNav()
    const data = {
        dateInfo: 'Today',
        date: 'Friday, 15th July',
        times: ['☕ Breakfast', '🥗 Lunch', '🍝 Dinner'],
        meals: [
            {
                cal: 534,
                meals: [0, 1]
            },
            {
                cal: 321,
                meals: [2],
            },
            {
                cal: 243,
                meals: [0, 1],
            },
        ]
    }
    return (
        <div className="flex flex-col py-2" >
            {/* <h3 className="text-front-light text-sm font-bold " >{data.dateInfo}</h3>
            <h4  className="font-bold  text-xl" >{data.date}</h4> */}
            <div className="flex flex-col gap-6 mt-2" >
                {data.meals.map((m, mi) => {
                    const time = data.times[mi]
                    const meals = m.meals
                    return (
                        <div key={time + mi} className="bg-back-medium/40 px-2 py-2 rounded-sm" >
                            <div className="flex gap-4 items-center min-w-[70%] mb-2 " >
                                <h3 className="font-bold flex-1 text-md " >{time}</h3>
                                <div className="font-extrabold text-front-light text-xl" >{m.cal} <span className="text-xs" >kcal</span></div>
                            </div>
                            <div className="flex flex-col gap-3 " >
                                {meals.map((meal, idx) => {
                                    const food = getFood(meal)
                                    return (
                                        <Fragment key={meal + "_" + idx}>
                                            <Divider />
                                            <button className="text-left flex gap-4 pl-6 items-center "
                                                onClick={() => openModal(getFoodModName(meal))} >
                                                <img src={food.img} className="w-10 h-10 rounded-sm object-cover " />
                                                <div className="flex-1 " >
                                                    <h3 className=" " >{food.name}</h3>
                                                    <p className="text-front-light text-xs font-bold" >{food.weight}g</p>
                                                </div>
                                                <FaChevronRight className="text-front-light text-xs" />
                                                <FoodItemModal id={meal} />
                                            </button>
                                        </Fragment>
                                    )
                                })}
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default DietItem
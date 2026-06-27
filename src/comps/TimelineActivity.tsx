import { MdTimer } from "react-icons/md"
import { ACTIVITIES } from "../utils/data"
import { FaBurn } from "react-icons/fa"
import { FChip } from "./help"
import { WorkoutLogging } from "././WorkoutLogging"
import { useNav } from "../utils/hooks"

export const TimelineActivity = ({ pos, small }: { pos: number, small?: boolean }) => {
    const { openModal } = useNav()

    const act = ACTIVITIES[pos]

    const prog = [
        { val: '70', ver: '%' },
        { val: '3', ver: 'SETS' },
        { val: '2', ver: 'REPS' },
    ]

    const showModal = () => {
        // setOpen(true)
        openModal(`workout_${pos}`)
        console.log('open', `workout_${pos}`)
    }

    return (
        <button className='text-left flex gap-4 bg-back-medium/40 px-2 py-2 rounded-sm shadow-sm shadow-white/5 '
            onClick={showModal}
        >
            {/* <div className='w-[30px]  h-[30px] flex items-center justify-center rounded-full font-bold text-xs  bg-back-medium bg-opacity-50 ' >{no}</div> */}
            <div className='flex-1 ' >
                <div className='text-front-light mb-2 flex gap-4 text-xs ' >
                    <div className='flex items-center font-bold gap-1' >
                        <MdTimer />
                        <p>{act.dur} <span className='text-[0.6rem] ' >min</span></p>
                    </div>
                    <div className='flex items-center font-bold gap-1' >
                        <FaBurn />
                        <p>{act.cal} <span className='text-[0.6rem] ' >kcal</span></p>
                    </div>
                </div>
                <div className='flex' >
                    <h3 className='flex-1 font-bold ' >{act.name}</h3>
                    <FChip className=' text-sm ' fill >{act.target[0]}</FChip>
                </div>
                <div className='flex flex-wrap gap-2 ' >
                    {act.equips.map(q => {
                        return <FChip key={q} className='text-xs text-front-light ' >{q}</FChip>
                    })}
                </div>
                <div className='flex gap-2 ' >
                    {prog.map(p => {
                        return (
                            <div key={p.val} className='flex gap-1 items-center' >
                                <div className='font-bold text-sm ' >{p.val}</div>
                                <div className='text-xs bg-back-light px-2 py-1 rounded-md ' >{p.ver}</div>
                            </div>
                        )
                    })}
                </div>
            </div>
            <WorkoutLogging pos={pos} id={pos + ''} />
        </button>
    )
}
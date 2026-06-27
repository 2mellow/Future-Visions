import { useState } from "react"
import { Header } from "./Header"
import { useAtomValue } from "jotai"
import { headerHeightAtom } from "../utils/state"
import { TimelineActivity } from "../comps/TimelineActivity"
import NoMissedWorkouts from "../comps/help"

export const Events = () => {
    const [tab, setTab] = useState(0)
    const headerHeight = useAtomValue(headerHeightAtom)

    const Segments = () => {
        const vals = ['Upcoming', 'Missed', 'Past']
        return (
            <div className="flex w-[70%] mx-auto bg-back-medium px-2 py-1 rounded-md"  >
                {vals.map((v, i) => {
                    return (
                        <button key={v} className={`flex-1 text-center text-xs font-bold rounded-md py-1 
                        ${i === tab && ' bg-back-light '} `}
                            onClick={() => setTab(i)} >
                            {v}
                        </button>
                    )
                })}
            </div>
        )
    }

    const upcoming = [1, 2, 3, 4, 5, 2, 3, 5]
    const missed = [] as number[]
    const past = [3, 4, 5]
    const list = (tab === 0) ? upcoming : (tab === 1) ? missed : past
    return (
        <div className='w-[100%] h-[100%] overflow-auto pb-6' >
            <Header small title="Workouts" />
            <div className="px-4 flex-1 min-w-0 flex flex-col gap-4 " style={{ paddingTop: headerHeight }} >
                <div className="pt-2" ></div>
                <Segments />
                <div className='flex flex-col gap-6 overflow-auto pb-1'  >
                    {list.map((t, i) => {
                        return (
                            <TimelineActivity key={t + '_' + i} pos={t} />
                        )
                    })}
                    {list.length === 0 && (
                        <NoMissedWorkouts key={-1} />
                    )}
                </div>
            </div>
        </div>
    )
}

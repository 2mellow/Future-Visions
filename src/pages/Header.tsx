import { FaBell, FaCalendarAlt, FaStar } from "react-icons/fa"
import { useAuth } from "../utils/hooks"
import { IoChevronForwardOutline } from "react-icons/io5"
import { useEffect, useRef } from "react"
import { useSetAtom } from "jotai"
import { headerHeightAtom } from "../utils/state"

export const Header = ({ small, title }: { small?: boolean, title?: string }) => {
    const { auth } = useAuth()
    const date = 'JUN 25, 2025'
    const greet = title || 'Hello, Kilos'
    const userType = 'Pro Member'
    const healthScore = '88% Healthy'
    const headerRef = useRef<HTMLDivElement>(null)
    const setHeaderHeight = useSetAtom(headerHeightAtom)

    const RightIcon = small ? FaBell : IoChevronForwardOutline

    useEffect(() => {
        const height = headerRef.current?.getBoundingClientRect().height || (small ? 120 : 160)
        setHeaderHeight(height)
        // console.log(height)
    }, [])

    return (
        <div className="safe-header bg-back-medium px-4 pb-2 flex flex-col gap-2 fixed w-full z-[1000]" ref={headerRef} >
            <div className=" pt-1" ></div>
            {!small && <div className=" flex items-center gap-3 " >
                <FaCalendarAlt size={14} className='text-front-light' />
                <h3 className='flex-1 text-front-light font-bold  text-xs ' >{date}</h3>
                <div className='bg-back-light p-2 rounded-xl' >
                    <FaBell />
                </div>
            </div>}
            <div className='flex gap-4  items-center ' >
                <img src={auth.avatar} className='w-[50px] h-[50px] bg-back-dark rounded-xl px-2 object-cover' />
                <div className='flex flex-col gap-1 flex-1' >
                    <h3 className='font-extrabold text-3xl ' >{greet}</h3>
                    <div className='flex gap-4' >
                        <div className='flex gap-1 items-center' >
                            <FaStar className='text-pri ' />
                            <p className='font-bold text-xs ' >{healthScore}</p>
                        </div>
                        <div className='flex gap-1 items-center' >
                            <FaStar className='text-sec ' />
                            <p className='font-bold text-xs ' >{userType}</p>
                        </div>
                    </div>
                </div>
                <RightIcon size={32} className='bg-back-light p-1 rounded-md opacity-70' />
            </div>
        </div>
    )
}
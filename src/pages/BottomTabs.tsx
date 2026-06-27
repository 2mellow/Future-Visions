import { FaHome, FaDumbbell, FaPlus, FaUtensils, FaUser } from 'react-icons/fa';
import { Link, useLocation, useRoute, useRouter } from 'wouter';
import { useNav } from '../utils/hooks';

export const BottomTabs = () => {
    const { nav, isMatch } = useNav()
    const tabs = [
        { name: 'Home', icon: FaHome, path: '/' },
        { name: 'Events', icon: FaDumbbell, path: '/events' },
        { name: 'Add', icon: FaPlus, path: '/add' },
        { name: 'Diet', icon: FaUtensils, path: '/diet' },
        { name: 'Profile', icon: FaUser, path: '/profile' },
    ];

    // const matches = tabs.map(t => useRoute(t.path))

    const navigate = (path: string) => {
        console.log('nav', path)
        nav(path)
    }
    return (
        <div className='flex-1 bg-back-medium  z-[2]' >
            <div className='h-[65px] flex px-4 justify-between items-center bg-red-100s  ' >
                {tabs.map((t, i) => {
                    const Icon = t.icon
                    const match = isMatch(t.path)
                    if (t.name === 'Add') {
                        return (
                            <a key={t.name} className={`flex items-center justify-center bg-pri p-4 rounded-xl  shadow-xl
                            ${match && ' border-2 border-back-light/40'} `}
                                onClick={() => navigate(t.path)}  >
                                <Icon size={16} />
                            </a>
                        )
                    }
                    return (
                        <a key={t.name} className={`flex flex-col items-center gap-2 min-w-[15%] 
                        ${match && ' bg-back-light/40 p-1 rounded-md '} `}
                            onClick={() => navigate(t.path)}  >
                            <Icon size={24} />
                            <h4 className='font-bold text-xs' >{t.name}</h4>
                        </a>
                    )
                })}
            </div>
        </div>
    )
}

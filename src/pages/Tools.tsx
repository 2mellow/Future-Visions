import { Header } from './Header'
import { useAtomValue } from 'jotai'
import { headerHeightAtom } from '../utils/state'
import { ToolsCard } from '../comps/ToolsCard'
import { useNav } from '../utils/hooks'
import JogPage from './JogPage'

const Tools = () => {
    const { hasModal } = useNav()
    const headerHeight = useAtomValue(headerHeightAtom)

    const Body = () => {
        return (
            <div className='flex flex-col gap-3 pt-4 px-4 ' >
                <div className='flex justify-between items-center' >
                    <h3 className='font-extrabold ' >Quick Tools</h3>
                    <p className='font-bold text-sm text-pri ' >See All</p>
                </div>
                <div className='flex gap-4 overflow-auto pb-1 ' >
                    <ToolsCard ver='jog' />
                    <ToolsCard ver='jog' />
                </div>
            </div>
        )
    }
    const body = hasModal('mod_jog') ?
        <JogPage /> :
        <Body />
    return (
        <div className='w-[100%] h-[100%] overflow-auto pb-6' >
            <Header small title='Gym Tools' />
            <div className='flex-1 min-w-0 overflow-auto  ' style={{ paddingTop: headerHeight }} >
                {body}
            </div>
        </div>
    )
}

export default Tools
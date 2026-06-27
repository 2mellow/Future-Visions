import { useAtomValue } from 'jotai';
import { FDivider } from '../comps/help';
import { HydrationCard, ScoreCard } from '../comps/metrics';
import { TimelineActivity } from '../comps/TimelineActivity';
import { Header } from './Header';
import { headerHeightAtom } from '../utils/state';

const Home = () => {
    const headerHeight = useAtomValue(headerHeightAtom)

    const FitnessMetric = ({ ver }: { ver: 'score' | 'hydration' | '' }) => {
        if (ver === 'score') {
            return <ScoreCard />
        }
        if (ver === 'hydration') {
            return <HydrationCard />
        }
        return (
            <div>
            </div>
        )
    }

    return (
        <div className='w-[100%] h-[100%] overflow-auto pb-6' >
            <Header />
            <div className='flex-1 min-w-0 overflow-auto ' style={{ paddingTop: headerHeight }} >
                <div className='flex flex-col gap-3 pt-4 px-4 ' >
                    <div className='flex justify-between items-center' >
                        <h3 className='font-extrabold ' >Fitness Metrics</h3>
                        <p className='font-bold text-sm text-pri ' >See All</p>
                    </div>
                    <div className='flex gap-4 overflow-auto pb-1' >
                        <FitnessMetric ver='score' />
                        <FitnessMetric ver='hydration' />
                        <FitnessMetric ver='score' />
                        <FitnessMetric ver='hydration' />
                    </div>
                </div>
                <div className='flex flex-col gap-3 pt-4 px-4 ' >
                    <div className='flex justify-between items-center' >
                        <h3 className='font-extrabold ' >Workout Timeline</h3>
                        <p className='font-bold text-sm text-pri ' >See All</p>
                    </div>
                    <div className='flex flex-col gap-6 overflow-auto pb-1' >
                        <TimelineActivity pos={0} small />
                        {/* <FDivider /> */}
                        <TimelineActivity pos={1} small />
                        {/* <FDivider /> */}
                        <TimelineActivity pos={2} small />
                    </div>
                </div>
            </div>
        </div >
    )
}

export default Home
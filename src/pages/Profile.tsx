import { useAtomValue } from 'jotai'
import { headerHeightAtom } from '../utils/state'
import { Header } from './Header'
import DietItem from '../comps/DietItem'

const Profile = () => {
  const headerHeight = useAtomValue(headerHeightAtom)

  return (
    <div className='w-[100%] h-[100%] overflow-auto pb-6' >
      <Header small title='My Profile' />
      <div className='flex-1 min-w-0 overflow-auto px-4  ' style={{ paddingTop: headerHeight }} >
        <div className='pt-4' >
          Profile
        </div>
      </div>
    </div>
  )
}

export default Profile
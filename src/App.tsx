import { useState } from 'react'
// import './App.css'
import Home from './pages/Home'
import { BottomTabs } from './pages/BottomTabs'
import { Route, Switch } from 'wouter'
import { Events } from './pages/Events'
import "./app_guide.css"

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import { createTheme, ThemeProvider } from '@mui/material'
import Tools from './pages/Tools'
import { useNav } from './utils/hooks'
import DietPage from './pages/DietPage'
import Profile from './pages/Profile'
import { useSwipeable } from 'react-swipeable';

const getCSSVariable = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

const primary = getCSSVariable('--color-pri');
const secondary = getCSSVariable('--color-sec');

console.log('primary', primary, 'secondary', secondary)

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: primary,
    }
  }
})

function App() {

  const { isMatch, nav } = useNav()
  const pages = ['/', '/events', '/add', '/diet', '/profile']

  const handlers = useSwipeable({
    trackMouse: true,
    // swipeDuration: 250,
    onSwiped: (ev) => {
      console.log('swipped', ev)
      if (!(ev.dir === 'Left' || ev.dir === 'Right')) {
        return
      }
      if (ev.velocity < 0.6 || Math.abs(ev.deltaX) < 40) return
      const curPage = pages.reverse().find(f => isMatch(f))
      if (!curPage) {
        console.error('No Page')
        return
      }
      const idx = pages.findIndex(p => p === curPage)
      const dir = ev.dir === 'Left' ? -1 : 1
      const nextIdx = (idx + dir)
      if (nextIdx < 0 || nextIdx > pages.length - 1) {
        return
      }
      const nextPage = pages[nextIdx]
      nav(pages[nextIdx])
      console.log('swiped to new page', nextPage)
    },
  })

  let body = <div></div>
  if (isMatch('/events')) {
    body = <Events />
  } else if (isMatch('/add')) {
    body = <Tools />
  } else if (isMatch('/diet')) {
    body = <DietPage />
  } else if (isMatch('/profile')) {
    body = <Profile />
  } else if (isMatch('/')) {
    body = <Home />
  } else {
    body = <Home />
  }
  // console.log(body)

  return (
    <ThemeProvider theme={theme} >
      <div className='w-[100vw] h-[100vh] bg-back-dark  text-front-dark flex  flex-col' >
        <div className='h-[calc(100%-var(--safe-area-inset-bottom)-65px)] ' {...handlers} >
          {body}
        </div>
        <BottomTabs />
      </div>
    </ThemeProvider>
  )
}

export default App

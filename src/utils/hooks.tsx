import { useAtom } from "jotai"
import { authAtom, navStackAtom } from "./state"
import { useState } from "react"
import { useLocation } from "wouter"

export enum EAuthState { LOGGED_IN, LOGGED_OUT }

export const useAuth = () => {
    const [auth, setAuth] = useAtom(authAtom)

    const login = ({ name, password }: { name: string, password: string }) => {
        setAuth({ ...auth, username: name, userid: '-1', logged_in: true, last_login: Date.now() })
    }

    const logout = () => {

    }

    const isAuthenticated = () => {
        return auth.logged_in
    }

    return { auth, login, logout, isAuthenticated }
}

export const useBack = () => {
    return () => window.history.back();
};

export const useFormData = () => {
    const [data, setData] = useState({} as { [key: string]: any })

    const get = (key: string) => {
        return data[key]
    }

    const set = (key: string, val: any) => {
        setData({ ...data, [key]: val })
    }

    return { data, get, set, }
}

let lastModal = ''

export const useNav = () => {
    const [loc, setLoc] = useLocation()
    const [stack, setStack] = useAtom(navStackAtom)

    const isMatch = (path: string) => {
        const base = '/' + loc.split('/')[1]
        // console.log('check', path, loc, loc.startsWith(path))
        return base === path
    }

    const back = () => {
        if (stack.length > 0) {
            console.warn('No back stack')
            return false
        }
        const newStack = [...stack]
        const path = newStack.pop()!
        setLoc(path)
        setStack(newStack)
    }

    const hasModal = (name: string) => {
        if (isMatch(name)) {
            console.warn('Invalid modal name', name)
        }
        return !!loc.split('/').find(p => p === name)
    }
    const closeModal = (name: string) => {
        name = name.trim().toLowerCase()
        const newLoc = loc.split('/')
            .filter(p => p !== name)
            .join('/')
        setLoc(newLoc)
        const newStack = [...stack]
        newStack[newStack.length - 1] = newLoc
        setStack(newStack)
    }
    const openModal = (name: string) => {
        if (hasModal(name)) return
        name = name.trim().toLowerCase()
        lastModal = name
        const newLocs = loc.split('/')
        newLocs.push(name)
        const newLoc = newLocs.join('/')
        setLoc(newLoc)
        const newStack = [...stack]
        newStack.push(newLoc)
        setStack(newStack)
        console.log('open modal', name, newLoc, newStack)
    }
    const popLastModal = () => {
        if (!lastModal) {
            console.warn('No modal')
            return
        }
        closeModal(lastModal)
        lastModal = ''
    }

    const nav = (path: string) => {
        const newStack = [...stack]
        newStack.push(path)
        setStack(newStack)
        setLoc(path)
    }
    return { path: loc, nav, isMatch, back, hasModal, closeModal, openModal, popLastModal }
}



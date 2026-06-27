import { atom } from "jotai"
import { atomWithStorage } from "jotai/utils"

const DEF_AUTH = {
    userid: 'def_user',
    username: 'Gym User',
    age: 25,
    gender: 'male',
    weight: 50,
    goal: 'Muscle Gain',
    logged_in: true,
    last_login: 1,
    pref_weight_unit: 'kg' as 'kg' | 'lb',
    avatar: '/imgs/user_avatar.png',
}

export type TAuth = typeof DEF_AUTH

export const authAtom = atom({ ...DEF_AUTH } as TAuth)

export const pageRefAtom = atom(undefined as unknown)

export interface IWorkoutPlan {
    workout_id: string,
    main_goal: string,
    sec_goal: string,
    workout_history: string,
    days_available: number,
    months: number[],
}

export const workoutPlansAtom = atomWithStorage('app_workout_plans', [] as IWorkoutPlan[])

export const headerHeightAtom = atom(160)

export const backListners = [] as (() => void)[]

export const navStackAtom = atom([] as string[])


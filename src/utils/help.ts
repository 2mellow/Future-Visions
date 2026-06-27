import { v4 as uuidv4 } from 'uuid';

export const getUUID = () => {
    return uuidv4()
}

export const goalTypes = [
    "Weight Loss",
    "Muscle Gain",
    "Strength Building",
    "Endurance",
    "Flexibility",
    "Body Toning",
    "Cardiovascular Health",
    // "Rehabilitation",
    "General Fitness",
    "Sports Performance",
    "Stress Relief",
    "Mobility Improvement",
    "Posture Correction",
    // "Nutrition Tracking",
    // "Consistency",
] as const;

export type TGoalType = typeof goalTypes[number];

export const getSelectValues = (ver: 'days' | 'main_goals' | 'sec_goals' | 'history') => {
    if (ver === 'days') {
        return [1, 2, 3, 4, 5, 6, 7].map(d => {
            return [d + '', `${d} days/week`]
        })
    }
    if (ver === 'main_goals') {
        return goalTypes.map(d => {
            return [d, d]
        })
    }
    if (ver === 'sec_goals') {
        return goalTypes.map(d => {
            return [d, d]
        })
    }
    if (ver === 'history') {
        return ['Begginer', 'Intermediate', 'Advanced'].map(d => {
            return [d.toLowerCase(), d]
        })
    }
    return []
}
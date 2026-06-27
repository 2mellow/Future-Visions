import { MenuItem, Select } from '@mui/material';
import React from 'react';
import { FaSmileWink } from 'react-icons/fa';

export const FChip = ({ children, className, outline, fill }: { children: any, className?: string, outline?: boolean, fill?: boolean }) => {
    return (
        <div className={`py-1 rounded-full  h-fit w-fit font-bold ${outline ? 'border-pri border-1 px-2 ' : ''} ${fill ? 'bg-pri/40 px-2 ' : ''}  ` + className} >
            {children}
        </div>
    )
}
export const FDivider = () => {
    return (
        <div className='w-full bg-back-medium h-[1px]' >

        </div>
    )
}

export default function NoMissedWorkouts() {
    return (
        <div className="text-center p-4 bg-gr rounded-xl ">
            <div className="flex justify-center mb-2 text-green-500 text-4xl">
                <FaSmileWink />
            </div>
            <h3 className="text-xl font-semibold text-pri">You're on fire! 🔥</h3>
            <h4 className="text-md mt-1">No missed workouts — keep smashing your goals! 💪🏽</h4>
        </div>
    );
}

interface IProps { html: string }
interface IState { error: boolean, info: string }

export class DangerousHtml extends React.Component<IProps, IState> {

    constructor(props: IProps) {
        super(props)
        this.state = { error: false, info: '' }
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
        console.error('Html error', error, errorInfo)
        // this.setState({ ...this.state, error: true, info: errorInfo + '' })
    }

    static getDerivedStateFromError(error: Error) {
        return { hasError: true, error };
    }

    render(): React.ReactNode {
        if (this.state.error) {
            return <div>Error: {this.state.info}</div>
        }
        return <div className="w-full "
            dangerouslySetInnerHTML={{ __html: this.props.html }} >
        </div>
    }
}


export function formatSecondsToHHMMSS(totalSeconds: number) {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const pad = (val: number) => String(val).padStart(2, '0');

    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

export function getRandomItem<T>(list: T[]): T {
    const index = Math.floor(Math.random() * list.length);
    return list[index];
}


export const FSelect = ({ value, onChange, options, small }: { value?: string, onChange?: (v: string) => void, options: string[], small?: boolean }) => {
    return (
        <Select value={value} size={small ? 'small' : undefined}  >
            {options.map(p => {
                return <MenuItem key={p} value={p} >{p}</MenuItem>
            })}
        </Select>
    )
}
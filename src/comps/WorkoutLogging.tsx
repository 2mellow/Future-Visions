import React, { useEffect, useState } from "react"
import { ACTIVITIES, DEF_VIDS, GUIDES } from "../utils/data"
// import Modal from "./Modal"
import { FaBookOpen, FaClipboardList, FaSave, FaVideo } from "react-icons/fa";
import { DangerousHtml } from "./help";
import { App } from '@capacitor/app';
import { Button, Dialog, Divider, FormControl, InputLabel, MenuItem, Modal, Select } from "@mui/material";
import { useFormData } from "../utils/hooks";
import { MdAdd } from "react-icons/md";
import { DialogWrapper } from "./DialogWrapper";


const YouTubePlayer = ({ url }: { url: string }) => {
    const getVideoId = (link: string): string | null => {
        try {
            const parsed = new URL(link);

            if (parsed.hostname.includes('youtube.com')) {
                if (parsed.pathname === '/watch') {
                    return parsed.searchParams.get('v');
                }

                // Handle Shorts: /shorts/VIDEO_ID
                const match = parsed.pathname.match(/\/shorts\/([a-zA-Z0-9_-]+)/);
                if (match) {
                    return match[1];
                }
            }

            // Handle youtu.be short links
            if (parsed.hostname === 'youtu.be') {
                return parsed.pathname.slice(1);
            }

            return null;
        } catch (e) {
            return null;
        }
    };

    const videoId = getVideoId(url);
    if (!videoId) return <p className="text-red-500">Invalid YouTube URL</p>;

    const embedUrl = `https://www.youtube.com/embed/${videoId}`;

    return (
        <iframe
            className="w-full h-full "
            src={embedUrl}
            title="YouTube Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        // allowFullScreen
        />
    );
};


const Logging = ({ pos }: { pos: number }) => {
    const { data, set, get } = useFormData()
    const act = ACTIVITIES[pos]

    const getVals = (ver: 'set' | 'reps' | 'weight' | 'rest') => {
        switch (ver) {
            case 'set':
                return Array.from({ length: 10 }, (_, i) => i + 1); // 1 to 10 sets
            case 'reps':
                return Array.from({ length: 30 }, (_, i) => i + 1); // 1 to 30 reps
            case 'weight':
                // Common gym weights: plates/dumbbells/barbell increments
                return [
                    2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20, 22.5, 25, 27.5, 30,
                    35, 40, 45, 50, 55, 60, 70, 80, 90, 100
                ];
            case 'rest':
                // Common rest times in seconds
                return [15, 30, 45, 60, 75, 90, 105, 120, 150, 180];
            default:
                return [];
        }
    };

    console.log(getVals('set'))
    const records = [
        { name: 'Sets', val: '3', emoji: '🧱' },
        { name: 'Reps', val: '10', emoji: '🔁' },
        { name: 'Weight', val: '30 lbs', emoji: '🏋️' },
        { name: 'Rest Time', val: '30s', emoji: '⏱️' },
    ];

    return (
        <div className=" flex flex-col gap-4  " >
            <div className=" " >
                <h4 className=" text-center font-extrabold text-2xl px-2"  >Workout Logging</h4>
                <h3 className=" text-center font-bold text-md text-front-light px-2 pb-1" >{act.name}</h3>
                <Divider />
            </div>
            <div className="flex flex-wrap justify-center" >
                <FormControl sx={{ m: 1, minWidth: 130 }}>
                    <InputLabel id="act-sets-select">Sets</InputLabel>
                    <Select value={get('sets') || ''} className="w-full"
                        label="Sets" labelId="act-sets-select" autoWidth
                        onChange={e => set('sets', e.target.value)}
                    >
                        {getVals('set').map(s => {
                            return <MenuItem key={s} value={s}>{s} sets</MenuItem>
                        })}
                    </Select>
                </FormControl>
                <FormControl sx={{ m: 1, minWidth: 130 }}>
                    <InputLabel id="act-sets-select">Reps</InputLabel>
                    <Select value={get('reps') || ''} className="w-full"
                        label="Reps" labelId="act-sets-select" autoWidth
                        onChange={e => set('reps', e.target.value)}
                    >
                        {getVals('reps').map(s => {
                            return <MenuItem key={s} value={s}>{s} reps</MenuItem>
                        })}
                    </Select>
                </FormControl>
                <FormControl sx={{ m: 1, minWidth: 130 }}>
                    <InputLabel id="act-sets-select">Weight</InputLabel>
                    <Select value={get('weight') || ''} className="w-full"
                        label="Weight" labelId="act-sets-select" autoWidth
                        onChange={e => set('weight', e.target.value)}
                    >
                        {getVals('weight').map(s => {
                            return <MenuItem key={s} value={s}>{s} lbs</MenuItem>
                        })}
                    </Select>
                </FormControl>
                <FormControl sx={{ m: 1, minWidth: 130 }}>
                    <InputLabel id="act-sets-select">Rest Time</InputLabel>
                    <Select value={get('rest') || ''} className="w-full"
                        label="Rest Time" labelId="act-sets-select"
                        onChange={e => set('rest', e.target.value)}
                    >
                        {getVals('rest').map(s => {
                            return <MenuItem key={s} value={s}>{s}s</MenuItem>
                        })}
                    </Select>
                </FormControl>
            </div>
            <h3 className="text-front-light px-2 font-bold  text-center" >Previous Records</h3>
            <div className="flex justify-center flex-wrap gap-3 text-sm justify-centers ">
                {records.map((r, i) => (
                    <div
                        key={i}
                        className="flex items-center gap-1 bg-back-light rounded-md px-2 py-1"
                    >
                        <span>{r.emoji}</span>
                        <span className="font-medium">{r.val}</span>
                        <span className="text-front-light ">{r.name}</span>
                    </div>
                ))}
            </div>
            <div className="mt-2 " ></div>
            <Button variant="contained" className="w-fit self-center mt-8" size="large"
                startIcon={<MdAdd size={22} />}  >
                Add
            </Button>
        </div>
    )
}

export const WorkoutLogging = ({ pos, id }: { pos: number, id: string }) => {
    const [vidPos, setVidPos] = useState(0)

    const act = ACTIVITIES[pos]
    const guide = GUIDES[pos]

    const vids = act.vids || DEF_VIDS
    const [tab, setTab] = useState(0)

    const tabs = [
        { name: 'Logging', icon: FaClipboardList, },
        { name: 'Videos', icon: FaVideo, },
        { name: 'Guide', icon: FaBookOpen, },
    ];
    const Videos = () => {

        return (
            <div>
                <div className="w-full " >
                    <YouTubePlayer url={vids[vidPos]} />
                </div>

            </div>
        )
    }
    const Guide = () => {
        console.log(guide)
        return (
            <div className=" app-guide  overflow-auto max-h-[70vh] "  >
                <DangerousHtml html={guide} />
            </div>
        )
    }
    return (
        <DialogWrapper name={`workout_${id}`} className="min-w-[320px] " >
            <div className="flex-1 px-3 py-2 "  >
                {tab === 0 && <Logging pos={pos} />}
                {tab === 1 && <Videos />}
                {tab === 2 && <Guide />}
            </div>
            <div className="flex mx-4 px-[2px] py-[2px] my-2 bg-back-medium  rounded-md gap-2 text-sm font-bold text-front-light " >
                {tabs.map((t, i, items) => {
                    const isSel = i === tab
                    const Icon = t.icon
                    return (
                        <button key={t.name} className={`shadow-sm rounded-md px-2 py-2 flex flex-1 items-center gap-1 ${!false && 'border-x-2 border-back-dark '}
                             ${isSel && ' bg-back-dark '}  `}
                            onClick={() => setTab(i)}>
                            <Icon />
                            <p>{t.name}</p>
                        </button>
                    )
                })}
            </div>
        </DialogWrapper>
    )
}
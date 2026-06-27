import { useNav } from "../utils/hooks"

export const ToolsCard = ({ ver }: { ver: 'jog' }) => {
    const { openModal } = useNav()
    let img = ''
    let title = ''
    let modal = 'none'
    switch (ver) {
        case 'jog':
            img = `/imgs/jog.png`
            title = 'Running Timer'
            modal = 'mod_jog'
            break;
    }
    return (
        <button className="w-36  h-36 flex flex-col bg-back-medium shadow-front-dark/30 shadow-sm rounded-md px-2 py-1 "
            onClick={() => openModal(modal)} >
            <img src={img} alt={ver} className="h-[calc(100%-30px)] object-fit " />
            <h3 className="font-bold text-front-lights text-center text-sm  " >
                {title}
            </h3>
        </button>
    )
}
import { Dialog } from "@mui/material"
import { useNav } from "../utils/hooks"


export const DialogWrapper = ({ name, children, className }: { name: string, children?: React.ReactNode, className?: string }) => {
    const { hasModal, closeModal } = useNav()

    const open = hasModal(name)
    const onClose = (e: React.MouseEvent) => {
        e.stopPropagation()
        closeModal(name)
    }

    return (
        <Dialog open={open} onClose={onClose} className="flex items-center justify-center "  >
            <div className={`min-h-[70vh] max-h-[90vh] flex flex-col bg-back-medium  max-w-[95vw] text-front-dark rounded-md 
            ${className || 'min-w-[max(60vw,300px)]' }`} >
                {children}
            </div>
        </Dialog>

    )
}
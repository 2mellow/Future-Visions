import React, { useState } from 'react'
import { DialogWrapper } from './DialogWrapper'
import { Button, Divider } from '@mui/material'
import { FaCamera, FaCross, FaPause, FaStop } from 'react-icons/fa'
import { CapacitorBarcodeScanner, CapacitorBarcodeScannerTypeHint } from '@capacitor/barcode-scanner'

const FoodScanner = () => {
    const [info, setInfo] = useState('Info: ')

    const fetchInfo = async () => {
        const code = '6161101536806'
        
    }
    const onStart = async () => {
        try {
            const res = await CapacitorBarcodeScanner.scanBarcode({ hint: CapacitorBarcodeScannerTypeHint.ALL })
            console.log(res)
            setInfo(JSON.stringify(res))
        } catch (e: any) {
            setInfo("Error:" + e.message)
        }
    }

    return (
        <DialogWrapper name='food_scanner' >
            <div className='flex flex-col gap-4 py-2' >
                <div className=' ' >
                    <h2 className='text-xl  font-bold text-center pb-2' >Scan QR code</h2>
                    <Divider />
                </div>
                <div>
                    {info}
                </div>
                <div className='flex items-center justify-center gap-4 ' >
                    <Button color='primary' variant='contained'
                        startIcon={<FaCross />}  >
                        Cancel
                    </Button>
                    <Button color='primary' variant='contained'
                        startIcon={<FaCamera />}
                        onClick={onStart} >
                        Start
                    </Button>
                </div>
            </div>

        </DialogWrapper>
    )
}

export default FoodScanner
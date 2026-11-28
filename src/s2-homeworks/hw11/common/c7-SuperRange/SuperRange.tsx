import React from 'react'
import {Slider, SliderProps} from '@mui/material'

const SuperRange: React.FC<SliderProps> = (props) => {
    return (
        <Slider
            sx={{
                width: '147px',
                '& .MuiSlider-rail': {
                    height: '4px',
                    borderRadius: '10px',
                    backgroundColor: '#8b8b8b',
                    opacity: 1,
                },
                '& .MuiSlider-track': {
                    height: '4px',
                    borderRadius: '10px 0 0 10px',
                    backgroundColor: '#0c2',
                    border: 'none',
                },
                '& .MuiSlider-thumb': {
                    position: 'absolute',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    backgroundColor: '#fff',
                    border: '2px solid #01cb22',
                    boxShadow: '0 0 2px 0 rgba(29, 33, 38, 0.1), 0 0 40px 0 rgba(29, 33, 38, 0.13)',
                    '&::after': {
                        content: '""',
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        backgroundColor: '#01cb22',
                    },
                },
            }}
            {...props} // отдаём слайдеру пропсы если они есть (value например там внутри)
        />
    )
}

export default SuperRange

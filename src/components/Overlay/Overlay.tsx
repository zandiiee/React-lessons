import React from 'react'
import styles from './Overlay.module.css'
import CloseIcon from '../../assets/tutorials.close.png'


type OverlayProps = {
    children:React.ReactNode
}

export const Overlay: React.FC<OverlayProps> = ({children}) => {
    const close = () => {
        console.log('close');
    }
    
    const stopProgation = (e: React.MouseEvent<HTMLDivElement>) => {
        e.stopPropagation()
    }
  return (
    <div className={styles['overlay']} onClick={close}>
        <div className={styles['overlay-child']} onClick={stopProgation}>
            <img className={styles['close-icon']} src={CloseIcon} />
            {children}
        </div>
    </div>
  )
}

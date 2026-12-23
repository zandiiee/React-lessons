import React from 'react'
import {Text} from '../components/Text/Text'
import styles from './navbar.module.css'
import { ContentContainer } from '../components/ContentContainer'
 
export const Navbar = () => {
   

  return (
    <nav>
         { /*< div className={styles.content} > */}
         <ContentContainer className={styles.content}> 
            <Text variant={'h2'}>ZZ Shop</Text>
            <div className={styles.links}></div>
            <a href='/#' className={styles.link}>Home</a>
            <a href='/#' className={styles.link}>Contact Us</a>
            <a href='/#' className={styles.link}>About Us</a>
            <span className={styles.link} >Login</span>
            <span className={styles.link} >Register</span>
            <div className={styles['profile-icon']}>
                <Text variant={'span'} style={{color:'black'}}>U</Text>
            </div>

         </ContentContainer>
            
        { /*</div> */}
    </nav>
  )
}


import React from 'react'
import styles from './Stock.module.css'
import { Text } from '../Text/Text'


export type ItemCardProps = {
    name: string,
    description:string,
    imgLink:string,
    price:number,
    rating?:0
}
export const ItemCard: React.FC<ItemCardProps> = ({name, description, imgLink, price, rating}) => {
  return (
    <article className={styles['item-card']}>
        <img className={styles['item-image']} src={imgLink} alt={'image of product: ${description'} />
        <Text variant={'span'} style={{fontWeight:600}}>{name}</Text>
        <Text variant={'span'}>{description}</Text>
        <Text variant={'span'} style={{fontWeight:700}}>R{price}</Text>
        <Text variant={'span'}>{rating}</Text>

    </article>

  )
}

import React from 'react'
import styles from "@/styles/Home.module.css";
import { Badge } from '@mantine/core';


const HomeSection4 = ({ onClick }) => {

    return (
        <div onClick={onClick} style={{ width: '100%', height: '100%', position: 'relative' }}>
            <Badge className={styles.set16Badge} size="xl">16</Badge>

            <img
                className={styles.background}
                src="/images/lore-and-legends-bg.jpg"
                alt=""
            />
            <img
                className={styles.section4Logo}
                src="/images/set-16-logo.png"
                alt=""
            />
        </div>
    )
}

export default HomeSection4

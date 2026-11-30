import React from 'react'
import styles from "@/styles/Home.module.css";
import { Badge } from '@mantine/core';


const HomeSection19 = ({ onClick }) => {

    return (
        <div onClick={onClick} style={{ width: '100%', height: '100%', position: 'relative' }}>
            <Badge className={styles.set19Badge} size="xl">19</Badge>

            <img
                className={styles.background}
                src="/images/prismatic-tour-bg.jpg"
                alt=""
            />
            <img
                className={styles.section19Logo}
                src="/images/set-19-logo.png"
                alt=""
            />
        </div>
    )
}

export default HomeSection19

import React from 'react'
import styles from "@/styles/Home.module.css";
import { Badge } from '@mantine/core';


const HomeCenter = ({ onClick }) => {

    return (
        <div onClick={onClick} style={{ width: '100%', height: '100%', position: 'relative' }}>
            <Badge className={styles.set14Badge} size="xl">14</Badge>

            <img
                className={styles.background}
                src="/images/cybercity-bg.jpg"
                alt=""
            />
            <img
                className={styles.centerLogo}
                src="/images/set-14-logo.png"
                alt=""
            />
        </div>
    )
}

export default HomeCenter
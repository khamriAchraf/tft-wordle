import React from 'react'
import styles from "@/styles/Home.module.css";
import { Badge } from '@mantine/core';


const HomeRight = ({ onClick }) => {

    return (
        <div onClick={onClick} style={{ width: '100%', height: '100%', position: 'relative' }}>
            <Badge className={styles.set10Badge} size="xl">10</Badge>

            <img
                className={styles.background}
                src="/images/remix-rumble-bg.jpg"
                alt=""
            />
            <img
                className={styles.rightLogo}
                src="/images/set-10-logo.png"
                alt=""
            />
        </div>
    )
}

export default HomeRight
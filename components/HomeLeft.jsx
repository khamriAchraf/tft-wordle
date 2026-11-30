import React from 'react'
import styles from "@/styles/Home.module.css";
import { Badge } from '@mantine/core';


const HomeLeft = ({ onClick }) => {

    return (
        <div onClick={onClick} style={{ width: '100%', height: '100%', position: 'relative' }}>
            <Badge className={styles.set15Badge} size="xl">15</Badge>

            <img
                className={styles.background}
                src="/images/ko.jpg"
                alt=""
            />
            <img
                className={styles.leftLogo}
                src="/images/set-15-logo.png"
                alt=""
            />
        </div>
    )
}

export default HomeLeft
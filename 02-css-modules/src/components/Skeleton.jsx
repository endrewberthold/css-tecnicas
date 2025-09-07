import styles from "./Skeleton.module.css";

export default function Skeleton() {
    return (
        <div className={styles.skeleton}>
            <div role="status" className={styles.media}></div>
            <div className={styles.lines}>
                <div className={styles.lineShort}></div>
                <div className={styles.lineLong}></div>
                <div className={styles.lineSmall}></div>
            </div>
        </div>
    );
}

import styles from "./ButtonModule.module.css"

export default function ButtonModule({ text, hightlight}) {
    return (
        <button className={` ${styles.btn} ${hightlight ? styles.hightlight : ""}`}>
            {text}
        </button>
    )
}

import { useEffect, useRef } from 'react'
import type { ItemProps } from '../../types/ItemProps'

export default function ItemStatus(props: ItemProps) {
    const amountIndicator = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (amountIndicator.current === null) return;
        if (props.item.quantity === props.item.lowThreshold) {
            amountIndicator.current.style.backgroundColor = "rgb(255, 196, 0)"
            amountIndicator.current.title = "Low stock level";
        } else if (props.item.quantity < props.item.lowThreshold) {
            amountIndicator.current.style.backgroundColor = "rgb(255, 0, 0)"
            amountIndicator.current.title = "Insufficient stock level";
            if(props.animate) amountIndicator.current.style.animation = "low-amount-indicator 1s infinite ease-out";
        } else {
            amountIndicator.current.style.backgroundColor = "rgb(0, 195, 0)"
            amountIndicator.current.title = "Sufficient stock level";
        }
    }, [props])

    return (
        <>
            <div className="amount-indicator" ref={amountIndicator}></div>
        </>
    )
}
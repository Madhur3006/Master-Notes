import React, {useRef, useCallback, useEffect} from 'react'

function useThrottle(callback, interval) {
    const lastcall = useRef(0)

    return useCallback((...args) => {
        const now = Date.now()
        if(now - lastcall.current >= interval) {
            lastcall.current = now 
            callback(...args)
        }
    }, [callback, interval]) 
}

function postAnalytics(scrollY) {
    console.log("Scroll position:", scrollY);
}

export function App() {

    const throttledScroll = useThrottle(() => postAnalytics(window.scrollY), 500)

    useEffect(() => {
        window.addEventListener("scroll", throlledValue)

        return () => window.addEventListener("scroll", throlledValue)
    }, [throttledScroll])

    return(
        <div style={{height: "200vh", display: 'flex', justifyContent: "center"}}>
           <h2>Explore Analytics</h2>
        </div>
    )
}
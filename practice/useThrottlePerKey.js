/*“To prevent spamming on list item clicks, I use throttling to limit execution frequency. 
I also combine it with AbortController to cancel previous in-flight requests and avoid race conditions. 
For better UX, I can scope throttling per item instead of globally.”*/

import React, {useState, useRef, useCallback} from 'react'

function useThrottlePerKey(fn, interval) {
    const lastcall = useRef({})

    return useCallback((key, ...args) => {
        const now = Date.now()
        if(now - lastcall.current[key] >= interval) {
            lastcall.current[key] = now
            fn(key, ...args)
        }
    }, [fn, interval])
}

export function App() {

    const [data, setData] = useState(null)

    const controllerRef = useRef(null)

    const fetchData = useCallback(async (id) => {
        controllerRef.current?.abort()
        const controller = new AbortController()
        controllerRef.current = controller
        try {
            const res = await fetch(`/fetch/row?${id}`, {signal: controller.signal})
            const json = await res.json()
            setData(json)
        } catch (error) {
            if(error.name !== "AbortError") {
                console.log(error)
            }
        }

        return () => controller?.abort()
    }, [])

    const throlledFetch = useThrottle(fetchData, 200)


    return(
    <>
        <div>
            <ul>
                {[0,1,2,3,4].map((value, index) => (
                    <li key = {index}>
                        {value}
                        <button onClick = {() => throlledFetch(value)}>Fetch</button>
                    </li>
                ))}
            </ul>
        </div>
        {data!==null && <div>{JSON.stringify(data)}</div>}
    </>
    )

}

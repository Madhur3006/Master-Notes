import React, { useEffect, useState, useRef , useCallback} from "react";

function useDebouncefunc(fn, delay) {        // debounce function
    const timerRef = useRef(null)

    return useCallback((...args) => {
        clearTimeout(timerRef.current)
        timerRef.current = setTimeout(() => fn(...args), delay)
    }, [fn, delay])
}

export function App() {

const [input, setInput] = useState('')
const [data, setData] = useState([])

const fetchData = useCallback(async (value) => {
    try {
        const result = await fetch(`/fetch/query?${value}`)
        const data = await result.json()
        setData(data)
    } catch (error) {
        console.log(error);
    }
}, [])

const debouncedFetch = useDebouncefunc(fetchData, 300)


// window.addEventListener("input", (e) => {      // if we don't require jsx
//     handleSearch(e.target.value)
// })

return (
    <div>
        <input type="text" value = {input} onChange = {(e) => {
            setInput(e.target.value)
            debouncedFetch(e.target.value)
        }} placeholder="type here"/>
        <div>
            {data}
        </div>
    </div>
)}




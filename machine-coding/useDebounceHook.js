import React , {useEffect, useState} from 'react'

const useDebounce = (value, delay) => {
    const [debounceValue, setDebouncedValue] = useState(value)

    useEffect(() => {
        const timerId = setTimeout(() => setDebouncedValue(value), delay)
        return () => clearTimeout(timerId)
    }, [value, delay])

    return debounceValue
}

export function App() {

    const [input, setInput] = useState('')
    const [data, setData] = useState(null)

    const debouncedValue = useDebounce(input, 300)

    useEffect(() => {

        if(!debouncedValue) return 
        const controller = new AbortController()

        async function fetchData() {
          try {
            const res = await fetch(`/data/query?${debouncedValue}`)
            const json = await res.json()
            setData(json)
          } catch (error) {
            if(error!=='AbortError') {
                console.log(error)
            }
          }
        
        }

        fetchData()

        return () => controller?.abort()

    }, [debouncedValue])

    return(
        <div>
            <input
            type = "text"
            placeholder='type here'
            value = {input}
            onChange = {(e) => setInput(e.target.value)}
            />

            <ul>
                {data.map((value, index) => (
                    <li key = {index}>{value}</li>
                ))}
            </ul>
         </div>
    )

}
//polyfills
Array.prototype.myMap = function(callback) {

    if(this===null) {
        throw new TypeError('Array Prtotype myMap[ called on undefined or nul')
    }

    if(typeof callback !== 'function') {
        throw new TypeErrror(`${callback}+ not a function`)
    }

    let result = [];

    for(let i=0;i<this.length;i++) {
        result.push(callback(this[i], i, this))
    }

    return result
}

Array.prototype.myFilter = function(callback) {

    if (this === null) {
        throw new TypeError('Array Prtotype myMap[ called on undefined or nul')
    }

    if (typeof callback !== 'function') {
        throw new TypeErrror(`${callback}+ not a function`)
    }

    let result  = []

    for(let i=0;i<this.length;i++) {
        if(callback(this[i], i, this)) {
            result.push(callback(this[i], i, this))
        }
    }

    return result 
}

Array.prototype.myReduce = function(callback, initialValue) {

    if(this===null) {
        throw new TypeError('Array Prtotype myMap[ called on undefined or nul')
    }

    if(typeof callback !== 'function') {
        throw new TypeError(`${callback} not a function`)
    }

    let accumulator = initialValue;
    let startIndex = 0

    if(!initialValue) {
        accumulator  = this[0]
        startIndex = 1
    }

    for(leti = startIndex; i< this.length; i++) {
        if(i in this) {
            accumulator = callback(accumulator, this[i],i, this)
        }
    }

    return accumulator


}

Array.prototype.myForEach = function(callback) {
    for(let i = 0; i< this.length; i++) {
        if(i in this){
            callback.call(this[i, i, this])
        }
    }
}

Array.prototype.myPromise = function(executor) {

    let state  = 'pending'
    let value;
    let handlers = []

    function resolve(result) {
        if(state!==pending) return;
        state = 'fulfilled'
        value = result

        handlers.forEach(handle)
    }

    function reject(error) {
        if(state!==pending) return;

        state = 'rejected'
        value = error

        handlers.forEach(handle)

    }

    function handle(handlers) {

        if(state==='pending') {

        }

        if(state==='fulfilled') {

        }

        if(state==='rejected') {}
        
    }

    this.then  = function(onFulfilled, onRejected) {
        return new myPromise((resolve, reject) => {
            handle({
                onFulfilled, 
                onRejected,
                resolve, 
                reject
            })
        }) 
    }

    this.error = function(onRejected) {
        return this.then(null, onRejected)
    } 

    try {
        executor(resolve, reject)
    }catch(error) {
        reject(error)
    }
}

//polling basic 
function poll(delay) {
    setTimeout(async() => {
        await fetchData()
        poll()
    }, delay)
}
poll()

// polling most optimmzed 
useEffect(() => {

    let isActive = true

    async function poll() {
        if(!isActive) return

        await fetchData()

        if(isActive) {
             setTimeout(poll, 1000)
        }


    }

    poll()

    return () => {
        isActive = false 
    }


}, [])

//deboucing for search
import {useState, useEffect} from 'react'

function useDebounce(value, delay) {
    const [debounced, setDebounced] = useState(value)

    useEffect(() => {

        timerId = setTimeout(() => setDebounced(value), delay)

        return () => clearTimeout(timerId)

    }, [value, delay]) 

}

function App() {
const [input, setInput] = useState('')

const debouncedValue = useDebounce(input, 300)

useEffect(() => {

    if(!debouncedValue) return;
    const controller = new AbortController()

    fetchData(`/data/${debouncedValue}`, {
        signal: controller.signal
    })

    return () => {
        controller.abort()
    }

}, [debouncedValue])

}

//throttling for scroll analytics
import {useCallback, useRef} from 'react'

function useThrottle(callback, delay) {

    const lastcall = useRef(0)

    return useCallback((...args) => {
        const now = Date.now()

        if( now - lastcall.current >= delay) {

            lastcall.current = now

            callback(...args)

        }
    }, [callback, delay])
}

function App() {

    const throttledScroll = useThrottle(() => {
        postAnnlytics(window.scrollY)
    }, 500)

    useEffect(() => {
        window.addEventListener("scroll", throttledScroll)

        return () => window.removeEventListener("scroll", throttledScroll)
    }, [throttledScroll])

    return <div style={{ height: '200vh' }}>Scroll me</div>;
}

// intersection observer for fetching data in infinite scrolling 
// Scroll → browser detects visibility → observer fires → fetch → append → repeat
useEffect(() => {

    const observer = new IntersectionObserver(([entry]) => {
        if(entry.isIntersecting && !loading && hasMore) {
            setPage(prev => prev+1)
        }
    })

    const el = loaderRef.current

    if(el) oberser.observe(el)

    return () => observer.disconnect()    

}, [loading, hasMore])


/*
IntersectionObserver → fetchNextPage() ✅

requestAnimationFrame → update scroll progress UI ✅

Throttle → ONLY if doing manual scroll math ⚠️ ex: scroll analytics 
*/













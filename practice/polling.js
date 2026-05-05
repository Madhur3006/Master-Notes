//basic polling

function poll() {
    setTimeout(async() => {
        await fetchData()
        poll()
    }, 1000)   
}
poll()

// optimised polling

useEffect(() => {
     let isActive = true;

     async function poll() {
        if(!isActive) return;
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
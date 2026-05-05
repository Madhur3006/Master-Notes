//polyfills

//map

Array.prototype.myMap = function(callback) {

    if (this == null) {
        throw new TypeError("Array.prototype.map called on null or undefined");
    }

    if(typeof callback !== "function") {
        throw new TypeError(callback+" is not a fucntion")
    }

    let result  = []

    for(let i = 0; i < this.length; i++) {
        result.push(callback(this[i], i, this))
    }

    return result 
}

Array.prototype.myFilter = function(callback) {

    if (this == null) {
        throw new TypeError("Array.prototype.map called on null or undefined");
    }
    
    if(typeof callback !== 'function') {
        throw new TypeError( callback + " is not a function")
    }

    let result = []
    
    for(let i=0; i< this.length ; i++) {
        if(callback(this[i], i, this)) {
            result.push(this[i])
        }
    }
}

// Array.prototype.myReduce = function(callback, initialValue) {

//     if (this === null) {
//         throw new TypeError('Array.prototype.myReduce called on null or undefined')
//     }

//     if (typeof callback !== "function") {
//         throw new TypeError(callback + " is not a function")
//     }
//     let accumutor = initialValue
//     let start = 0 

//     if(accumutor === undefined) {
//         accumutor = this[0]
//         start = 1
//     }

//     for(let i = start; i < this.length; i++) {
//         if( i in this) {
//         accumutor = callback(accumutor, this[i], i, this)
//         }
//     }

//     return accumutor 
// }

Array.prototype.myReduce = function(callback, initialValue) {

    let accumutor = initialValue
    let start = 0

    if(accumutor === undefined) {
        accumutor = this[0]
        start = 1
    }

    for(let i = start; i < this.length ; i++) {
        if(i in this) {
            accumutor = callback(accumutor, this[i], i, this)
        }
    }

    return accumutor;
}

Array.prototype.myForEach = function(callback) {
    for(let i=0; i<this.length; i++) {
        if( i in this) {
            callback.call(this[i], i , this)
        }
    }
}

function myPromise(executor) {

    let state = "pending"
    let value;
    let handlers = []

    function resolve(result) {
       if(state!=="pending") return 
       state = "fu;filled"
       value = result

       handlers.forEach(handle)
    }

    function reject(error) {
        if(state!=="pending") return;
        state = "rejected"
        value = error

        handlers.forEach(handle)
    }

    function handle(handler) {
        if(state==="pending") {
            handlers.push(handler)
            return
        }
        if (state === "fulfilled") {
            if (!handler.onFulfilled) {
                handler.resolve(value);
            } else {
                try {
                    const result = handler.onFulfilled(value);
                    handler.resolve(result);
                } catch (err) {
                    handler.reject(err);
                }
            }
        }
        
        if (state === "rejected") {
            if (!handler.onRejected) {
                handler.reject(value);
            } else {
                try {
                    const result = handler.onRejected(value);
                    handler.resolve(result);
                } catch (err) {
                    handler.reject(err);
                }
            }

        }
    }

    this.then = function (onFulfilled, onRejected) {
        return new myPromise((resolve, reject) => {
            handle({
                onFulfilled,
                onRejected,
                resolve,
                reject,
            });
        });
    };

    this.catch = function (onRejected) {
        return this.then(null, onRejected);
    }
    
    try {
        executor(resolve, reject)
    } catch (error) {
       reject(error) 
    }
      
    

}


function poll() {
    setTimeout(async() => {
        await fetchData();
        poll()
    }, 2000) 
}

poll()

// debounce delays execution until user stop triggering actions
// to avoid repeative xpensive api calls 

function debounce(fn, delay) {
    let timer;
    return function(...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn.apply(this.args), delay) 
    }
} 

const handleSearch  = debounce((query) => {
    fetch(`api/search?q=${query}`)
}, 300)

window.addEventListener("input", (e) => {
    handleSearch(e.target.value)
})

// throttling makes sure function runs atmost once in x time 

function throttle (fn, limit) {
    let lastcall  = 0;
    return function(...args) {
        const now = Date.now()
        if(now - lastcall >= limit) {
            lastcall = now;
            fn.apply(this,args)
        }
    }
}

window.addEventListener("scroll", throttle(() => {
    console.log("scrolling..")
}, 200))

//infinite scroling 

const observer = new IntersectionObserver((entries) => {
    if(entries[0].isIntersecting) {
        fetchNextPage()
    }
})

ResizeObserver.observe(document.querySelector("#loader"))

/*
pagination

1. offset based - page = 2 , limit = 10  --> bad for large datasets
2. cursor based - uses pointer (id, timeStamp) --> stable and scalable 
3. key set -> based on sorted column 

Real world case - Backend uses cursor pagination ,Frontend combines with infinite scroll
*/

/*
@tanstack/ react -query 

useful to handle all caching ang refrence state 
we dont't need to add manual logic for loading/error/cache states
*/

import { useQuery } from "@tanstack/react-query";

function Products() {
  const { data, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: () => fetch("/api/products").then(res => res.json()),
  });

  if (isLoading) return "Loading...";

  return data.map(p => <div key={p.id}>{p.name}</div>);
}

/*
combining infinite scroll + cursor pagination + tanstack query useInfiniteQuery + virtualization for best performat pages 

intersection observer is a browser api which detects when an element enters/leaves the viewport

abort controller is way to cancel any ongoing async operations
used with debounce to provide ready UX
*/

/*
Micro - frontend clallenges 
-> bundle dubplcacy
-> version conflict 
-> global shared state 

to resolve use : 

shared config in module federation as 
Critical libs like React should be singleton shared to avoid duplicate runtimes and hook/context issues.

strict versioning 
backward compitable contracts
shared library goverrance 
*/


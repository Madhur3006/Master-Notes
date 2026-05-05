Array.prototype.myMap = (callback) => {
    if(typeof callback!=='function') {
        throw new TypeError(callback + 'is not a function')
    }

    if(this===null) {
        throw new TypeError('object referenced is null or undefined')
    }

    let result =  []

    for(let i = 0; i<= this.length; i++) {
        result.push(callback(this[i], i, this))
    }
    return result 
}

Array.prototype.myFilter = (callback) => {
    if(typeof callback!=='function') {
        throw new TypeError(callback + 'is not a function')
    }

    if(this===null) {
        throw new TypeError('object referenced is null or undefined')
    }

    let result = [] 
    for(let i = 0; i < this.length; i++) {
        if(callback(this[i], i, this)) {
            result.push(this[i])
        }
    }
    return result;
}

Array.prototype.myReduce = (callback, initialValue) => {
    if(typeof callback !== 'function') {throw new TypeError(`${callback} is not a function type`)}
    if(this === null) {throw new TypeError('odject method refrednce is null or undefined ')}
    let accumulator;
    let startIndex = 0;

    if(!initialValue)  {
        accumulator = this[0]
        startIndex = 1
    }

    for(let i=startIndex; i< this.length; i++) {
        if(i in this) {
            accumulator = callback(this[i], i, this)
        }
    }

    return accumulator;
}

Array.prototype.forEach = (callback) => {
    for(let i =0; i< this.length; i++) {
        if (i in this) {
            callback.call(this[i], i, this)
        }
    }
}

class MyPromise {
  constructor(executor) {
    let state = "pending";
    let value;
    let handlers = [];

    function resolve(result) {
      if (state !== "pending") return;

      if (result instanceof MyPromise) {
        return result.then(resolve, reject);
      }

      state = "fulfilled";
      value = result;
      handlers.forEach(handle);
      handlers = [];
    }

    function reject(error) {
      if (state !== "pending") return;

      state = "rejected";
      value = error;
      handlers.forEach(handle);
      handlers = [];
    }

    function handle(handler) {
      if (state === "pending") {
        handlers.push(handler);
        return;
      }

      setTimeout(() => {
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
      }, 0);
    }

    this.then = function (onFulfilled, onRejected) {
      return new MyPromise((resolve, reject) => {
        handle({ onFulfilled, onRejected, resolve, reject });
      });
    };

    this.catch = function (onRejected) {
      return this.then(null, onRejected);
    };

    try {
      executor(resolve, reject);
    } catch (err) {
      reject(err);
    }
  }
}




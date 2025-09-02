import { useEffect, useState } from "react"

function Counter({c,i,p}) {
    console.log("Counter  rendderd")

    var [count, setCountFn] = useState(c);

    function incCount() {
        setCountFn(count + i)
    }

    function decCount() {
        setCountFn(count - i)
    }
  useEffect(()=>{
console.log("counter mounted")
  },[])
  useEffect(()=>{
    console.log("counter updated")
  })
    return (

        <div className="p-2 m-2 w-25 d-flex justify-content-center w-100">
            <div className="border border-2 border-success p-3 m-2">
                <h1>Count:{count}</h1>
                <button className="btn btn-success m-2" onClick={() => {
                    incCount();
                }}>inc</button>
                <button className="btn btn-danger m-2" onClick={() => {
                    decCount()
                }}>Dec</button>
                <button className="btn btn-danger m-2" onClick={() => { p(count) }}>COUNTER</button>
            </div>
        </div>
    )
}
export default Counter
import { useEffect } from "react"
import Counter from "./Counter"


function App() {
  console.log("app counter rendered")
  useEffect(()=>{
    console.log("app component mounted")
  },[])
  useEffect(()=>{
    console.log("app component updated")
  },[])


  function abc(p){
   alert(p)
  }

  return (
    <div>
<Counter c={0} i={1} p={abc}></Counter>
 </div>
  )
}
export default App
//component

import Conference from "./components/Conference"
import TalkList from "./components/TalkList"
import TalkItems from "./components/TalkItems";
import { useState } from "react"



const talks = [{id:1,speaker:"Ada Lovelace",title:"AI Ethics",time:"10:00AM"},
               {id:2,speaker:"Alan Turing",title:"Machine Logic",time:"11:00AM"},
               {id:3,speaker:"Grace Hopper",title:"Compilers 101",time:"12:00PM"}, ]; 

function App() {

  const [schedule, setSchedule] = useState([])

  return (
   <div>
    <Conference>Conference Schedule</Conference>
    <TalkList schedule={schedule} onSetSchedule={setSchedule} talks={talks} />
    <TalkItems talks={talks} schedule={schedule}/>
   </div>

  )
}

export default App

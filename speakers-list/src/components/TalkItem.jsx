// import TalkItems from "./TalkItems"

function TalkItem( {speaker,schedule, onSetSchedule, title, talk,  time}) {


    //   function handleAddSchedule() {
    //     onSetSchedule((prev) => [...prev, talk])
    // }

    const handleSelect = () => {
    if (!schedule.find((t) => t.id === talk.id)) {
      onSetSchedule((prev) => [...prev, talk]);
    }
  };

  return (
    <div>
       <p> {title} </p> 
        <p>{speaker} — {time}</p>
        <button onClick={handleSelect}>Select</button>
    </div>
  )
}

export default TalkItem


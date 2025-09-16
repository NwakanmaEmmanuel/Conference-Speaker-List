import React from 'react'

function TalkItems({schedule }) {


  return (
    <div>
                {schedule.length === 0 && <p>No talks selected yet</p>}
            <ul>
                    {schedule.map((mytalk) => (
                    <li key={mytalk.id}>
                        {mytalk.title} at {mytalk.time} — {mytalk.speaker}
                    </li>
                        ))}
            </ul>
        
        
        
        
    </div>
  )
}

export default TalkItems
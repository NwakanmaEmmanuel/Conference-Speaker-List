
import TalkItem from './TalkItem'

function TalkList( {talks, schedule, onSetSchedule}) {
    return(
        <div>
            <h1>Available Talks</h1>
            <div>
                {talks.map((talk) => (
                      <TalkItem key={talk.id} schedule={schedule} onSetSchedule={onSetSchedule} id={talk.id} talk={talk} speaker={talk.speaker} title={talk.title} time={talk.time} />
                ))}
            </div>
        </div>
    )


}

export default TalkList
import {Chrono} from 'react-chrono'
import CourseTimelineCard from '../CourseTimelineCard'
import ProjectTimelineCard from '../ProjectTimelineCard'

import './index.css'

const TimelineView = props => {
  const {timelineItemsList} = props

  const chronoItems = timelineItemsList.map(item => ({
    title: item.title,
  }))

  const renderTimelineCard = item => {
    if (item.categoryId === 'COURSE') {
      return <CourseTimelineCard courseDetails={item} />
    }
    return <ProjectTimelineCard projectDetails={item} />
  }

  return (
    <div className="timeline-view-container">
      <h1 className="main-heading">
        MY JOURNEY OF <span className="highlight-text">CCBP 4.0</span>
      </h1>
      <Chrono
        items={chronoItems}
        mode="VERTICAL_ALTERNATING"
        theme={{
          primary: '#0967d2',
          secondary: '#ffffff',
          cardBgColor: '#ffffff',
          titleColor: '#1e293b',
        }}
      >
        {timelineItemsList.map(item => renderTimelineCard(item))}
      </Chrono>
    </div>
  )
}

export default TimelineView

import {AiFillClockCircle} from 'react-icons/ai'
import './index.css'

const CourseTimelineCard = props => {
  const {courseDetails} = props
  const {courseTitle, description, duration, tagsList} = courseDetails

  return (
    <div className="course-card">
      <div className="course-header">
        <h1 className="course-title">{courseTitle}</h1>
        <div className="duration-container">
          <AiFillClockCircle className="icon" />
          <p className="duration-text">{duration}</p>
        </div>
      </div>

      <p className="course-description">{description}</p>

      <div className="tags-list">
        {tagsList.map(tag => (
          <p key={tag.id} className="tag-item">
            {tag.name}
          </p>
        ))}
      </div>
    </div>
  )
}

export default CourseTimelineCard

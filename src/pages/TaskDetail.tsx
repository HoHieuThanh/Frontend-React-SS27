import {useParams} from 'react-router-dom'
import { task } from '../data/data';
function TaskDetail() {
  const {id} = useParams()
  const taskDetail = task.find(t => t.id === Number(id));
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px', gap: '20px'}}>
      <h1>{taskDetail?.title}</h1>
      <p>{taskDetail?.description}</p>
      <button onClick={() => window.history.back()}>Quay lại</button>
    </div>
  )
}

export default TaskDetail
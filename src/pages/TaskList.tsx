import { Link } from 'react-router-dom';
import { task } from '../data/data';

function TaskList() {

  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px', gap: '20px'}}>
        <h1>Danh sách công việc</h1>
        <ul>
            {task.map(t => (
                <li key={t.id} style={{border: '1px solid #ccc', padding: '20px', marginBottom: '10px', width: '400px', listStyleType: 'none'}}>
                    <h3>{t.title}</h3>
                    <p>{t.description}</p>
                    <Link to={`/tasks/${t.id}`}>Xem chi tiết</Link>
                </li>
            ))}
        </ul>
    </div>
  )
}

export default TaskList
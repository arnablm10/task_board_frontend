import { createRoot } from 'react-dom/client'
import './index.css'
import TaskBoardApp from './TaskBoardApp.jsx'
import store from './redux/store.jsx'
import { Provider } from 'react-redux'

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <TaskBoardApp />
  </Provider>,
)

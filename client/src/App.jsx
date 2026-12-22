import Routes from './routes'
import './index.css'
import { useUser } from './context';

function App() {
  const { loading } = useUser();
  if (loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-3 bg-bg">
        <div className="h-8 w-8 animate-spin rounded-full border-4  border-t-[#0477bf]" />
      </div>
    )
  }
  
  return <Routes/>
}

export default App

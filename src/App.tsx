// React is auto-imported by Vite with JSX transform
import './index.css'; // Import Tailwind CSS
import Calculator from './components/Calculator';

function App() {
  return (
    <main className='bg-gray-100 min-h-screen flex items-center justify-center'>
      <Calculator />
    </main>
  );
}

export default App;
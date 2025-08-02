import './App.css'
import './styles.css'
import Header from './components/Header'
import Footer from './components/Footer'
import MoviesGrid from './components/MoviesGrid'

function App() {

  return (
    <>
      <div>
        <div className="contianer">
          <Header />
        </div>
        <MoviesGrid />
        <Footer />
      </div>
    </>
  )
}

export default App

// import './App.css'
// import Navbar from './component/Navbar'
// import Banner from './component/Banner'
// import Recipes from './component/Recipes'
// import Function from './component/Function'

// function App() {


//   return (
//     <>
//       <Navbar></Navbar>
//       <Banner></Banner>
//       <Recipes></Recipes>
//       <Function></Function>
//     </>
//   )
// }

// export default App




import './App.css'
import Navbar from './component/Navbar'
import Banner from './component/Banner'
import Recipes from './component/Recipes'
import Function from './component/Function'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Banner />
      <Recipes />
      <Function />
    </div>
  )
}

export default App

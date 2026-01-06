import styles from './App.module.css'

import TheHeader from "./components/TheHeader"
import TheBody from "./components/TheBody"
import TheFooter from "./components/TheFooter"

function App() {
 
   
  return (
    <div className={styles.main}>
      <div className={styles.container}>
         <TheHeader/>
         <TheBody/>
         <TheFooter/>
      </div>
    </div> 
  )
}

export default App

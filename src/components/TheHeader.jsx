import styles from'./TheHeader.module.css'

function TheHeader() {
 
   
  return (
    <div className={styles.container}>
      <h1>CalIMC</h1>
        <p>
           Calcule seu peso ideal com o CalIMC e descubra que você não está gordo, apenas tem ossos largos.
       </p>
    </div> 
  )
}

export default TheHeader

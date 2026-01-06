
import styles from './TheAnimationBody.module.css'

import hM from '../images/h_Magro.png'
import hG from '../images/h_Gordo.png'
import hN from '../images/h_Normal.png'
import hsG from '../images/h_superGordo.png'

import mM from '../images/m_Magra.png'
import mN from '../images/m_Normal.png'
import mG from '../images/m_Gordo.png'
import msG from '../images/m_superGorda.png'

function TheAnimationBody({sexo,imc}) {

  const img = {
    Mascu:{
      magro:hM,
      normal:hN,
      gordo:hG,
      superGordo:hsG
    },
    Femin:{
      magro:mM,
      normal:mN,
      gordo:mG,
      superGordo:msG
    }
  } 
  let normaImc

  if(imc < 18.5){
       normaImc="magro"
  }else if(imc >= 18.5 && imc < 25){
         normaImc="normal"
  }else if(imc >= 25 && imc <= 29.9){
         normaImc="gordo"
  }else if(imc>29.9){
        normaImc="superGordo"
  }
   
  return (
  <div className={styles.conteiner}>

    <div>
         <img src={img[sexo][normaImc]} alt="ainda assim vc e sexy!" />
       
    </div>

  </div>
  )
}

export default TheAnimationBody




import styles from './TheBody.module.css'

import TheAnimationBody from "./Animation/TheAnimationBody"
import TheInput from "./form/TheInput"
import FrasesSaude from "./Animation/FrasesSaude"

import {useState} from 'react'

function TheBody() {
  let [p1,setP1] = useState('')
  let [p2,setP2] = useState('')

   const [genero,setGenero]=useState('Mascu')
    let imc = p2 !== 0 ? p1 / (p2 * p2/10000) : 0;
     if((p1=="") || (p2=="")){ imc= "" }
  return (
    <div className={styles.container}>
      <section>
           <TheAnimationBody
            sexo={genero}
            imc={imc}
           />
      </section>
      <section>
              <TheInput text={"digite seu peso: "}
                        placeholder={"ex:54"}
                        type={"number"}
                        onChange={(e)=>{setP1(e.target.value)}}
                        />
              <TheInput text={"digite sua altura: "}
                        placeholder={"ex:175"}
                        type={"number"}
                        onChange={(e)=>{setP2(e.target.value)}}
                        />
         <div className={styles.genero}>
            <label htmlFor=""> Género</label>
            <select
              value={genero} 
              onChange={(e)=>setGenero(e.target.value)}
              >
              <option value="Mascu">Masculino</option>
              <option value="Femin">Feminino</option>
            </select>  
            
          </div>
         <p>IMC:<span>{imc != "" || imc != 0 ? (parseFloat(imc.toFixed(2))): imc=0}</span></p>   
       </section>
      <section>
          <FrasesSaude
            sexo={genero}
            imc={imc}
            />
      </section>


    </div>
  )
}
export default TheBody

  import styles from './TheInput.module.css'

  


function TheInput({text,type,num,placeholder,onChange}){
return(
    <div className={styles.container}>
        <label htmlFor="">{text}</label>
        <input
          type={type}
          value={num}
          placeholder={placeholder}
          onChange={onChange}/>
    </div>
)
}
export default TheInput



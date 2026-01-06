
import styles from './FrasesSaude.module.css'



function FrasesSaude({sexo,imc}) {

 
  let paragrafo=""
  let alertaSerio=""
   console.log(imc)
  if(imc == "" || imc ==0 ){
   paragrafo="IMC (Índice de Massa Corporal) é uma medida usada para avaliar se o peso está adequado em relação à altura.Ele ajuda a identificar se a pessoa está abaixo do peso, no peso normal, com sobrepeso ou obesidade."
   alertaSerio= `Classificação do IMC (Adultos)  Menor que 18,5: Abaixo do peso. Entre 18,5 e 24,9: Peso normal (saudável). Entre 25 e 29,9: Sobrepeso (acima do peso). Igual ou acima de 30: Obesidade (com diferentes níveis). 
    `
   
  }

 //frases para os homens 
 if(sexo=="Mascu"){
  if(imc > 0 && imc< 18.5){
       paragrafo='Magro assim, aposto que está treinando pra ser dublê de filme de terror. Poderia ser um alien ou um zumbi esquelético. Mas isso não importa. O importante é cuidar da saúde!'
       alertaSerio = "Seu peso está abaixo do recomendado. Buscar uma alimentação adequada e acompanhamento pode melhorar sua saúde e disposição."
  }else
     if(imc >= 18.5 && imc < 25){
         paragrafo=" Peso normal. Você está no ideal, mas não se ache não. Saúde não fica só na embalagem ou no volume. Vai ter que fazer cardio, melhorar a dieta e beber bastante água. Saúde não se resume ao peso, e sim a bons hábitos."
         alertaSerio = "Seu peso está dentro da faixa considerada saudável. Manter bons hábitos é essencial para continuar bem."

     }else 
    if(imc >= 25 && imc <= 29.9){        
      paragrafo=" Vai ser chamado de fofinho, e está tudo bem. Mas lembre-se: nosso corpo é único. Cuidar dele é cuidar de si mesmo."
      alertaSerio = "Você está acima do peso ideal. Pequenas mudanças na rotina já contribuem para melhorar sua saúde."
    }else
     if(imc>29.9){
        paragrafo=" No meio do salão ninguém balança mais que você. Vamos usar essa felicidade toda pra queimar umas calorias!"
        alertaSerio = "O excesso de peso pode impactar sua saúde. Procurar hábitos mais ativos é um passo importante."

      }
  }
  if(sexo=="Femin"){
  if(imc < 18.5){
       paragrafo=" Uhm… você é modelo, não é? Magrinha desse jeito parece mesmo uma. Só não exagere. Até pra desfilar nas passarelas precisa de força nas pernas. Então, faça uma refeição saudável e vamos desfilar!"
       alertaSerio = "Seu peso está abaixo do recomendado. Cuidar da alimentação e do bem-estar é fundamental."

      }else 
    if(imc >= 18.5 && imc < 25){
         paragrafo=" Peso ideal para a altura ideal. O que falta pra ser mais feliz? Beber água? Comer bem? Ganhar na mega-sena? Amor? Não… esse último só dá decepção e me faz passar o dia inteiro comendo chocolate."
         alertaSerio= "Seu peso está dentro do intervalo saudável. Continue priorizando hábitos equilibrados."

        }else 
    if(imc >= 25 && imc <= 29.9){
         paragrafo="Excesso de fofura no ar. Mas fofura também precisa de cuidado, movimenta-se, viva, dance, vamos fazer desses quilinhos a mais uma fonte infinita de energia."
         alertaSerio = "Você está acima do peso ideal. Adotar uma rotina mais saudável pode trazer muitos benefícios."

        }else
     if(imc>29.9){
        
      paragrafo=" Personalidade grande, coração maior ainda. Agora só falta dar um pouco mais de atenção à saúde, porque você merece viver tudo isso com mais fôlego."
      alertaSerio = "O excesso de peso pode afetar sua saúde. Buscar orientação e cuidar de si é um ato importante."

    }
}
  return (
  <div className={styles.conteiner}>
        
    <div  className={styles.recadozoa}>
       <p>{paragrafo}</p>
    </div>

    <div className={styles.paposerio} >
        <h2>Alerta</h2>
        <p>{alertaSerio}</p>
    </div>

  </div>
  )
}

export default FrasesSaude



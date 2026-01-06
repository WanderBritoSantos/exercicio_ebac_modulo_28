import {FaFacebook, FaInstagram, FaLinkedin, FaGithub} from 'react-icons/fa'

import styles from './TheFooter.module.css'

function TheFooter(){
    return(
        <>
          <footer>
            <ul className={styles.social_list}>
                <li>
                   <a href="">
                          <FaFacebook/>
                    </a>
                    
                </li>
                <li>
                  <a href="http:https://www.instagram.com/wander_rigoroso/">
                    <FaInstagram/>
                  </a>
                </li>
                <li>
                  <a href="http:https://www.linkedin.com/in/wanderson-brito-santos-6284a01ab/">
                    <FaLinkedin/>
                  </a>
                </li> 

                <li>
                  <a href="https://github.com/WanderBritoSantos">
                      <FaGithub/>
                  </a>
                  </li>
            </ul>
            <p>
              <span> CalIMC</span> &copy;   2026
            </p>
         </footer>

   
        </>
    )
}

export default TheFooter

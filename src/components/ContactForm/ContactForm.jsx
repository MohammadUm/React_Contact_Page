import Button from '../Button/Button'
import styles from './ContactForm.module.css'
import { TbMessage2Filled } from "react-icons/tb";
import { FaPhoneAlt } from "react-icons/fa";
import { MdOutlineMail } from "react-icons/md";
import { useState } from 'react';


const ContactForm = () => {

  const [name,setName] = useState("Alice")
  const [email,setEmail] = useState("Alice@gmail.com")
  const [text,setText] = useState("Welcome")


  

const onSubmit = (event)=>{

  event.preventDefault();//prevents default behaviour so the page does not reload and  we can submit the form 

setName(event.target[0].value);
setEmail(event.target[1].value);
setText(event.target[2].value);




  console.log({name, email, text})


}


  return (
   <section className={`container ${styles.container}`}>
        <div className={styles.contact_form}>
          <div className={styles.top_btn}>
           <Button text="VIA SUPPORT CHAT" icon={ <TbMessage2Filled fontSize="24px"/> }/>{/*Here text and icon is a property //and because of this the button will get the icon and text */}
           <Button text="VIA CALL" icon={ <FaPhoneAlt fontSize="24px"  />  }/>{/*These are two different buttons we are just changing the text prop and icon prop*/}
           </div>
              <Button
               isOutline={true}
               text="VIA EMAIL FORM " icon={ <MdOutlineMail fontSize="24px"  />  }/>
              <form onSubmit={onSubmit}>{/*On submit referrence pass kardiya*/}
              <div className={styles.form_control}>
                <label htmlFor="name">Name</label>
              <input type="text" name='name' />
              </div>

              <div className={styles.form_control}>
                <label htmlFor="email">email</label>
              <input type="email" name='email' />
              </div>

               <div className={styles.form_control}>
                <label htmlFor="text">Text</label>
                <textarea name="text" rows={8}></textarea>
              </div>
             <div style={{
              display:"flex",
              justifyContent:"end",
             }}>
                    <Button text="Submit Button "  ></Button>
             </div>
                    <div>
                      {
                        name + " " + email + " " + text
                      }
                    </div>
              </form>

          </div>
        <div className={styles.contact_image}>
          <img src="./images/Service 24_7-pana 1.png" alt="24/7_service_img" />
        </div>
   </section>

  )
}

export default ContactForm

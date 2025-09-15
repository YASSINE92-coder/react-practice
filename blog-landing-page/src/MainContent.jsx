import {React , useState}from 'react'

function MainContent() {

  const [cards,setCards]=useState([]);

  return (
    <main>
       <article>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Est laborum nemo doloremque? Temporibus magni, 
        ut aliquam totam optio recusandae,nulla ad suscipit voluptates sapiente voluptate repellendus reiciendis, 
        fugiat odit eveniet?
       </article>
        <div>
          <img src="/react.svg" alt="none" />
        </div>
    </main>
  )
}

export default MainContent
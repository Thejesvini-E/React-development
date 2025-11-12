import React, { useRef } from "react";

function UncontrolledForm()
{
        let nameRef=useRef(null);
        //logic for on submit
        function handleSubmit(e)
            {
                e.preventDefault();
                //alert(`my name is ${nameRef.current.value} `) ;
                alert("username:"+nameRef.current.value);
            }
            // and my email is :${email}

    return(
        <div>
             <h1>UnControlled Form</h1>
             {/* <h2>{nameRef.current.value}</h2> */}
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">username</label>
                   
                <input type="text"
                 id="name"
                 placeholder="enter your name"
                 ref={nameRef}
                 /><br/>
                {/* <br/>
                <label htmlFor="email">Email:</label>
            
                <input type="email" 
                id="email"
                placeholder="enter your email"
                
                ref={useRef}
                />
                <br/> */}
                <button type="sumbit">Click</button>

            </form>
        </div>
    )

}export default UncontrolledForm
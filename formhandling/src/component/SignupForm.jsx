// // import React, { use, useState } from "react";

// // function SignupForm()
// // {

// //     let [formdata,setformdata]=useState({
// //         name:"",
// //         email:"",
// //         password:"",
// //         confirm:""
// //     })
// //     //handle error
// //     let [Errors,setError]=useState({});

// //     //to see the data in ui

// //     let[submitData,setsubmitData]=useState(null);

// //     function handleChange(e){
// //         let{name,value}=e.target;
// //         setformdata((prevState)=>({
// //             ...prevState,
// //             [name]:value
// //         }))
// //     }
// //     function handleChange(e)
// //     {
// //         e.preventDefault();
// //         let {name,email,password,confirm}=formdata;
// //         let newError={};

// //         //condition for checing error
// //         if(!name) newError.name="Name is required";
// //         if(!email) newError.email="Email is required";
// //         else if(!email.includes("@")) newError.email="Email is incorrect";
// //         if(!password) newError.password="Password is required";
// //         if(!confirm) newError.confirm="Password is required";
// //         else if(password!==confirm) newError.confirm="Password is incorrect";

// //         if(Object.keys(newError).length>0){
// //             setError(newError);
// //             return;
// //         }
// //         setError({});
// //         setsubmitData(formdata);
// //         setformdata({
// //         name:"",
// //         email:"",
// //         password:"",
// //         confirm:""
// //         })
// //     }
// //     return(
// //         <div>
// //             <form>
// //                 <label htmlFor="username">username</label>
// //                 <input type="text"
// //                 name="name"
// //                 id="username"
// //                 placeholder="enter your name"
// //                 value={formdata.name}
// //                 onChange={handleChange}/>
// //                 <br/>{Errors.name &&<p style={{color:"red"}}>{Errors.name}</p>}
// //                 <label htmlFor="email">email</label>
// //                 <input type="email"
// //                 name="email"
// //                 id="email"
// //                 placeholder="enter your email"
// //                 value={formdata.email}
// //                 onChange={handleChange}/>
// //                 <br/>{Errors.email &&<p style={{color:"red"}}>{Errors.email}</p>}
// //                 <label htmlFor="password">password:</label>
// //                 <input type="password"
// //                 name="password"
// //                 id="password"
// //                 placeholder="enter your password"
// //                 value={formdata.password}
// //                 onChange={handleChange}/>
// //                 <br/>{Errors.password &&<p style={{color:"red"}}>{Errors.password}</p>}
// //                 <label htmlFor="confirm">confirm password:</label>
// //                 <input type="password"
// //                 name="confirm"
// //                 id="confirm"
// //                 placeholder="enter your password"
// //                 value={formdata.confirm}
// //                 onChange={handleChange}/>
// //                 <br/>{Errors.confirm &&<p style={{color:"red"}}>{Errors.confirm}</p>}
// //                 <button type="submit">Sign-Up</button>
// //             </form>
// //             {/*show from data */}
// //             {
// //                 submitData &&(
// //                     <div>
// //                         <h3>username:{submitData.name}</h3>
// //                         <h3>email:{submitData.email}</h3>
// //                         <h3>password:{submitData.password}</h3>
// //                         {/* <h3>confirmpassword:{submitData.confirm}</h3> */}
// //                     </div>
// //                 )
// //             }
// //         </div>
// //     )
// // }export default SignupForm

// import React, { useState } from 'react';
// function Signup(){
//     let[formData,setFormdata]=useState({

//         name:"",
//         email:"",
//         password:"",
//         confirmPassword:""
//     })


//     //handle error
//     let[errors,seterror]=useState({});
//     //to see data in UI
//     let[submitdata,setsubmitdata]=useState(null);
//     //logic for handle change
//     function handleChange(e)
//     {
//         let{name,value}=e.target;
//         setFormdata((prevState)=>(
//             {
//                 ...prevState,
//                 [name]:value
//             }
//         ))

//     }
//     //handle submit from
//     function handleSubmit(e)
//     {
//         e.preventDefault();
//         let { name,email,password,confirmPassword}=formData;
//         let newError={};
//         //condition to check error

//         {
//             if(!name)newError.name="Name is required";
//             if(!email)newError.email="Email is required";
//             else if(!email.includes("@"))newError.email="Email is incorrect";
//             if(!password)newError.password="Password is required";
//             if(!confirmPassword)newError.confirmPassword="Password is required";
//             else if(password!==confirmPassword)newError.confirmPassword="Password is incorrect";

//             if(Object.keys(newError).length>0){
//                 seterror(newError);
//                 return;
//             }
//             seterror({});
//             setsubmitdata(formData);
//             setFormdata({
//                 name:"",
//                 email:"",
//                 password:"",
//                 confirmPassword:""
//             })
//         }
//     }
//    return(
//     <div>
//         <form onSubmit={handleSubmit}>
//             <label htmlFor='username'>User Name: </label>
//             <input
//             type='text'
//             name='name'
//             id='username'
//             placeholder='Enter your name'
//             value={formData.name}
//             onChange={handleChange}
//             />
//             <br/>
//             {errors.name && <p style={{color:"red"}}>{errors.name}</p>}


//             <label htmlFor='email'> Email :</label>
//             <input
//             type='email'
//             name='email'
//             id='email'
//             placeholder='Enter user email'
//             value={formData.email}
//             onChange={handleChange}
//             />
//             <br/>
//             {errors.email && <p style={{color:"red"}}>{errors.email}</p>}


//             <label htmlFor='pass'> Password :</label>
//             <input
//             type='password'
//             name='password'
//             id='pass'
//             placeholder='Enter password'
//             value={formData.password}
//             onChange={handleChange}
//             />
//             <br/>
//             {errors.password && <p style={{color:"red"}}>{errors.password}</p>}


//             <label htmlFor='confirm'>Confirm Password :</label>
//             <input
//             type='password'
//             name='confirm'
//             id='confirm'
//             placeholder='Confirm entered password'
//             value={formData.confirm}
//             onChange={handleChange}
//             />
//             <br/>
//             {errors.confirmPassword && <p style={{color:"red"}}>{errors.confirmPassword}</p>}
//             <button type='Submit'>Sign-Up</button>
            

//         </form>
//         {/* show form data */}

//         {
//             submitdata && (
//                 <div>
//                     <h1>USER DATA</h1>
//                     <h3>User Name : {submitdata.name}</h3>
//                     <h4>Email : {submitdata.email}</h4>
//                     <h5>Password : {submitdata.password}</h5>
//                 </div>
//             )
//         }
//     </div>
//     )
// }
// export default Signup;


import React, { useState } from "react";

function SignUpForm(){
    let[formData,setFormdata]=useState({
        name:"",
        email:"",
        password:"",
        confirmPassword:""
    })

    //handle error
    let[errors,setErrors]=useState({});

    //to see the data in ui
    let[submitdata,setSubmitdata]=useState(null);

    //logic for handlechange
    function handleChange(e){
        let{name,value}=e.target;
        setFormdata((prevState)=>(
            {
            ...prevState,
            [name]:value
        }
    ))
    }

    //handle submit form
function handleSubmit(e){
    e.preventDefault();
    let{name,email,password,confirmPassword}=formData;
    let newError={};

    //condition for checking error
    if(!name) newError.name="Name is required";
    if(!email) newError.email="Email is required";
    else if(!email.includes("@"))newError.email="Email is inCorrect";
    if(!password) newError.password="Password is requied";
    if(!confirmPassword) newError.confirmPassword="Password is requied";
    else if(password !==confirmPassword)
        newError.confirmPassword="Password is incorrect";

    //console.log(newError)
    if(Object.keys(newError).length>0){
        setErrors(newError);
        return;
    }
    setErrors({});
    setSubmitdata(formData);
    setFormdata({
        name:"",
        email:"",
        password:"",
        confirmPassword:""
    })

}
    return(
        <div>
        <form onSubmit={handleSubmit}>
            <label htmlFor="username">UserName:</label>
            <input
            type="text"
            name="name"
            id="username"
            placeholder="enter your Name"
            value={formData.name}
            onChange={handleChange}
            />
            <br />
            {errors.name && <p style={{color:"red"}}>{errors.name}</p>}

            <label htmlFor="email">Email:</label>
            <input
            type="email"
            name="email"
            id="email"
            placeholder="enter user email"
            value={formData.email}
            onChange={handleChange}
            />
            <br />
            {errors.email && <p style={{color:"red"}}>{errors.email}</p>}

            <label htmlFor="pass">Password:</label>
            <input
            type="password"
            name="password"
            id="password"
            placeholder="enter the password"
            value={formData.pass}
            onChange={handleChange}
            />
            <br/>
            {errors.password && <p style={{color:"red"}}>{errors.password}</p>}

            <label htmlFor="confirm">Confirm Password:</label>
            <input
            type="password"
            name="confirmPassword"
            id="confirmPassword"
            placeholder="enter confirm password"
            value={formData.confirmPassword}
            onChange={handleChange}
            />
            <br />
            {errors.confirmPassword && <p style={{color:"red"}}>{errors.confirmPassword}</p>}
            <button type="submit">Sign-Up</button>

        </form>
        {/*show form data */}
        {
            submitdata && (
                <div>
                    <h1>USER DATA</h1>
                    <h3>user Name:{submitdata.name}</h3>
                    <h4>email:{submitdata.email}</h4>
                    <h5>password:{submitdata.password}</h5>
                    </div>
            )
        }
        </div>
    )
}
export default SignUpForm;
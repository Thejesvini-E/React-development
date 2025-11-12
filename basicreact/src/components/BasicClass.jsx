import React, { Component } from "react";

class BasicClass extends Component{
    constructor(props){
        super(props)
    }
    render(){
        return(
            <div>
                <h1>Basic Class</h1>
                <h1>my name is {this.props.name}</h1>
            </div>
        )
    }
}
export default BasicClass;

export class HelperComponent extends Component{
    constructor(props){
        super(props)
    }
    render(){
        return(
            <div>
                <h1> This is Helper Component Basic Class</h1>
                <p>my clg name {this.props.clg}</p>
            </div>
        )
    }
}
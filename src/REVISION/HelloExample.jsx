import React,{Component} from "react";
class HelloExample extends Component{
    constructor(props)
    {
        super(props);
    }
    render()
    {
         return(
    <h1>Hello {this.props.name} i love {this.props.tech}</h1>
    )
    }
}
export default HelloExample


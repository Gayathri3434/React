import React,{Component} from "react";
import './CountApp.css'
export default class CountApp extends Component {
    constructor(props){
        super(props)
        this.state={
            count:0,
        }
    }
    handleIncrement=()=>{
        this.setState({count:this.state.count+1})
    }
    handleDecrement=()=>{
        if(this.state.count>0){
        this.setState({count:this.state.count-1})
    }
};
handleReset=()=>{
   this.setState({count:0})
}
  render() {
    return (
      <div className="count-card">
        <h1 className="task-title">STATE-TASK USING CLASS COMPONENT</h1>
        <h2>Counter Application</h2>
        <p className="count-label">Current Count</p>
        <h1 className="count-num">{this.state.count}</h1>
        <button className="increment" onClick={this.handleIncrement}>+ Increment</button>
        <button className="decrement" onClick={this.handleDecrement}>- Decrement</button>
        <button className="reset" onClick={this.handleReset}>Reset</button>
      </div>
    );
  }
}
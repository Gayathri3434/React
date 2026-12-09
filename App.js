// Cards using props

import React,{Component} from "react";
import PropsEx from "./Cards";

export default class App extends Component {
  render() {
    return (
      <div>
        <PropsEx url="assets\start.jpg" num={1} />
        <PropsEx url="assets\sita_Ramam.jpg" num={2}/>
        <PropsEx url="assets\amaran.jpg" num={3} />
        <PropsEx url="assets\major.jpg" num={4} />
        <PropsEx url="assets\first.jpg" num={5}/>
        <PropsEx url="assets\beauty.jpg" num={6}/>
        <PropsEx url="assets\ene2.png" num={7}/>
        <PropsEx url="assets\heidi.jpg" num={8}/>
        <PropsEx url="assets\avengers.jpg" num={9}/>
        <PropsEx url="assets\motupatulu.jpg" num={10} />
      </div>
    )
  }
}

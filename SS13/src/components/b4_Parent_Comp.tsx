import { Component } from 'react'
import Children_Comp from './b4_Children_Comp';

interface ParenProps{};
interface ParentState{
    name: string;
}
export default class Parent_Comp extends Component<ParenProps, ParentState> {
    constructor(props: ParenProps){
        super(props);
        this.state = {
            name: "Tạ Xuân Chiến"
        }
    }
  render() {
    return (
      <div>
        <h3>Họ và Tên bên components cha: {this.state.name}</h3>
        <Children_Comp name = {this.state.name}></Children_Comp>
        </div>
    )
  }
}

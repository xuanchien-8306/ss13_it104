import { Component } from 'react'

type PropsType = {
    name: string;
}
export default class Children_Comp extends Component<PropsType> {
  render() {
    return (
        <div>
            <h3>Họ và Tên bên components con: {this.props.name}</h3>
        </div>
    )   
  }
}

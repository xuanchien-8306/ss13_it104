import { Component } from 'react'

interface OutNameProps{};
// khai báo kiểu dữ liệu cho state
interface OutNameState{
    name: string;
}

export default class Exercises01 extends Component<OutNameProps, OutNameState> {
    constructor(props: OutNameState){
        super(props);
        this.state = {
            name: "Nguyễn Minh Sơn"
        };
    }
    
  render() {
    return (
      <div style={{fontSize:"30px"}}><b>Họ và Tên: {this.state.name}</b></div>
    )
  }
}

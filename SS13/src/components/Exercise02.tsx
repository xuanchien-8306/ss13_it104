import { Component } from 'react'

interface Exercise02Props{};
interface Exercise02State{
    id: number,
    name: string,
    dob: string,
    addRess: string,
}

export default class Exercise02 extends Component<Exercise02Props, Exercise02State> {
    constructor(props: Exercise02State){
        super(props);
        this.state = {id: 1, name: "Tạ Xuân Chiến", dob: "08/03/2006", addRess: "Hà Đông, Hà Nội"};
    }
  render() {
    return (
      <div style={{fontSize:"30px", font:"bold"}}>
        <h3>Thông tin cá nhân</h3>  
        <p>
            Id: {this.state.id}
           <br /> Tên: {this.state.name}
           <br /> Ngày sinh: {this.state.dob}
           <br /> Địa chỉ: {this.state.addRess}
        </p>
      </div>
    )
  }
}

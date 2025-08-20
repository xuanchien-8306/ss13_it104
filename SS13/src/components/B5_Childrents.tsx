import { Component } from 'react'

type PropsType = {
    id: number,
    name: string,
    price: number,
    quantity: number,
}

export default class b5_Children extends Component<PropsType> {
  render() {
    return (
      <div style={{font:"bold", fontSize:"30px"}}>
        <h3>Dữ liệu trong components con</h3>
        <p>
            Id: {this.props.id} <br />
            Product name: {this.props.name} <br />
            Price: {this.props.price.toLocaleString("vi-vn")}đ <br />
            Quantity: {this.props.quantity} <br />
        </p>
      </div>
    )
  }
}

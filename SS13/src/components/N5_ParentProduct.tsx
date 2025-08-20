import { Component } from 'react'
import Childrents from './B5_Childrents'
interface Product{
    id: number,
    name: string,
    price: number,
    quantity: number
}


export default class b5_Paren extends Component<{},Product> {
    constructor(props: {}){
        super(props);
        this.state = {
            id: 1,
            name: "Bưởi ba rọi",
            price: 12000,
            quantity: 6,
        }
    }
  render() {
    return (
      <div>
        <Childrents 
          id={this.state.id}
          name={this.state.name}
          price={this.state.price}
          quantity={this.state.quantity}
        />
      </div>
    )
  }
}

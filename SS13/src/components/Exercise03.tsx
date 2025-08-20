import { Component } from 'react'
interface User{
    id: number;
    name: string;
    age: number;
}
interface Exercise03Props{};
interface Exercise03State{
    users: User[];
}

export default class Exercise03 extends Component<Exercise03Props, Exercise03State> {
    constructor(props: Exercise03State){
        super(props);
        this.state = {
            users:[
                {id:1, name:"Thắng", age: 19},
                {id:2, name: "Chiến", age: 20},
                {id: 3, name: "Hưng", age: 23},
            ],
        };
    }
  render() {
    return (
      <div>
        <h2>Danh sách User</h2>
        <table cellPadding={10} style={{border:"1px solid black",borderCollapse:"collapse"}}>
            <thead>
                <tr>
                    <th style={{border:"1px solid black"}}>Id</th>
                    <th style={{border:"1px solid black"}}>Name</th>
                    <th style={{border:"1px solid black"}}>Age</th>
                </tr>
            </thead>
            <tbody>
                {this.state.users.map((u) => (
                    <tr key={u.id}>
                        <td style={{border:"1px solid black"}}>{u.id}</td>
                        <td style={{border:"1px solid black"}}>{u.name}</td>
                        <td style={{border:"1px solid black"}}>{u.age}</td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
    )
  }
}


import { useState } from 'react'
import './App.css'
import ColorBox from './components/ColorBox.jsx'
import Items from './components/Items.jsx';
import Posts from './components/Posts.jsx';
import Questions from './components/Questions.jsx';

function App() {
  const [color, setColor] = useState("white");
  const [gioHang, setGioHang] = useState([])

  const [input, setInput] = useState("");
  const [items, setItems] = useState([]);
  const tong = gioHang.reduce((sum, item)=>sum+item.price,0);

  const products = [
    {name: "Book", price: 10000},
    {name: "Pen", price: 5000},
    {name: "Notebook", price: 7000}  ]

  function add(){
    if (input.trim() !== ""){
      setItems([...items, input]);
      setInput("");
    }
  }
  function themVaoGioHang(sp){
    setGioHang([...gioHang,sp])
  }
  

  return (
    <>
      <div className='app'>

           <h1>Bài 1: To-do List</h1>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Nhập công việc"
      />
      <button onClick={add}>
        Add
      </button>
      <Items items={items}/>
        <h1> Bài 2: Color Picker</h1>

        

        <button onClick={() => setColor("red")}>red</button>
        <button onClick={() => setColor("green")}>green</button>
        <button onClick={() => setColor("yellow")}>yellow</button>
        <ColorBox color={color} />

      <h1>
        Bài 3: Giỏ Hàng
      </h1>
      <h2>Sản phẩm </h2>
      {products.map((p,index)=>(
        <div key={index} > {p.name} - {p.price}đ <button
        onClick={()=>themVaoGioHang(p)}>Thêm</button> </div>
      )
      )}
      <h2>Giỏ hàng </h2>
      {gioHang.map((item,index)=>(
        <li key={index}>
          {item.name} - {item.price}đ
        </li>
      ))}
      <h3>Tong tien: {tong}</h3>

      <h1>Bài 4: Like/Dislike Post</h1>

      <Posts text="Học react có khó không"></Posts>
      <Posts text="Hello world"></Posts>
      <Posts text="Lập trình web có vui không"></Posts>

      <h1>Bài 5: Quiz App</h1>
      <Questions></Questions>

      </div>
    </>
  )
}

export default App

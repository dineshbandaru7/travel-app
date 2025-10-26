import { useEffect, useRef, useState } from "react";
import "./App.css";
import CachedIcon from '@mui/icons-material/Cached';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';


// const initialItems = [
//   { id: 1, description: "Passports", quantity: 4, packed: false },
//   { id: 2, description: "Socks", quantity: 12, packed: true },
// ];

function safeParse(key, fallback) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (e) {
    console.warn(`Invalid JSON in localStorage for key "${key}". Resetting...`);
    localStorage.removeItem(key); // remove bad data
    return fallback;
  }
}



function App() {

  const inputRef = useRef(null);

  const [items, setItems] = useState(() => safeParse("items", []));

  function handleAddItems(item){
    setItems(items => [...items, item] );
  }
  
  function handleDelete(id){
    setItems(items => items.filter((item) => item.id !== id));
  }

  useEffect(() => {
    localStorage.setItem("items", JSON.stringify(items));
    
  }, [items]);

 
  const handleFocus = ()=> inputRef.current.focus();

  return (
    <div className="App">
      <Header />
      <Form inputRef={inputRef} handleAddItems={handleAddItems} handleFocus={handleFocus} setItems={setItems} />
      <List  items={items} handleDelete={handleDelete} />
      <Stats  items={items} />
    </div>
  );
}
function Header() {
  return (
    <div className="header">
      <h1>Travel List</h1>
    </div>
  );
}

function Form({handleAddItems,inputRef,handleFocus,setItems}) {
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);
  


  function handleSubmit(e) {
    e.preventDefault();
    
    if (!description) return;

    const newItem = {description, quantity, packed: false, id: Date.now()}

    handleAddItems(newItem)
    console.log(newItem)
    setDescription("");
    setQuantity(1);

  }

  function handleReset(){
    setItems([])
  }

  return (
    <div className="form" ><form className="inputForm" onSubmit={handleSubmit} >
      <h3>Items need to be packed</h3>
      <select value={quantity} onChange={(e)=> setQuantity(Number(e.target.value))}>
        <option value={1}>1</option>
        <option value={2}>2</option>
        <option value={3}>3</option>
        <option value={4}>4</option>
        <option value={5}>5</option>
      </select>
      <input
        ref={inputRef}
        type="text"
        placeholder="add.."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        autoFocus
      ></input>
      <button  onClick={handleFocus}  type="submit" >Add Task</button>
      <button className="reset" onClick={handleReset} ><CachedIcon/></button>
    </form></div>
    
  );
}

function List({items,handleDelete}) {
  return (
    <div className="taskList">
      {items.map((item) => (
        <Item item={item} handleDelete={handleDelete} key={item.id} />
      ))}
    </div>
  );
}

function Item({item,handleDelete}) {
  return (
    <div className="item">
      <span className="quantity" >{item.quantity} </span>
      <span style={item.packed ? { textDecoration: "line-through" } : {}}>
        {item.description}{" "}
      </span>
      <button onClick={()=> handleDelete(item.id)} ><RemoveCircleOutlineIcon/></button>
    </div>
  );
}

function Stats({items}) {
  return (
    <footer>
      <h2>You have <span className="num" >{items.length}</span> items to pack</h2>
      
    </footer>
  );
}

export default App;

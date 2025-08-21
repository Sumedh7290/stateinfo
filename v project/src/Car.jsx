import { useState } from 'react'
function Car() {
    const [name1, setName1] = useState("TOYOTA");
    const [speed1, setSpeed1] = useState("100km/h");
    const [color1, setColor1] = useState("red");
    const changeNameFunc = () => {
        setName1("XUV500");
    }

    const changeSpeedFunc = () => {
        setSpeed1("199km/h");
    }
    const changeColorFunc = () => {
        setColor1("green");
    }
  return (
    <div>
        <h1>Name is {name1}</h1>
        <h1>speed is {speed1}</h1>  
        <h1>color is {color1}</h1>
        <button style={{marginRight: "10px"}} onClick={changeNameFunc}>changeName</button>
        <button style={{marginRight: "10px"}} onClick={changeSpeedFunc}>changeSpeed</button>
        <button style={{marginRight: "10px"}} onClick={changeColorFunc}>changeColor</button>
        <button>changeSpeed</button>
        <button>changeColor</button>
        </div>
  )
}

export default Car;
import React, {useState} from "react"


function ColorPicker(){

    const[color, setColor] = useState("#e7ece0");


    function handleColorChange(e){
        setColor(e.target.value)
    }


    return(
        <div className="color-picker-container">
            <h1>Color Picker</h1>
            <div className="color-display" style={{backgroundColor: color}}>
                <p>selected Color: {color}</p>
            </div>
            <label>Select a Color:</label>
            <input type="color" value={color} onChange={handleColorChange}/>

        </div>   
    )
}

export default ColorPicker
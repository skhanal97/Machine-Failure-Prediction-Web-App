import React, {useState} from 'react';
import './InputForm.css';

const InputForm = () =>{
    const [airTemp, setAirTemp]= useState("");
    const [processTemp, setProcessTemp]= useState("");
    const [rotSpeed, setRotSpeed]= useState("");
    const [torque, setTorque]= useState("");
    const [toolWear, setToolWear]= useState("");
    const [productType, setProductType]= useState("");
    const [textData, setTextData]= useState("");
    const [colorInfo, setColorInfo]= useState("black"); 
    const [isLoading, setIsLoading]= useState(false);

    return(
      <div>
        <h2 class="form-title">Machine Failure Prediction</h2>
        <p class="form-description">
            Enter the operating parameters below to predict whether the machine will fail during operation.
        </p>
        <form className='form-container' onSubmit={async (event) => {
            event.preventDefault(); 
            setIsLoading(true);
            const params= {airTemp, processTemp, rotSpeed, torque, toolWear, productType};
            const response= await fetch('/input_params', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(params)
            });
            if (response.ok){
                console.log('response successful!');
                setTextData("");
               
            }
            fetch('/results')
                .then(response => response.json())
                .then(data => {
                    setIsLoading(false);
                    setTextData(data[0]);
                    setColorInfo(data[1]); 
                    }
                );
        }}>
            <div className="form-field">
                <label htmlFor="AirTemperature">Air Temperature:</label><br/>
                <input 
                    type="text" 
                    id="AirTemperature" 
                    name="AirTemperature"
                    required
                    onChange= {e => setAirTemp(e.target.value)}
                />
                <br/>
                <label htmlFor="ProcessTemperature">Process Temperature:</label><br/>
                <input 
                    type="text" 
                    id="ProcessTemperature" 
                    name="ProcessTemperature"
                    required
                    onChange= {e => setProcessTemp(e.target.value)}
                />
                <br/>
                <label htmlFor="RotationalSpeed">Rotational Speed (rpm):</label><br/>
                <input 
                    type="text" 
                    id="RotationalSpeed" 
                    name="RotationalSpeed"
                    required
                    onChange= {e => setRotSpeed(e.target.value)}
                />
                <br/>
                <label htmlFor="Torque">Torque (Nm):</label><br/>
                <input 
                    type="text" 
                    id="Torque" 
                    name="Torque"
                    required
                    onChange= {e => setTorque(e.target.value)}
                />
                <br/>
                <label htmlFor="ToolWear">Tool Wear (min):</label><br/>
                <input 
                    type="text" 
                    id="ToolWear" 
                    name="ToolWear"
                    required
                    onChange= {e => setToolWear(e.target.value)}
                />
                <br/>
                <label htmlFor="ProductType">Product Type:</label><br/>
                <select 
                    type="text" 
                    id="ProductType" 
                    name="ProductType"
                    required
                    onChange= {e => setProductType(e.target.value)}
                >
                    <option value=""></option>
                    <option value="H">H</option>
                    <option value="L">L</option>
                    <option value="M">M</option>
                </select>
                <br/>
                <input 
                    className="submit-btn"
                    type="submit" 
                    value="Submit" 
                />
                <br/>
                <div className= "result-title">FAILURE RESULT:</div><br/>
                <div className= "result-area" style= {{color: colorInfo}}>
                    {isLoading 
                        ? <img src= "./loading_spinner.gif" style={{width:"50px", height:"50px", verticalAlign: 'middle', paddingLeft: "40px"}}/>
                        : <div>
                            {textData}
                          </div>
                    }
                </div>
                <br/>
            </div>
            
        </form>
      </div>
    );
}

export default InputForm;

















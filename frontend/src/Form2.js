import React, {useState} from 'react';
import './InputForm.css';

const Form2 = ({submitForm, textData, updateAirTemp, updateProcessTemp, updateRotSpeed, updateTorque, updateToolWear, updateProductType}) =>{
    
    
    

    return(
      <div>
        <h2 class="form-title">Machine Failure Prediction</h2>
        <p class="form-description">
            Enter the operating parameters below to predict whether the machine will fail during operation.
        </p>
        <form className='form-container' onSubmit= {submitForm}>
            <div className="form-field">
                <label htmlFor="AirTemperature">Air Temperature:</label><br/>
                <input 
                    type="text" 
                    id="AirTemperature" 
                    name="AirTemperature"
                    onChange= {updateAirTemp}
                />
                <br/>
                <label htmlFor="ProcessTemperature">Process Temperature:</label><br/>
                <input 
                    type="text" 
                    id="ProcessTemperature" 
                    name="ProcessTemperature"
                    onChange= {updateProcessTemp}
                />
                <br/>
                <label htmlFor="RotationalSpeed">Rotational Speed (rpm):</label><br/>
                <input 
                    type="text" 
                    id="RotationalSpeed" 
                    name="RotationalSpeed"
                    onChange= {updateRotSpeed}
                />
                <br/>
                <label htmlFor="Torque">Torque (Nm):</label><br/>
                <input 
                    type="text" 
                    id="Torque" 
                    name="Torque"
                    onChange= {updateTorque}
                />
                <br/>
                <label htmlFor="ToolWear">Tool Wear (min):</label><br/>
                <input 
                    type="text" 
                    id="ToolWear" 
                    name="ToolWear"
                    onChange= {updateToolWear}
                />
                <br/>
                <label htmlFor="ProductType">Product Type:</label><br/>
                <select 
                    type="text" 
                    id="ProductType" 
                    name="ProductType"
                    onChange= {updateProductType}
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
                <label htmlFor="result">Failure Result: </label>
                <div className= "result-area">{textData}</div>
                <br/>
            </div>
            
        </form>
      </div>
    );
}

export default Form2;

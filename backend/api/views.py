from flask import Blueprint, jsonify, request, session 
from joblib import load
import numpy as np
import pandas as pd
import os

main= Blueprint('main', __name__)

@main.route('/input_params', methods= ['POST'])
def input_params():

    params= request.get_json()
    # Extracting and converting input values from JSON data (containing user input from the ML prediction form) into variables:
    air_temp= float(params['airTemp'])
    process_temp= float(params['processTemp'])
    rot_speed= float(params['rotSpeed'])
    torque= float(params['torque'])
    tool_wear= float(params['toolWear'])
    product_type= params['productType']

    # Converting the data into numpy arrays for easy conversion to pandas data frame later on
    # Note: we need to also convert product type (categorical feature) into numerical values
    # The .joblib ML model was trained with type "H" as 1,0,0 ; type "L" as 0,1,0 and type "M" as 0,0,1
    if product_type == 'H':
        input= np.array([[air_temp, process_temp, rot_speed, torque, tool_wear, 1, 0, 0]])

    if product_type == 'L':
        input= np.array([[air_temp, process_temp, rot_speed, torque, tool_wear, 0, 1, 0]])

    if product_type == 'M':
        input= np.array([[air_temp, process_temp, rot_speed, torque, tool_wear, 0, 0, 1]])

    # Converting the numpy array into pandas data frame, which is required by the .joblib model
    input= pd.DataFrame(input, columns= ['Air_temperature_K', 'Process_temperature_K', 'Rotational_speed_rpm', 'Torque_Nm', 'Tool_wear_in_minutes', 'Type_H', 'Type_L', 'Type_M'])

    current_dir = os.path.dirname(__file__)
    model_path = os.path.join(current_dir, 'final_model.joblib')
    model=load(model_path)
    prediction= model.predict(input) # Prediction using the .joblib model (which is in the backend folder of this project)
    probab = model.predict_proba(input) # Computing prediction probability
    failure_percent = (probab[0][1] * 100).item() # Computing failure percentage from the prediction probability
    failure_percent= str(round(failure_percent, 2))

    # Failure (1) and no failure (0) condition: 
    if prediction== np.array([0]):
        prediction_display= 'NO FAILURE ' + '(' + failure_percent + "% confidence)"
        prediction= [prediction_display, 'green']
        #print("prediction is: ", failure_percent)
    else:
        prediction_display= 'FAILURE ' + '(' + failure_percent + "% confidence)"
        prediction= [prediction_display, 'red']
        #print("prediction is: ", failure_percent) 
    session['prediction']= prediction # store the results as a session variable so that "/results" end point can access it where it will send the results to he REACT app (frontend)
    return 'Done', 201


@main.route('/results')
def results():

    prediction_val= session.get('prediction') #extract results stored as a session variable in "/input_params" endpoint
    #print(prediction_val)
    if session:
        session.pop('prediction') # empties the data in the session variable for future predictions to be stored
    return jsonify(prediction_val) # Returns prediction as a JSON response which is sent to the REACT app




    

 

































    function calculateBMI()
    {
      var height = document.getElementById("height").value;
      var weight = document.getElementById("weight").value;

      if (height === "" || weight === "") 
      {
        document.getElementById("result").innerText = "Please enter both.";
        return;
      }

      height = Number(height);
      weight = Number(weight);

      var bmi = weight / ((height / 100) * (height / 100));
      var result = "";

      if (bmi < 18.5) 
      {
        result = "Underweight";
      } 
      else if (bmi >= 18.5 && bmi <= 24.9) 
      {
        result = "Normal weight";
      } 
      else if (bmi >= 25 && bmi <= 29.9) 
      {
        result = "Overweight";
      } 
      else 
      {
        result = "Obese";
      }

      document.getElementById("result").innerText = "Your BMI is " + bmi.toFixed(1) + " [" + result + "]";
    }
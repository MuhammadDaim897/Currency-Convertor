

const from = document.getElementById("from");
  const to = document.getElementById("to");
  const result = document.getElementById("result");

  // Load currency list
  fetch(" https://api.exchangerate-api.com/v4/latest/USD")
  .then(res => res.json())
  .then(data => {
      const currencies = Object.keys(data.rates);

      currencies.forEach(cur => {
          let option1 = document.createElement("option");
          option1.value = cur;
          option1.textContent = cur;
          from.appendChild(option1);

          let option2 = document.createElement("option");
          option2.value = cur;
          option2.textContent = cur;
          to.appendChild(option2);
      });

      from.value = "USD";
      to.value = "PKR";
  });

  function convert(){
      let amount = document.getElementById("amount").value;

      if(amount === "" || amount <= 0){
          result.innerHTML = "Please enter a valid amount";
          return;
      }

      fetch("https://api.exchangerate-api.com/v4/latest/" + from.value)
      .then(res => res.json())
      .then(data => {
          const rate = data.rates[to.value];
          const converted = (amount * rate).toFixed(2);
          result.innerHTML = `${amount} ${from.value} = ${converted} ${to.value}`;
      });
  }
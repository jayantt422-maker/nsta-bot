const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Syus Auto App ON Hai! Mobile OFF bhi rahega to bhi chalega');
});

setInterval(() => {
  let h = new Date().getHours();
  console.log("Server ON hai, Time: " + h);
}, 60 * 60 * 1000);

app.listen(PORT, () => console.log("Server chal gaya"));

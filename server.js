//Import expressjs into our file
const express = require('express');
//Import the path variable from node
const path = require('path');
//Setup express inside a constant name app
const app = express();
//Save port address in a variable for an easy change later
const PORT = 3000;
//Tell express to use its static server method and set the path to /public
app.use(express.static(path.join(__dirname, 'public')));
//Start the express server on port 3000 and run a callback that logs out that it
app.listen(PORT, ()=> {
console.log(`Listening on port ${PORT}`);
})

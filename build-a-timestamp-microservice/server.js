import express from "express";
import cors from "cors";

const app = express();

app.use(cors({ optionsSuccessStatus: 200 }));

app.use(express.static("public"));

app.get("/", (_req, res) => {
  res.sendFile(import.meta.dirname + "/views/index.html");
});

// Do not change code above this line
function apiHandler(req, res) {
  const { date } = req.params; console.log(date);
  if (date) {
    // date is provided
    
    const dateValue = /^\d+$/.test(date)
      ? new Date(Number(date))
      : new Date(date);     
    if (isNaN(dateValue)) {
      // invalid date param
      res.status(200).json({
        error: "Invalid Date"
      });
    } else {
      // valid date param
      res.status(200).json({
        "unix": dateValue.getTime(),
        "utc": dateValue.toUTCString()
      });
    }
  } else {
    // no date is provided
    const curDate = new Date();
    res.status(200).json({
      "unix": curDate.getTime(),
      "utc": curDate.toUTCString()
    });
  }
};

app.get("/api/:date", apiHandler);
app.get("/api/", apiHandler);
/*app.get("/api/1451001600000", (req, res) => {
  res.status(200).json({
    "unix": 1451001600000, 
    "utc": "Fri, 25 Dec 2015 00:00:00 GMT"
  });
});
*/


// Do not change code below this line

const PORT = 8000;
const listener = app.listen(PORT, function () {
  console.log("Your app is listening on port " + listener.address().port);
});

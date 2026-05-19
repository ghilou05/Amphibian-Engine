//======setup======

//const https = require('https');
const express = require('express');
const app = express();
const cors = require('cors')
const port = 3000;

var mysql = require('mysql');

var con = mysql.createConnection({
    host: "localhost",
    user: "tuser2",
    password: "greatunihack",
    database: "tpets"
  });




var objQueue = [];

//======express======

const keys = ["Url","Title","Keywords","InternalLinks","ExternalLinks"];


function parseObjectFromPost(reqObj) {
    var getback = true;
    var outObj = {};
    keys.forEach(key => {
        if (reqObj.hasOwnProperty(key)) {
            outObj[key] = reqObj[key];
        } else {
            getback = false;
        }
    });
    //console.log(outObj);
    if (getback) {return outObj;} else {return -1}
}




app.use(express.json());
app.use(cors());
/*
app.use(function(req, res, next) {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    res.header('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,PATCH,OPTIONS');
    next();
  });
  */

app.post('/', function (req,res) {
    //console.log(req.body);
    
    var reqObj = req.body;

    var siteObj = parseObjectFromPost(reqObj);

    console.log(siteObj);
    if (siteObj == -1) {
        res.end("incompatible format");
    } else {
        objQueue.push(siteObj);
        res.end("done");
    }

    //res.end("test");
});


app.post('/search', function (req,res) {
    console.log(req.body);
    runQuery("SELECT * FROM sites WHERE Keywords LIKE '%" + req.body + "%';")
    .then(function (result) {
        res.send(result);
    })
});




app.listen(port, function () {
    console.log('listening on '+port);
  });


function runQuery(statement) {
    let p = new Promise(function (res, rej) {
        con.query(statement, function (err, result) {
          if (err) rej(err);
          else res(result);
        });
      });
      return p;
}



function updatedb() {
    //console.log(objQueue);
    var insertObj = objQueue.pop();
    if (insertObj != undefined) {
        runQuery("SELECT * FROM sites WHERE Url = '" + insertObj.Url + "';")
        .then(function(result) {
            var exists = false;
            console.log(result);
            if (result.length > 0) {
                exists = true;
            }

            var sql;
            if (exists) {
                sql = "UPDATE sites SET Title = '" + insertObj.Title.replace("'","") + "', Keywords = '" + insertObj.Keywords.toString().replace("'","") + "', InternalLinks = '" + insertObj.InternalLinks.toString().replace("'","") + "', ExternalLinks = '" + insertObj.ExternalLinks.toString().replace("'","") + "' WHERE Url = '" + insertObj.Url.replace("'","") + "';";
                console.log("updating");
            } else {
                sql = "INSERT INTO sites (Url, Title,Keywords,InternalLinks,ExternalLinks) VALUES ('" + insertObj.Url.replace("'","") + "','" + insertObj.Title.replace("'","") + "','" + insertObj.Keywords.toString().replace("'","") + "','" + insertObj.InternalLinks.toString().replace("'","") + "','" + insertObj.ExternalLinks.toString().replace("'","") + "');";
                console.log("inserting");
            }
            
            return runQuery(sql);
        })
        }



    setTimeout(updatedb,(1000 / (objQueue.length + 1)));
}



setTimeout(updatedb,1000);
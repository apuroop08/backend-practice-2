const  express = require("express");
const app = express();
const userModel = require('./models/usermodal');
const path = require('path');

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, 'public')));

app.get("/", function(req, res) {
    res.render("index");
});

app.get("/read", async (req, res) => {
    let users = await userModel.find();
    res.render("read", {users});
}); 

app.post('/create', async (req, res) => {
    let {username, email, image} = req.body;
    let user = await userModel.create({
        username,
        email,
        image
    });
    res.redirect("/read");
});

app.get("/delete/:id", async (req, res) => {
    let user = await userModel.findOneAndDelete({_id: req.params.id});
    res.redirect("/read");
}); 

app.get("/edit/:userid", async (req, res) => {
    let user = await userModel.findOne({_id: req.params.userid});
    res.render("edit", {user});
});

app.post("/update/:id", async (req, res) => {
    let {username, email, image} = req.body
    let user = await userModel.findOneAndUpdate({_id: req.params.id}, {username, email, image}, {new: true});
    res.redirect("/read");
});
// app.get('/create', async (req, res) => {
//     let user = await userModel.create({
//         name: "apuroop",
//         email: "apuroop@gmail.com",
//         username: "apuroop"
//     })
//     res.send(user);
// })

// app.get('/update', async (req, res) => {
//     let updateduser = await userModel.findAndUpdate({username: "apuroop"}, {name: "apuroop kumar"}, {new: true});

//     res.send(updateduser);
// });

// app.get('/read', async(req, res) => {
    // let user = await userModel.find();
    // res.send(user);
// });

// app.get('/delete', async(req, res) => {
//     let user = await userModel.findOneAndDelete({name: "apuroop"});
//     res.send(user);
// });

app.listen(3000);
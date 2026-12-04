const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static("frontend"));


var users=[
    {
        id: 1,
        name: "John Doe",
        gender: "Male",
        image: "john.png"
    },
    {
        id: 2,
        name: "Jane Doe",
        gender: "Female",
        image: "jane.png"
    }
];

let nextId = 3;

function findIndex(id){
        for (let i = 0; i < users.length; i++) {
            if (users[i].id === id) {
                return i;
            }
        }
        return -1;
}

app.get("/api/users/randomuser", function(req, res) {

    if (users.length === 0) {
        return res.status(404).json({
            message: "No users available"
        });
    }

    var randomIndex = Math.floor(Math.random() * users.length);

    var randomUser = users[randomIndex];

    return res.status(200).json({
        message: "Random user fetched successfully",
        user: randomUser
    });

});


app.get("/api/users",function(req,res){
    return res.status (200).json(users);
})

app.get("/api/users/:id",function(req,res){
    var index = findIndex(Number(req.params.id));
    if(index === -1){
        return res.status(404).json({
            "message":"User not found with id : "+req.params.id
        });
    }
    return res.status(200).json(users[index]);
})

app.post("/api/users", function(req, res) {

    const newUser = {
        id: nextId++,
        name: req.body.name,
        gender: req.body.gender,
        image: req.body.image
    };

    users.push(newUser);

    return res.status(201).json({
        message: "User created successfully",
        user: newUser
    });
});

app.patch("/api/users/:id",function(req,res){
    var index =findIndex(Nmuber(req.params.id));
    if(index===-1){
        return res.status(404).json({
             message: "User not found with id: " + req.params.id
        });
    }

    if (req.body.name !== undefined) {
        users[index].name = req.body.name;
    }
    if (req.body.gender !==undefined){
        users[index].gender=req.body.gender;
    }
    if (req.body.image!==undefined){
        users[index].image=req.body.image;
    }
     return res.status(200).json({
        message: "User updated successfully",
        user: users[index]
    });


});

app.delete("/api/users/:id",function(req,res){
    var index = findIndex(Number(req.params.id));
    if(index === -1){
        return res.status(404).json({
            "message":"User not found with id : "+req.params.id
        });
    }

    var deletedUser = users[index];

    users.splice(index, 1);

    return res.status(200).json({
        message: "User deleted successfully",
        user: deletedUser
    });

});


app.listen(port,function(){
    console.log("Server is running on: http://localhost:" + port);
})
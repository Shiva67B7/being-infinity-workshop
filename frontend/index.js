
var users = [
    {
        name: "John Doe",
        gender: "Male",
        image: "john.png"
    },
    {
        name: "Jane",
        gender: "Female",
        image: "jane.png"
    }
];

var curID = 0;

function toggleUser() {

    curID = (curID + 1) % users.length;

    var userImage = document.getElementById("userImage");
    var userName = document.getElementById("userName");
    var userGender = document.getElementById("userGender");

    userName.innerHTML = users[curID].name;
    userGender.innerHTML = users[curID].gender;
    userImage.src = users[curID].image;
}

function randomUser(){
    fetch("https://randomuser.me/api/")
    .then(function(res){
        return res.json();
    })

    .then(function(data){
        var userImage = document.getElementById("userImage");
        var userName = document.getElementById("userName");
        var userGender = document.getElementById("userGender");

        userImage.src = data.results[0].picture.large;
        userName.innerHTML = data.results[0].name.first + "" +data.results[0].name.last;
        userGender.innerHTML = data.results[0].gender;
    })
    .catch(function(err){
        console.log(err);
    })

}


function myrandomUser() {

    fetch("/api/users/randomuser")
        .then(function(res) {
            return res.json();
        })

        .then(function(data) {

            var userImage = document.getElementById("userImage");
            var userName = document.getElementById("userName");
            var userGender = document.getElementById("userGender");

            userImage.src = data.user.image;
            userName.innerHTML = data.user.name;
            userGender.innerHTML = data.user.gender;

        })

        .catch(function(err) {
            console.log(err);
        });

}

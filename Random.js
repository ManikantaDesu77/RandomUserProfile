  async function getRandomUser() {
    
            const response = await fetch("https://randomuser.me/api/");
            const data = await response.json();
            const user = data.results[0];

            document.getElementById("photo").src = user.picture.large;
            document.getElementById("name").innerText =
                user.name.first + " " + user.name.last;
            document.getElementById("gender").innerText =
                "Gender: " + user.gender;
            document.getElementById("email").innerText =
                "Email: " + user.email;
                document.getElementById("phone").innerText =
                "phone: " + user.phone;
            document.getElementById("location").innerText =
                "Location: " + user.location.city + ", " + user.location.country;
        } 
    
    getRandomUser();
// 10. Create an object representing a user. Write a function that **clones the object without using spread**, updates one property, and returns the new object.



const user = {
  name: "Satyam",
  age: 20,
  city: "Pune"
};

const originalBox = document.getElementById("originalUser");
const updatedBox = document.getElementById("updatedUser");
const btn = document.getElementById("cloneBtn");

originalBox.textContent = JSON.stringify(user, null, 2);

function cloneAndUpdate(originalUser, newCity) {
  const clonedUser = Object.assign({}, originalUser);
  clonedUser.city = newCity;
  return clonedUser;
}

btn.addEventListener("click", function () {
  const newCity = document.getElementById("cityInput").value;

  if(newCity === ""){
    alert("Please enter a city");
    return;
  }

  const updatedUser = cloneAndUpdate(user, newCity);

  updatedBox.textContent = JSON.stringify(updatedUser, null, 2);
});
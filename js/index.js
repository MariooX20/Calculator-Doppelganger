var hscreen = document.getElementById("screen");

console.log(hscreen);

function press(num) {
  if (num === "del") {
    hscreen.value = "";
  } else {
    hscreen.value += num;
  }
}

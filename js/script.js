let count = 0;
const countD = document.querySelector("#count");

document.querySelector("#plus").addEventListener("click", () => {
  count++;
  countD.innerText = count;
});
document.querySelector("#min").addEventListener("click", () => {

  count--
  countD.innerText = count;
  // if(count > -10){
  //   count--
  // countD.innerText = count;
  // }
  
});
document.querySelector("#reset").addEventListener("click", () => {
  count = 0;
  countD.innerText = count;
});

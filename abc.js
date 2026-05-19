function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
  document.getElementById(page).style.display = 'block';

  if (page === 'records') showRecords(); 
}


function saveRecord() {
  let name = document.getElementById('name').value;
  let model = document.getElementById('model').value;
  let milage = document.getElementById('milage').value;
  let price = document.getElementById('price').value;

  if (!name || !model || !milage || !price) {
    alert("Please fill all fields");
    return;
  }


  let records = JSON.parse(localStorage.getItem("records")) || [];
  records.push({ name, model, milage, price });


  localStorage.setItem("records", JSON.stringify(records));


  document.getElementById('name').value = '';
  document.getElementById('model').value = '';
  document.getElementById('milage').value = '';
  document.getElementById('price').value = '';

  alert("Record saved successfully!");
}

function showRecords() {
  let data = JSON.parse(localStorage.getItem("records")) || [];
  let recordList = document.getElementById("recordList");

  recordList.innerHTML = "";

  data.forEach((r, i) => {
    recordList.innerHTML += `
      <tr>
        <td>${r.name}</td>
        <td>${r.model}</td>
        <td>${r.milage}</td>
        <td>${r.price}</td>
      </tr>
    `;
  });
}
function removeRecord(index){
  let records=  JSON.parse(localStorage.getItem("records"))||[];
  records.splice(index,1);
  localStorage.setItem("records",JSON.stringify(records));
  showRecords();
}


showPage('home');
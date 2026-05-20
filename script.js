const name = document.getElementById("name");
const email = document.getElementById("email");
const phone = document.getElementById("number");
const button = document.getElementById("submit");

const apiUrl = "http://localhost:3000";

const sendData = async () => {
  try {
    const response = await fetch(`${apiUrl}/users`, {
      method: "POST",
      body: JSON.stringify({
        NAME: name.value,
        EMAIL: email.value,
        PHONE: phone.value,
      }),
      headers: {
        "content-type": "application/json",
      },
    });

    const data = await response.json();
    console.log(data);
    const container = document.querySelector(".cards_Container");
    container.innerHTML = "";
    fetch_data();
  } catch (error) {
    console.log(error);
  }
};

const validateData = (event) => {
  event.preventDefault();
  if (name.value != "" && email.value != "" && phone.value != "") {
    sendData();
    console.log("bb");
    name.value = "";
    email.value = "";
    phone.value = "";
  } else {
    alert("Please Enter Details First");
  }
};

button.addEventListener("click", validateData);

//Get data

const fetch_data = async () => {
  const response = await fetch(`${apiUrl}/users`);
  const data = await response.json();
  console.log(data);
  console.log(data.length);

  data.forEach((n, index) => {
    const container = document.querySelector(".cards_Container");
    container.insertAdjacentHTML(
      "beforeend",
      `
    <div class="card" id="user-card-${data[index].id}">
        <ul>
            <li>ID: ${data[index].id}</li>
            <li>Name: ${data[index].NAME}</li> 
            <li>Email: ${data[index].EMAIL}</li>
            <li>Phone: ${data[index].PHONE}</li>
        </ul>
        <div>
            <button class="remove-btn" onclick="del_data('${data[index].id}')">Delete</button>
            <button id="update-btn"  onclick="showForm('${data[index].id}' , '${data[index].NAME} ' ,'${data[index].EMAIL} ' , '${data[index].PHONE} ')">Update</button>
        </div>
    </div>
`,
    );
  });
};

fetch_data();

// delete data
const del_data = async (id) => {
  try {
    const response = await fetch(`${apiUrl}/users/${id}`, {
      method: "DELETE",
    });
    console.log(response);
    const data = await response.json();
    const container = document.querySelector(".cards_Container");
    container.innerHTML = "";
    fetch_data();
  } catch (error) {
    console.log(error);
  }
};

// form modal
let idd = "dfsf";

function showForm(id, name, email, phone) {
  const form = document.getElementById("form_modal");
  form.children[0].innerHTML = ` Update Data <br>
    ID : ${id}`;
  idd = id;
  name2.value = name;
  email2.value = email;
  number2.value = parseInt(phone);

  const cardss=document.querySelectorAll('.card');
  const card=[...cardss]
 

  if (form.style.visibility === "hidden" || form.style.visibility === "") {
    form.style.visibility = "visible";

// cards opacity change
    card.forEach((n,index) =>{
        card[index].style.opacity=0.3;
    });
     
  } else {
    form.style.visibility = "hidden";

    // cards opacity change
        card.forEach((n,index) =>{
        card[index].style.opacity=1;
    });
  }

  

}

// update data
const update_modal = document.getElementById("update_modal");

const update_data = async (id) => {
  console.log(idd, "hjh");
  console.log("my id " + id);

  const name2 = document.getElementById("name2");
  const email2 = document.getElementById("email2");
  const number2 = document.getElementById("number2");
  const update_modal = document.getElementById("update_modal");
  try {
    const response = await fetch(`${apiUrl}/users/${id}`, {
      method: "PATCH",
      body: JSON.stringify({
        NAME: name2.value,
        EMAIL: email2.value,
        PHONE: number2.value,
      }),
      headers: {
        "content-type": "application/json",
      },
    });
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
};

update_modal.addEventListener("click", async function () {
  if (name2.value === "" && email2.value === "" && number2.value === "") {
    console.log("complete all required fields");
  }
   else {
    const name2 = document.getElementById("name2");
    const email2 = document.getElementById("email2");
    const number2 = document.getElementById("number2");
    const update_modal = document.getElementById("update_modal");
    try {
      const response = await fetch(`${apiUrl}/users/${idd}`, {
        method: "PATCH",
        body: JSON.stringify({
          NAME: name2.value,
          EMAIL: email2.value,
          PHONE: number2.value,
        }),
        headers: {
          "content-type": "application/json",
        },
      });
      const data = await response.json();
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  }
});

const ab = localStorage.getItem("name")

console.log('Name: ', ab)
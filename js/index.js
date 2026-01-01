"use strict";
// ------------ Get Inputs ------------
let imgInput = document.getElementById("avatarInput");
let fullName = document.getElementById("fNameInput");
let phoneNum = document.getElementById("phoneInput");
let email = document.getElementById("emailInput");
let address = document.getElementById("AddressInput");
let group = document.getElementById("contactGroupInput");
let notes = document.getElementById("contactNotesInput");
let favCheck = document.getElementById("favCheck");
let emergCheck = document.getElementById("emCheck");
let searchInput = document.getElementById("searchInput");

// -------- validation array --------
let valid = [false, false, true];

// modal
let modale = document.getElementById("addContactModal");
const modal =
  bootstrap.Modal.getInstance(modale) || new bootstrap.Modal(modale);

// ---- update state ----
let updateState = false;
let updateIndex;

// -------- Get Buttons --------
let addBtn = document.getElementById("addContactBtn");
let cancelBtn = document.getElementById("cancelContact");

// ------------ Display Grid ------------
let grid = document.getElementById("contact-grid");
let favGrid = document.getElementById("fav-list-group");
let emergGrid = document.getElementById("em-list-group");

let currentId = 0;

// ------------ output counters ------------
let totalEle = document.getElementById("stateTotal");
let totalCounter = 0;
let totalFavEle = document.getElementById("stateFav");
let favCounter = 0;
let totalEmergEle = document.getElementById("stateEm");
let emergCounter = 0;

// ------------ Contacts List ------------
let contacts = [];
if (JSON.parse(localStorage.getItem("contactsList"))) {
  contacts = JSON.parse(localStorage.getItem("contactsList"));
  currentId = contacts.length ? contacts[contacts.length - 1].id + 1 : 0;
  console.log(contacts);
  displayContacts(contacts);
}
if (!contacts.length) {
  grid.innerHTML = `<div
                  class="no-contact w-100 d-flex align-items-center justify-content-center"
                >
                  <div class="inner">
                    <div
                      class="icon d-flex align-items-center justify-content-center mx-auto mb-4"
                    >
                      <i class="fa fa-address-book"></i>
                    </div>
                    <p class="m-0 fw-medium text-center">No contacts found</p>
                    <p class="mt-1 text-center">
                      Click "Add Contact" to get started
                    </p>
                  </div>
                </div>`;
}

// ------------ display outpot counters ------------
function updateCounters() {
  totalCounter = 0;
  favCounter = 0;
  emergCounter = 0;
  for (let i = 0; i < contacts.length; i++) {
    totalCounter++;
    if (contacts[i].favCheck) {
      favCounter++;
    }
    if (contacts[i].emergCheck) {
      emergCounter++;
    }
  }
  totalEle.innerText = totalCounter;
  totalFavEle.innerText = favCounter;
  totalEmergEle.innerText = emergCounter;
}

// ------------ display favourites and emergencies in grids ------------
displayFav();
displayEmerg();

function displayFav() {
  let box = ``;
  let found = false;
  for (let index = 0; index < contacts.length; index++) {
    if (contacts[index].favCheck) {
      found = true;
      box += `<div class="col-12 col-sm-6 col-xl-12 mb-2">
                  <li
                    class="list-group-item border-0 d-flex align-items-center justify-content-between gap-3"
                  >
                    <div
                      class="icon d-flex align-items-center justify-content-center text-white fw-semibold flex-shrink-0"
                    >
                      ${getLetters(contacts[index].fullName)}
                    </div>
                    <div class="flex-shrink-1 w-100">
                      <h4 class="m-0 text-truncate fw-medium">${
                        contacts[index].fullName
                      }</h4>
                      <p class="m-0 text-truncate">${
                        contacts[index].phoneNum
                      }</p>
                    </div>
                    <a
                      href="tel:+2${contacts[index].phoneNum}"
                      title="Call"
                      class="f-contact-phone flex-shrink-0 d-flex align-items-center justify-content-center"
                    >
                      <i class="fa fa-phone"></i>
                    </a>
                  </li>
                </div>`;
    }
  }
  if (!found) {
    favGrid.innerHTML = `<div
                  class="empty col-12 col-sm-6 col-xl-12 d-flex align-items-center justify-content-center"
                >
                  <p>No favorites yet</p>
                </div>`;
  } else {
    favGrid.innerHTML = box;
  }
}
function displayEmerg() {
  let box = ``;
  let found = false;
  for (let index = 0; index < contacts.length; index++) {
    if (contacts[index].emergCheck) {
      found = true;
      box += `<div class="col-12 col-sm-6 col-xl-12 mb-2">
                  <li
                    class="list-group-item border-0 d-flex align-items-center justify-content-between gap-3"
                  >
                    <div
                      class="icon d-flex align-items-center justify-content-center text-white fw-semibold flex-shrink-0"
                    >
                      ${getLetters(contacts[index].fullName)}
                    </div>
                    <div class="flex-shrink-1 w-100">
                      <h4 class="m-0 text-truncate fw-medium">${
                        contacts[index].fullName
                      }</h4>
                      <p class="m-0 text-truncate">${
                        contacts[index].phoneNum
                      }</p>
                    </div>
                    <a
                      href="tel:+2${contacts[index].phoneNum}"
                      title="Call"
                      class="f-contact-phone flex-shrink-0 d-flex align-items-center justify-content-center"
                    >
                      <i class="fa fa-phone"></i>
                    </a>
                  </li>
                </div>`;
    }
  }
  if (!found) {
    emergGrid.innerHTML = `<div
                  class="empty col-12 col-sm-6 col-xl-12 d-flex align-items-center justify-content-center"
                >
                  <p>No emergency contacts</p>
                </div>`;
  } else {
    emergGrid.innerHTML = box;
  }
}
function addContact() {
  if (validated() && noDuplicatePhone(phoneNum.value)) {
    let contact = {
      image: imgInput.files[0]?.name,
      fullName: fullName.value,
      phoneNum: phoneNum.value,
      email: email.value,
      address: address.value,
      group: group.value,
      notes: notes.value,
      favCheck: favCheck.checked,
      emergCheck: emergCheck.checked,
      id: currentId++,
    };
    if (!contact.image) {
      contact.iconColor = Math.ceil(Math.random() * 2);
    }
    contacts.push(contact);
    displayContacts(contacts);
    updateInputValues();
    updateStorage();
    console.log(contacts);
    for (let i = 0; i < 1; i++) {
      valid[i] = false;
    }
    valid[2] = true;
    Swal.fire({
      title: "Added!",
      text: "Contact has been added successfully!",
      icon: "success",
      timer: 1300,
      showConfirmButton: false,
    });
    modal.hide();
  } else {
    if (!fullName.value) {
      Swal.fire({
        title: "Missing Name",
        text: "Please enter a name for the contact!",
        icon: "error",
      });
    } else if (!valid[0] && fullName.value) {
      Swal.fire({
        title: "Invalid Name",
        text: "Name should contain only letters and spaces (2-50 characters)",
        icon: "error",
      });
    } else if (!phoneNum.value) {
      Swal.fire({
        title: "Missing Phone",
        text: "Please enter a phone number!",
        icon: "error",
      });
    } else if (!valid[1] && phoneNum.value) {
      Swal.fire({
        title: "Invalid Phone",
        text: "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)",
        icon: "error",
      });
    } else if (!valid[2]) {
      Swal.fire({
        title: "Invalid Email",
        text: "Please enter a valid email address",
        icon: "error",
      });
    }
  }
}

function displayContacts(contactsList) {
  let box = ``;
  if (contactsList.length) {
    for (let i = 0; i < contactsList.length; i++) {
      box += `<div class="col">
                <div class="inner">
                    <div class="card mb-3 bg-white d-flex flex-column">
                        <div class="card-body d-flex flex-column gap-2">
                            <div class="d-flex align-items-center gap-3">
                                <div class="position-relative flex-shrink-0">
                                    <div
                                        class="main-icon d-flex align-items-center justify-content-center text-white fw-semibold">
                                        ${
                                          contactsList[i].image != null
                                            ? `<img  class="main-icon object-fit-cover" src="images/${contactsList[i].image}" alt="">`
                                            : mainIcon(
                                                contactsList[i].fullName,
                                                i
                                              )
                                        }</div>
                                    <div
                                        id="img-em-icon${contactsList[i].id}"
                                        class="em-icon position-absolute rounded-circle d-flex align-items-center justify-content-center ${
                                          contactsList[i].emergCheck == false
                                            ? "d-none"
                                            : " "
                                        }">
                                        <i class="fa-solid fa-heart-pulse text-white"></i>
                                    </div>

                                    <div
                                        class="fav-icon position-absolute rounded-circle d-flex align-items-center justify-content-center ${
                                          contactsList[i].favCheck == false
                                            ? "d-none"
                                            : " "
                                        }" id="fav-badge${contactsList[i].id}">
                                        <i class="fa-solid fa-star text-white"></i>
                                    </div>
                                </div>
                                <div>
                                    <h3 class="fw-semibold text-gray-900 text-base text-truncate m-0">
                                        ${contactsList[i].fullName}</h3>
                                    <div class="contact-phone d-flex align-items-center gap-2 mt-1">
                                        <div
                                            class="icon bg-blue-100 d-flex align-items-center justify-content-center flex-shrink-0">
                                            <i class="fa fa-phone"></i>
                                        </div>
                                        <span class="text-truncate">${
                                          contactsList[i].phoneNum
                                        }</span>
                                    </div>
                                </div>
                            </div>
                            <div class="contact-email d-flex align-items-center gap-2 mt-1">
                                <div
                                    class="icon bg-blue-100 d-flex align-items-center justify-content-center flex-shrink-0">
                                    <i class="fa fa-envelope"></i>
                                </div>
                                <span class="text-truncate">${
                                  contactsList[i].email
                                }</span>
                            </div>
                            <div class="contact-address d-flex align-items-center gap-2 mt-1">
                                <div
                                    class="icon bg-blue-100 d-flex align-items-center justify-content-center flex-shrink-0">
                                    <i class="fa fa-location-dot"></i>
                                </div>
                                <span class="text-truncate">${
                                  contactsList[i].address
                                }</span>
                            </div>
                            <div class="d-flex flex-wrap gap-2 mt-2">
                                <span
                                    class="${
                                      contactsList[i].group == ""
                                        ? "d-none"
                                        : " "
                                    } card-badge ${
        contactsList[i].group
      }-badge d-inline-flex align-items-center fw-medium">${
        contactsList[i].group
      }</span>
                                <span
                                    id="em-badge${contactsList[i].id}"
                                    class="card-badge em-badge d-inline-flex align-items-center fw-medium ${
                                      contactsList[i].emergCheck == false
                                        ? "invisible"
                                        : "visible"
                                    }"><i
                                        class="fa-solid fa-heart-pulse me-1"></i>emergency</span>
                            </div>
                        </div>
                        <div class="card-footer d-flex align-items-center justify-content-between">
                            <div class="f-contact d-flex align-items-center gap-1">
                                <a href="tel:+2${
                                  contactsList[i].phone
                                }" title="Call"
                                    class="f-contact-phone d-flex align-items-center justify-content-center">
                                    <i class="fa fa-phone"></i>
                                </a>
                                <a href="mailto:${
                                  contactsList[i].email
                                }" title="Email"
                                    class="f-contact-email d-flex align-items-center justify-content-center">
                                    <i class="fa fa-envelope"></i>
                                </a>
                            </div>
                            <div class="f-control d-flex align-items-center gap-1">
                                <div
                                    id = "fav-icon-div${contactsList[i].id}"
                                    onclick="favTgl(${
                                      contactsList[i].id
                                    })" class=" ${
        contactsList[i].favCheck ? "f-control-fav-clk" : "f-control-fav"
      } d-flex align-items-center justify-content-center">
                                    <i id="fav-icon${
                                      contactsList[i].id
                                    }" class="fa${
        contactsList[i].favCheck ? "" : "-regular"
      } fa-star"></i>
                                </div>
                                <div
                                    id="em-icon-div${contactsList[i].id}"
                                    onclick="emTgl(${
                                      contactsList[i].id
                                    })" class="${
        contactsList[i].emergCheck ? "f-control-em-clk" : "f-control-em"
      } d-flex align-items-center justify-content-center">
                                    <i id="em-icon${
                                      contactsList[i].id
                                    }" class="fa${
        contactsList[i].emergCheck ? "" : "-regular"
      } fa-heart${contactsList[i].emergCheck ? "-pulse" : ""}"></i>
                                </div>
                                <div
                                    class="f-control-update d-flex align-items-center justify-content-center" data-bs-toggle="modal" data-bs-target="#addContactModal" onclick="getDataToUpdate(${
                                      contactsList[i].id
                                    })">
                                    
                                    <i class="fa fa-pen"></i>
                                </div>
                                <div
                                    class="f-control-del d-flex align-items-center justify-content-center" onclick="deleteContact(${
                                      contactsList[i].id
                                    })">
                                    <i class="fa fa-trash"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>`;
      grid.innerHTML = box;
    }
  } else {
    grid.innerHTML = "";
  }
  updateCounters();
  displayFav();
  displayEmerg();
}

function deleteContact(id) {
  let myContact;
  for (let i = 0; i < contacts.length; i++) {
    if (contacts[i].id === id) {
      myContact = contacts[i];
      break;
    }
  }
  Swal.fire({
    title: "Delete Contact?",
    text: `Are you sure you want to delete ${myContact.fullName} This action cannot be undone.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    for (let i = 0; i < contacts.length; i++) {
      if (contacts[i].id === id) {
        contacts.splice(i, 1);
        break;
      }
    }
    updateStorage();
    if (searchInput.value) {
      search(searchInput.value);
    } else {
      displayContacts(contacts);
    }

    console.log(contacts);
    updateCounters();
    if (!contacts.length) {
      grid.innerHTML = `<div
                  class="no-contact w-100 d-flex align-items-center justify-content-center"
                >
                  <div class="inner">
                    <div
                      class="icon d-flex align-items-center justify-content-center mx-auto mb-4"
                    >
                      <i class="fa fa-address-book"></i>
                    </div>
                    <p class="m-0 fw-medium text-center">No contacts found</p>
                    <p class="mt-1 text-center">
                      Click "Add Contact" to get started
                    </p>
                  </div>
                </div>`;
    }
    imgInput.value = null;
    Swal.fire({
      title: "Deleted!",
      text: "Contact has been deleted!",
      icon: "success",
      timer: 1300,
      showConfirmButton: false,
    });
  });
}

function updateInputValues(id) {
  let config;
  for (let i = 0; i < contacts.length; i++) {
    if (contacts[i].id === id) {
      config = contacts[i];
    }
  }
  if (!config) {
    valid[0] = false;
    valid[1] = false;
  }
  imgInput.value = config ? null : null;
  fullName.value = config ? config.fullName : null;
  fullName.classList.remove("not-valid");
  fullName.nextElementSibling.classList.add("d-none");
  phoneNum.value = config ? config.phoneNum : null;
  phoneNum.classList.remove("not-valid");
  phoneNum.nextElementSibling.classList.add("d-none");
  email.value = config ? config.email : null;
  email.classList.remove("not-valid");
  email.nextElementSibling.classList.add("d-none");
  address.value = config ? config.address : null;
  group.value = config ? config.group : "";
  notes.value = config ? config.notes : null;
  favCheck.checked = config ? config.favCheck : false;
  emergCheck.checked = config ? config.emergCheck : false;
  document.getElementById(
    "avatarPreview"
  ).innerHTML = `<i class="fa-solid fa-user"></i>`;
}

function getDataToUpdate(id) {
  for (let i = 0; i < valid.length; i++) {
    valid[i] = true;
  }
  for (let i = 0; i < contacts.length; i++) {
    if (contacts[i].id === id) {
      updateIndex = i;
    }
  }
  updateState = true;
  updateInputValues(id);
}

function updateContact(i) {
  if (validated() && noDuplicatePhone(phoneNum.value, i)) {
    console.log(i);
    contacts[i].image = imgInput.files[0]?.name;
    contacts[i].fullName = fullName.value;
    contacts[i].phoneNum = phoneNum.value;
    contacts[i].email = email.value;
    contacts[i].address = address.value;
    contacts[i].group = group.value;
    contacts[i].notes = notes.value;
    contacts[i].favCheck = favCheck.checked;
    contacts[i].emergCheck = emergCheck.checked;
    if (searchInput.value) {
      search(searchInput.value);
    }
    updateStorage();
    searchInput.value = null;
    displayContacts(contacts);
    updateState = false;
    updateInputValues();
  }
  updateCounters();
}

function updateStorage() {
  localStorage.setItem("contactsList", JSON.stringify(contacts));
}

function favTgl(id) {
  let index;
  for (let i = 0; i < contacts.length; i++) {
    if (contacts[i].id === id) {
      index = i;
    }
  }
  let contact = contacts[index];
  contact.favCheck = !contact.favCheck;
  let badge = document.getElementById("fav-badge" + id);
  badge.classList.toggle("d-none");
  console.log(index);
  let icon = document.getElementById("fav-icon" + id);
  let icondiv = document.getElementById("fav-icon-div" + id);
  if (contact.favCheck) {
    icon.classList.replace("fa-regular", "fa");
    icondiv.classList.replace("f-control-fav", "f-control-fav-clk");
    displayFav();
  } else {
    icon.classList.replace("fa", "fa-regular");
    icondiv.classList.replace("f-control-fav-clk", "f-control-fav");
    displayFav();
  }
  updateStorage();
  updateCounters();
}

function emTgl(id) {
  let index;
  for (let i = 0; i < contacts.length; i++) {
    if (contacts[i].id === id) {
      index = i;
    }
  }
  let contact = contacts[index];
  contact.emergCheck = !contact.emergCheck;
  let badge = document.getElementById("em-badge" + id);

  let icon = document.getElementById("em-icon" + id);
  let icondiv = document.getElementById("em-icon-div" + id);
  let imgIcon = document.getElementById("img-em-icon" + id);
  if (contact.emergCheck) {
    icon.classList.replace("fa-regular", "fa");
    icon.classList.replace("fa-heart", "fa-heart-pulse");
    icondiv.classList.replace("f-control-em", "f-control-em-clk");
    imgIcon.classList.toggle("d-none");
    badge.classList.replace("invisible", "visible");
    displayEmerg();
  } else {
    icon.classList.replace("fa", "fa-regular");
    icon.classList.replace("fa-heart-pulse", "fa-heart");
    icondiv.classList.replace("f-control-em-clk", "f-control-em");
    imgIcon.classList.toggle("d-none");
    badge.classList.replace("visible", "invisible");
    displayEmerg();
  }
  updateStorage();
  updateCounters();
}

function mainIcon(fName, index) {
  let letters = "";

  if (fName) {
    let words = fName.split(" ");
    letters += words[0].at(0).toUpperCase();
    if (words.length > 1) {
      letters += words[words.length - 1].at(0).toUpperCase();
    }
    console.log(letters);
  }

  return `
  <div class="${
    contacts[index].iconColor ? `main-icon-${contacts[index].iconColor}` : ""
  }">${letters}</div>
  `;
}

function avatarPreview() {
  let avatarImg = ``;
  if (imgInput.files[0]) {
    avatarImg += `<img src="./images/${imgInput.files[0].name}" class="w-100 rounded-5"/>
    `;
  }
  document.getElementById("avatarPreview").innerHTML = avatarImg;
}

function search(searchVal) {
  let found = [];
  console.log(searchVal);

  for (let index = 0; index < contacts.length; index++) {
    let contact = contacts[index];
    if (
      contact.fullName.toLowerCase().includes(searchVal.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchVal.toLowerCase()) ||
      contact.phoneNum.toLowerCase().includes(searchVal.toLowerCase())
    ) {
      found.push(contact);
    }
  }
  displayContacts(found);
}

function validateInput(ele) {
  let regex = {
    fNameInput: /^[a-zA-Z\s\u0621-\u064A]{2,50}$/m,
    phoneInput: /^(002)?01[0-25][0-9]{8}$/m,
    emailInput: /([^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+|^$)/m,
  };

  console.log(regex[ele.id].test(ele.value));
  if (regex[ele.id].test(ele.value)) {
    ele.classList.remove("not-valid");
    ele.nextElementSibling.classList.add("d-none");
    if (ele.id == "fNameInput") {
      valid[0] = true;
    } else if (ele.id == "phoneInput") {
      valid[1] = true;
    } else {
      valid[2] = true;
    }
  } else {
    ele.classList.add("not-valid");
    ele.nextElementSibling.classList.remove("d-none");
    if (ele.id == "fNameInput") {
      valid[0] = false;
    } else if (ele.id == "phoneInput") {
      valid[1] = false;
    } else {
      valid[2] = false;
    }
  }
  if (!ele.value) {
    ele.classList.remove("not-valid");
    ele.nextElementSibling.classList.add("d-none");
  }
  console.log(valid);
}

function validated() {
  for (let i = 0; i < valid.length; i++) {
    if (!valid[i]) {
      return false;
    }
  }
  return true;
}

function noDuplicatePhone(ph, index) {
  if (index === 0 || index) {
    for (let i = 0; i < contacts.length; i++) {
      if (ph == contacts[i].phoneNum && i != index) {
        Swal.fire({
          title: "Duplicate Phone Number",
          text: `A contact with this phone number already exists:${contacts[i].fullName}`,
          icon: "error",
        });
        return false;
      }
    }
    return true;
  } else {
    for (let i = 0; i < contacts.length; i++) {
      if (ph == contacts[i].phoneNum) {
        Swal.fire({
          title: "Duplicate Phone Number",
          text: `A contact with this phone number already exists:${contacts[i].fullName}`,
          icon: "error",
        });
        return false;
      }
    }
    return true;
  }
}

function getLetters(str) {
  let letters = "";

  if (str) {
    let words = str.split(" ");
    letters += words[0].at(0).toUpperCase();
    if (words.length > 1) {
      letters += words[words.length - 1].at(0).toUpperCase();
    }
  }
  return letters;
}

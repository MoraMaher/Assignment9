var contactfullNameinput = document.getElementById("fullName");
var contactphoneNumberinput = document.getElementById("phoneNumber");
var contactemailAddinput = document.getElementById("emailAdd");
var contactAddressinput = document.getElementById("Address");
var contactGroupinput = document.getElementById("Group");
var contactNoteinput = document.getElementById("Note");
var contactfavoriteCheckboxinput = document.getElementById("favoriteCheckbox");
var contactemergencyCheckboxinput = document.getElementById("emergencyCheckbox");
var openForm = document.getElementById("openForm");
var closeForm = document.querySelectorAll("#closeForm");
var overlay = document.querySelector(".overlay");
var saveContact = document.getElementById("saveContact");
var updateContact = document.getElementById("updateContact");
var currentindex = null;
var contactlist = []
var contactfavoritelist = []
var contactemergencylist = []
if (localStorage.getItem("contactlist")) {
    contactlist = JSON.parse(localStorage.getItem("contactlist"))
    displaycontactlist()
    getfavoritelist()
    getemergencylist()
    displayfavoritelist()
    displayemergencylist()

    checkitems()
}

openForm.onclick = function () {
    overlay.classList.remove("d-none");
    overlay.classList.add("d-block");
};
closeForm.forEach(function (button) {
    button.onclick = function () {
        overlay.classList.add("d-none");
    };
});


function clearForm() {
    contactfullNameinput.value = "";
    contactphoneNumberinput.value = "";
    contactemailAddinput.value = "";
    contactAddressinput.value = "";
    contactGroupinput.value = "";
    contactNoteinput.value = "";
    contactfavoriteCheckboxinput.checked = false;
    contactemergencyCheckboxinput.checked = false;
}
function checkitems() {
    if (contactlist.length == 0) {
        document.getElementById("contacts").innerHTML = `  <div class="m-auto d-flex align-items-center justify-content-center mt-5 " >
        <div  >
            <div class="  icon6 m-auto  d-flex justify-content-center rounded-4 bg-secondary-subtle align-items-center">
                <i class=" fs-1  fa fa-address-book"></i>
            </div>
            <div class="text-center mt-4">
                <p class="fs-2 text-secondary">No contacts found</p>
                <p class="fs-4 text-light-emphasis">Click "Add Contact" to get started</p>
            </div>
        </div>
    </div>`
    }
 if (contactfavoritelist.length == 0) {
        document.getElementById("favlist").innerHTML = ` <div class="  text-center">
                                        <p class="text-secondary p-3 fw-bold">No favorites yet</p>
                                    </div>`
    }

    if (contactemergencylist.length == 0) {
        document.getElementById("emarlist").innerHTML = `<div class=" text-center ">
                                        <p class="text-secondary p-3 fw-bold">No emergency contacts</p>
                                    </div>`
    }


}


function Addcontact() {
      if (!validateContact()) return;
    if (
        contactfullNameinput.value.trim() === "" ||
        contactphoneNumberinput.value.trim() === ""
    ) {
        Swal.fire({
            icon: "error",
            title: "Missing data",
            text: "Please enter name and phone number",
        });
        return; 
    }

    var Usercontact = {
        userfullName: contactfullNameinput.value,
        userphoneNumber: contactphoneNumberinput.value,
        useremailAdd: contactemailAddinput.value,
        userAddress: contactAddressinput.value,
        userGroup: contactGroupinput.value,
        userNote: contactNoteinput.value,
        userfavoriteCheckbox: contactfavoriteCheckboxinput.checked,
        useremergencyCheckbox: contactemergencyCheckboxinput.checked,
    };

    contactlist.push(Usercontact);
    localStorage.setItem("contactlist", JSON.stringify(contactlist));

    displaycontactlist();
    getfavoritelist();
    getemergencylist();
    displayfavoritelist();
    displayemergencylist();

    clearForm();
    overlay.classList.add("d-none");

    Swal.fire({
        icon: "success",
        title: "Added!",
        text: "Contact added successfully",
        timer: 1200,
        showConfirmButton: false
    });
}

function displaycontactlist() {
    var blackbox = ``
    for (var i = 0; i < contactlist.length; i++) {

        blackbox += `<div class="col-12 col-sm-6 p-2">
                            <div class="p-3 shadow rounded-4">
                                <div>
                                    <div class="d-flex gap-3 align-items-start">
                                           <i class="fa fa-user fs-2 text-white rounded-4 d-flex align-items-center justify-content-center user "></i>
                                        <div>
                                            <h3 class="fs-5">${contactlist[i].userfullName}</h3>
                                            <div class="d-flex align-items-center gap-2">
                                                <div class="bg-primary bg-opacity-10 py-1 px-2 fit-content rounded-3">
                                                    <i class="fa-solid fa-phone text-primary small"></i>
                                                </div>
                                                <span class="text-secondary fw-medium">${contactlist[i].userphoneNumber}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="pt-2 d-flex align-items-center gap-2">
                                        <div class="bg-main p-1  fit-content rounded-2">
                                            <i class="fa-solid fa-envelope text-purple small"></i>
                                        </div>
                                        <span class="text-secondary ">${contactlist[i].useremailAdd}</span>
                                    </div>
                                    <div class="pt-2 d-flex align-items-center gap-2">
                                        <div class="bg-success bg-opacity-10 p-1  fit-content rounded-2">
                                            <i class="fa-solid fa-location-dot text-success small"></i>
                                        </div>
                                        <span class="text-secondary ">${contactlist[i].userAddress}</span>
                                    </div>
                                    <div class="py-2 d-flex align-items-center gap-2">
                                        <div class="bg-main px-2 p-1  fit-content rounded-2">
                                            <span class="small text-purple ">${contactlist[i].userGroup}</span>
                                        </div>
                                        <div class="py-3">
                                            <div class="bg-danger bg-opacity-10 px-2 p-1 d-none fit-content rounded-2">
                                                <span class="small text-danger ">emargency</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="  pt-3">
                                        <div class="d-flex align-items-center justify-content-between">
                                            <div class="d-flex gap-3">
                                                <div class="bg-success bg-opacity-10 py-1 px-2 rounded-2 fit-content">
                                                 <a href="tel: ${contactlist[i].userphoneNumber}">   <i class="fa-solid fa-phone text-success small"></i></a>
                                                </div>
                                                <div class="bg-main bg-opacity-10 py-1 px-2 fit-content rounded-2">
                                              <a href="mailto :${contactlist[i].useremailAdd}">  <i class="fa-solid fa-envelope text-purple small"></i></a>
                                                </div>
                                            </div>
                                            <div class="d-flex gap-3 align-items-center">
                  ${contactlist[i].userfavoriteCheckbox ? `<button  onclick="toggleFavorite(${i})" class="trans fav-btn">
                <i style="color: #FFC107;" class="fa-solid fa-star"></i>
             </button>` : `<button onclick="toggleFavorite(${i})" class="trans fav-btn">
                <i class="fa-regular fa-star"></i>
             </button>`}
                                       
                ${contactlist[i].useremergencyCheckbox ? ` <button onclick="toggleEmergency(${i})" class="trans emerg-btn">
                <i style="color: #DC3545;" class="fa-solid fa-heart-pulse"></i>
            </button>` : ` <button onclick="toggleEmergency(${i})" class="trans emp-btn">
                <i class="fa-regular fa-heart"></i>
            </button>`}
                                        
  
                                                
                                                 <button   onclick="editcont(${i})"class="bg-transparent border-0 pp">
                                                    <i class="fa-solid fa-pen "></i>
                                                </button>
                                                 <button onclick="deleteContact(${i})" class="bg-transparent border-0 tt">
                                                    <i class="fa-solid fa-trash  "></i>
                                                </button>

                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>`

    }
    document.getElementById("contacts").innerHTML = blackbox
    document.getElementById("total-count").innerHTML = contactlist.length
}
function getfavoritelist() {
    contactfavoritelist = []
    for (var i = 0; i < contactlist.length; i++) {
        if (contactlist[i].userfavoriteCheckbox) {
            contactfavoritelist.push(contactlist[i])
        }
    }

}
function displayfavoritelist() {
    var favbox = ``
    for (var i = 0; i < contactfavoritelist.length; i++) {
        favbox += `<div class="pointer d-flex  gap-3 align-items-center bg-gray p-2 rounded-3">
                                        <div class="icon3  text-white rounded-4 d-flex justify-content-center align-items-center"><i class="fa-solid fa-star"></i>
                                        </div>
                                        <div class="d-flex gap7  ">
                                            <div>
                                                <h4 class="h6 m-0 ">${contactfavoritelist[i].userfullName}</h4>
                                                <p class="h6 m-0 text-secondary">   ${contactfavoritelist[i].userphoneNumber}   </p>
                                            </div>
                                            <a class="bg-success-subtle rounded-3  p-2 h6 text-success "
                                                href="tel:0555555"><i class="fa-solid fa-phone"></i></a>
                                        </div>
                                    </div> `
    }
    document.getElementById("favlist").innerHTML = favbox
    document.getElementById("favorite-count").innerHTML = contactfavoritelist.length
}
function getemergencylist() {
    contactemergencylist = []
    for (var i = 0; i < contactlist.length; i++) {
        if (contactlist[i].useremergencyCheckbox) {
            contactemergencylist.push(contactlist[i])
        }
    }

}
function displayemergencylist() {
    var emabox = ``
    for (var i = 0; i < contactemergencylist.length; i++) {
        emabox += `<div class="pointer d-flex  gap-3 align-items-center bg-gray2 p-2 rounded-3 ">
                                        <div class="icon4  text-white rounded-4 d-flex justify-content-center align-items-center"><i class="fa-solid fa-star"></i>
                                        </div>
                                        <div class="d-flex gap7 ">
                                            <div>
                                                <h4 class="h6 m-0 ">${contactemergencylist[i].userfullName}</h4>
                                                <p class="h6 m-0 text-secondary"> ${contactemergencylist[i].userphoneNumber}</p>
                                            </div>
                                            <a class="bg-danger-subtle rounded-3  p-2 h6 text-danger"
                                                href="tel:0555555"><i class="fa-solid fa-phone"></i></a>
                                        </div>
                                    </div>`
    }
    document.getElementById("emarlist").innerHTML = emabox
    document.getElementById("emar-count").innerHTML = contactemergencylist.length
}
function toggleFavorite(index) {
    contactlist[index].userfavoriteCheckbox = !contactlist[index].userfavoriteCheckbox;
    localStorage.setItem("contactlist", JSON.stringify(contactlist));

    getfavoritelist();
    displaycontactlist();
    displayfavoritelist();
checkitems()
}
function toggleEmergency(index) {
    contactlist[index].useremergencyCheckbox = !contactlist[index].useremergencyCheckbox;
    localStorage.setItem("contactlist", JSON.stringify(contactlist));
    getemergencylist();
    displaycontactlist();
    displayemergencylist();
checkitems()
}
function deleteContact(index) {
    Swal.fire({
        title: "Delete Contact?",
        text: "Are you sure you want to delete this contact? This action cannot be undone.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "rgba(111, 106, 106, 1)",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "Cancel"
    }).then((result) => {

        if (result.isConfirmed) {

            contactlist.splice(index, 1);
            localStorage.setItem("contactlist", JSON.stringify(contactlist));

            displaycontactlist();
            getfavoritelist();
            getemergencylist();
            displayfavoritelist();
            displayemergencylist();
            checkitems();

            Swal.fire({
                title: "Deleted!",
                text: "Contact has been deleted.",
                icon: "success",
                timer: 1500,
                showConfirmButton: false
            });
        }

    });
}

var searchinput = document.getElementById("searchinput");
function searchitem() {
    var blackbox = ``
    for (let i = 0; i < contactlist.length; i++) {
        if (contactlist[i].userfullName.toLowerCase().includes(searchinput.value.toLowerCase())||contactlist[i].userphoneNumber.toLowerCase().includes(searchinput.value.toLowerCase())) {
            blackbox += `<div class="col-12 col-sm-6 p-2">
                            <div class="p-3 shadow rounded-4">
                                <div>
                                    <div class="d-flex gap-3 align-items-start">
                                           <i class="fa fa-user fs-2 text-white rounded-4 d-flex align-items-center justify-content-center user "></i>
                                        <div>
                                            <h3 class="fs-5">${contactlist[i].userfullName}</h3>
                                            <div class="d-flex align-items-center gap-2">
                                                <div class="bg-primary bg-opacity-10 py-1 px-2 fit-content rounded-3">
                                                    <i class="fa-solid fa-phone text-primary small"></i>
                                                </div>
                                                <span class="text-secondary fw-medium">${contactlist[i].userphoneNumber}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="pt-2 d-flex align-items-center gap-2">
                                        <div class="bg-main p-1  fit-content rounded-2">
                                            <i class="fa-solid fa-envelope text-purple small"></i>
                                        </div>
                                        <span class="text-secondary ">${contactlist[i].useremailAdd}</span>
                                    </div>
                                    <div class="pt-2 d-flex align-items-center gap-2">
                                        <div class="bg-success bg-opacity-10 p-1  fit-content rounded-2">
                                            <i class="fa-solid fa-location-dot text-success small"></i>
                                        </div>
                                        <span class="text-secondary ">${contactlist[i].userAddress}</span>
                                    </div>
                                    <div class="py-2 d-flex align-items-center gap-2">
                                        <div class="bg-main px-2 p-1  fit-content rounded-2">
                                            <span class="small text-purple ">${contactlist[i].userGroup}</span>
                                        </div>
                                        <div class="py-3">
                                            <div class="bg-danger bg-opacity-10 px-2 p-1 d-none fit-content rounded-2">
                                                <span class="small text-danger ">emargency</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="  pt-3">
                                        <div class="d-flex align-items-center justify-content-between">
                                            <div class="d-flex gap-3">
                                                <div class="bg-success bg-opacity-10 py-1 px-2 rounded-2 fit-content">
                                                 <a href="tel: ${contactlist[i].userphoneNumber}">   <i class="fa-solid fa-phone text-success small"></i></a>
                                                </div>
                                                <div class="bg-main bg-opacity-10 py-1 px-2 fit-content rounded-2">
                                              <a href="mailto :${contactlist[i].useremailAdd}">  <i class="fa-solid fa-envelope text-purple small"></i></a>
                                                </div>
                                            </div>
                                            <div class="d-flex gap-3 align-items-center">
                  ${contactlist[i].userfavoriteCheckbox ? `<button  onclick="toggleFavorite(${i})" class="trans fav-btn">
                <i style="color: #FFC107;" class="fa-solid fa-star"></i>
             </button>` : `<button onclick="toggleFavorite(${i})" class="trans fav-btn">
                <i class="fa-regular fa-star"></i>
             </button>`}
                                       
                ${contactlist[i].useremergencyCheckbox ? ` <button onclick="toggleEmergency(${i})" class="trans emerg-btn">
                <i style="color: #DC3545;" class="fa-solid fa-heart-pulse"></i>
            </button>` : ` <button onclick="toggleEmergency(${i})" class="trans emp-btn">
                <i class="fa-regular fa-heart"></i>
            </button>`}
                                        
  
                                                
                                                 <button   onclick="editcont(${i})"class="bg-transparent border-0 pp">
                                                    <i class="fa-solid fa-pen "></i>
                                                </button>
                                                 <button onclick="deleteContact(${i})" class="bg-transparent border-0 tt">
                                                    <i class="fa-solid fa-trash  "></i>
                                                </button>

                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>`
        }



    }
    document.getElementById("contacts").innerHTML = blackbox
}
function editcont(index) {

    currentindex = index;
     saveContact.classList.add("d-none");
    updateContact.classList.remove("d-none");
    overlay.classList.remove("d-none");
    overlay.classList.add("d-block");
    contactfullNameinput.value = contactlist[index].userfullName;
    contactphoneNumberinput.value = contactlist[index].userphoneNumber;
    contactemailAddinput.value = contactlist[index].useremailAdd;
    contactAddressinput.value = contactlist[index].userAddress;
    contactGroupinput.value = contactlist[index].userGroup;
    contactNoteinput.value = contactlist[index].userNote;
    contactfavoriteCheckboxinput.checked = contactlist[index].userfavoriteCheckbox;
    contactemergencyCheckboxinput.checked = contactlist[index].useremergencyCheckbox;
}
function updatecontactbtn() {

    if (currentindex === null) return;
    if (!validateContact()) return;

    contactlist[currentindex] = {
           userfullName: contactfullNameinput.value,
        userphoneNumber: contactphoneNumberinput.value,
        useremailAdd: contactemailAddinput.value,
        userAddress: contactAddressinput.value,
        userGroup: contactGroupinput.value,
        userNote: contactNoteinput.value,
        userfavoriteCheckbox: contactfavoriteCheckboxinput.checked,
        useremergencyCheckbox: contactemergencyCheckboxinput.checked
      
    };

    localStorage.setItem("contactlist", JSON.stringify(contactlist));
displaycontactlist();
getfavoritelist();
getemergencylist();
displayfavoritelist();
displayemergencylist();
clearForm();

    updateContact.classList.add("d-none");
    saveContact.classList.remove("d-none");

    overlay.classList.add("d-none");
    currentindex = null;
    overlay.classList.add("d-none");
    Swal.fire({
        title: "updated!",
        text: "Contact has been updated successfully.",
        icon: "success",
    });
};
function validateContact() {
    var name = contactfullNameinput.value.trim();
    var phone = contactphoneNumberinput.value.trim();
    var email = contactemailAddinput.value.trim();

    var nameErrorEl = document.getElementById("nameError");
    var phoneErrorEl = document.getElementById("phoneError");
    var emailErrorEl = document.getElementById("emailError");

    nameErrorEl.classList.add("d-none");
    phoneErrorEl.classList.add("d-none");
    emailErrorEl.classList.add("d-none");

    var nameRegex = /^[\p{L}\s]{3,50}$/u;
    if (!nameRegex.test(name)) {
        nameErrorEl.classList.remove("d-none");
        Swal.fire({
            title: "Invalid name",
            text: "Name should contain only letters and spaces (3-50 characters).",
            icon: "error",
        });
        return false;
    }

    var phoneRegex = /^(01[0125])[0-9]{8}$/; 
    if (!phoneRegex.test(phone)) {
        phoneErrorEl.classList.remove("d-none");
        Swal.fire({
            title: "Invalid phone",
            text: "Please enter a valid Egyptian phone number (e.g., 01012345678).",
            icon: "error",
        });
        return false;
    }

    if (email.length > 0) {
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            emailErrorEl.classList.remove("d-none");
            Swal.fire({
                title: "Invalid email",
                text: "Please enter a valid email address.",
                icon: "error",
            });
            return false;
        }
    }

    return true;
}
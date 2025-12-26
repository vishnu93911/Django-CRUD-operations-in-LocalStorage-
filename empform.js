

let empForm = document.getElementById("empForm")

let addEmpBtn = document.getElementById("addEmpBtn")

let tbody = document.getElementById("tBody")

function loadEmps() {
    tbody.innerHTML = ""
    let allData = JSON.parse(localStorage.getItem("emps")) || []
     
    
    console.log(allData, "all data")
    allData.forEach((x) => {
        console.log(x)
        let Trow = document.createElement("tr")
        Trow.innerHTML = `
        <td>${x.id}</td>
        <td>${x.name}</td>
        <td>${x.email}</td>
        <td>${x.salary}</td>
        <td>
        <button onclick="editEmp(${x.id})">edit</button>
        <button onclick="deleteEmp(${x.id})">delete</button>
        </td>`
        tbody.append(Trow)
    })
}

function editEmp(id) {
    addEmpBtn.style.display = "none"
    document.getElementById("editEmpBtn").style.display = "block";

    // alert(id,"edit btn clicked")
    let a = JSON.parse(localStorage.getItem("emps"))
    let editableEmp = a.find((x) => x.id == id)
    console.log(editableEmp)

    document.getElementById("empName").value = editableEmp.name
    document.getElementById("empEmail").value = editableEmp.email
    document.getElementById("empSal").value = editableEmp.salary

    document.getElementById("editEmpBtn").addEventListener("click", (e) => {
        e.preventDefault()
        let updatedEmp = {
            id: id,
            name: document.getElementById("empName").value,
            email: document.getElementById("empEmail").value,
            salary: document.getElementById("empSal").value
        }
        let options = {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedEmp)

        }
        fetch(`/api/edit_emp/${id}/`, options).then(res => res.json()).then(res => {
            let allD = JSON.parse(localStorage.getItem("emps"))
            let i = allD.findIndex(x => x.id == id)
            // localStorage.setItem("emps", JSON.stringify(updatedEmp))
            console.log(i)
            allD[i] = updatedEmp
            localStorage.setItem("emps", JSON.stringify(allD))
            loadEmps()
            empForm.reset()
            addEmpBtn.style.display = "block"
            document.getElementById("editEmpBtn").style.display = "none";

        })
    })

}

function deleteEmp(id) {

    alert(id)
    fetch(`/api/delete_emp/${id}/`, {
        method: "DELETE"
    }).then(res => res.json())
        .then(res => {
            console.log(res);
            let allData = JSON.parse(localStorage.getItem("emps"))
            let updatedFilteredData = allData.filter((x) => x.id != id)
            localStorage.setItem("emps", JSON.stringify(updatedFilteredData));
            loadEmps();
        })
    console.log("123456")

}

// getEmpBtn.addEventListener("click", (e) => {
//     e.preventDefault()
//     // alert("get emp btn clciked")
//     loadEmps()

// })

addEmpBtn.addEventListener("click", (e) => {
    let allemps = JSON.parse(localStorage.getItem("emps")) || []
    e.preventDefault()
    let newEmp = {
        id: allemps.length + 1,
        name: document.getElementById("empName").value,
        email: document.getElementById("empEmail").value,
        salary: document.getElementById("empSal").value
    }
    let options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newEmp)

    }
    fetch("/api/create_emp/", options).then(res => res.json()).then(res => {
        console.log(res)
        allemps.push(res.data)
        localStorage.setItem("emps", JSON.stringify(allemps))
        empForm.reset()
        loadEmps()
    })
})


document.addEventListener("DOMContentLoaded", loadEmps)  


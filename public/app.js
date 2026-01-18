let dataArry = JSON.parse(localStorage.getItem('dataArry')) || [];


let result = document.getElementById('result');
let nameInput = document.getElementById('name');
let fullNameInput = document.getElementById('fullName');
let classInput = document.getElementById('class'); 
let ageInput = document.getElementById('age');
let emailInput = document.getElementById('email');
let male = document.getElementById('male');
let female = document.getElementById('female');
let error = document.getElementById('error');
let closeBtn = document.getElementById('close');
let container = document.getElementById('container');
let editIndex = null;
let studShowdeail = ''
let StudentFilter = '';
let boolean = false
let Iindex = ''
closeBtn.addEventListener('click', () => {
    error.style.opacity = '0';
    container.style.opacity = '1';
    error.style.display = 'none';
            document.body.style.overflow = 'auto'

});

console.log(dataArry);

const add = () => {
    let gender = male.checked ? 'Male' : female.checked ? 'Female' : '';

    if (!nameInput.value || !fullNameInput.value || !classInput.value || !ageInput.value || !emailInput.value || !gender) {
        container.style.opacity = '0.5';
        error.style.display = 'block';
        error.style.opacity = '1'
        window.scrollTo(0,0)
        document.body.style.overflow = 'hidden'
        return;
    }

    let student = {
        Name: nameInput.value,
        FullName: fullNameInput.value,
        Class: classInput.value,
        Age: ageInput.value,
        Email: emailInput.value,
        Gender: gender
    };

    if (editIndex === null) {
        dataArry.push(student);
        window.scrollTo(result.offsetHeight , result.offsetHeight)
    } else {
        dataArry[editIndex] = student;
            editIndex = null;
    }

    localStorage.setItem('dataArry', JSON.stringify(dataArry));
    renderData();
    clearInput();
}


const renderData = () => {
    result.innerHTML = '';
    dataArry.forEach((student, index) => {
        let div = document.createElement('div');
        div.className = "box";
        div.innerHTML = ` <div class='images'>
        <img src="./public/images/emtyp.webp" >

         <div class='content'>
       
        <h4>Name: ${student.Name}</h4>
        <p>Full Name: ${student.FullName}</p>
            <p>Class: ${student.Class}</p>
            <p>Age: ${student.Age}</p>
            <p>Email: ${student.Email}</p>
            <p>Gender: ${student.Gender}</p>
       
            </div>

        </div>
       
            <div class="btn">
            <button onclick="showStudent(${index})">View</button>
            <button onclick="removeItem(${index})">Delete</button>
            <button onclick="edit(${index})">Edit</button>
            </div>
        `;
        result.appendChild(div);
    });
}


function removeItem(index) {
    console.log(StudentFilter[index]);
    console.log(dataArry);
    
    if(!boolean){

        dataArry.splice(index, 1);
        localStorage.setItem('dataArry', JSON.stringify(dataArry));
        renderData();
    }else{
        for(let i =0; i < dataArry.length ; i++){
            console.log(dataArry[i]);
            if(dataArry[i] === StudentFilter[index]){
             dataArry.splice(i, 1);
        localStorage.setItem('dataArry', JSON.stringify(dataArry));
        
        renderData();
    }
}
boolean = false
    }
    
}


function edit(index) {
    if(StudentFilter === ''){

        let student = dataArry[index];
        nameInput.value = student.Name;
        fullNameInput.value = student.FullName;
        classInput.value = student.Class;
        ageInput.value = student.Age;
        emailInput.value = student.Email;
        male.checked = student.Gender === 'Male';
        female.checked = student.Gender === 'Female';
        editIndex = index;
        window.scrollTo(0, 0);
    }else{
        let student = StudentFilter[index];
        nameInput.value = student.Name;
        fullNameInput.value = student.FullName;
        classInput.value = student.Class;
        ageInput.value = student.Age;
        emailInput.value = student.Email;
        male.checked = student.Gender === 'Male';
        female.checked = student.Gender === 'Female';
       for(let i =0; i <  dataArry.length; i++ ){
 if(dataArry[i] === StudentFilter[index]){       
    editIndex = i 
console.log(editIndex);

}
       }
        window.scrollTo(0, 0);
    }
}

function showStudent(index) {
    let showDiv = document.getElementById('showStudent');
    if(StudentFilter == ''){

        let student = dataArry[index];
        console.log(studShowdeail);
        
        showDiv.innerHTML = `
        <div>
        <h1>Name: ${student.Name}</h1>
        <p>Full Name: ${student.FullName}</p>
        <p>Class: ${student.Class}</p>
        <p>Age: ${student.Age}</p>
        <p>Email: ${student.Email}</p>
        <p>Gender: ${student.Gender}</p>
        <button onclick="closeShow()">Close</button>
        </div>
        `;
        showDiv.style.display = 'block';
        document.body.style.overflow = 'hidden';
        window.scrollTo(0, 0);
    }else{
        let student = StudentFilter[index];
        
        
        showDiv.innerHTML = `
        <div>
        <h1>Name: ${student.Name}</h1>
        <p>Full Name: ${student.FullName}</p>
        <p>Class: ${student.Class}</p>
        <p>Age: ${student.Age}</p>
        <p>Email: ${student.Email}</p>
        <p>Gender: ${student.Gender}</p>
        <button onclick="closeShow()">Close</button>
        </div>
        `;
        showDiv.style.display = 'block';
        document.body.style.overflow = 'hidden';
        window.scrollTo(0, 0);
    }
    StudentFilter = ''
    
}

function closeShow() {
    let showDiv = document.getElementById('showStudent');
    showDiv.style.display = 'none';
    showDiv.innerHTML = '';
    document.body.style.overflow = 'auto';
}


const clearInput = () => {
    nameInput.value = '';
    fullNameInput.value = '';
    classInput.value = '';
    ageInput.value = '';
    emailInput.value = '';
    male.checked = false;
    female.checked = false;
}


let searchInput = document.getElementById('search');
searchInput.addEventListener('input', (e) => {
    let value = e.target.value.toLowerCase();
    result.innerHTML = '';

    let filtered = dataArry.filter(student => student.Name.toLowerCase().includes(value));
    StudentFilter  = filtered
    filtered.forEach((student, index) => {
        console.log(student);
        
        let div = document.createElement('div');
        div.className = "box";
        div.innerHTML = `
            <h1>Name: ${student.Name}</h1>
            <p>Full Name: ${student.FullName}</p>
            <p>Class: ${student.Class}</p>
            <p>Age: ${student.Age}</p>
            <p>Email: ${student.Email}</p>
            <p>Gender: ${student.Gender}</p>
            <div class="btn">
                <button onclick="showStudent(${index})">Show</button>
                <button onclick="removeItem(${index})">Delete</button>
                <button onclick="edit(${index})">Edit</button>
            </div>
        `;
        result.appendChild(div);
    });

    if (value === '') renderData();
});


let opt = document.getElementById('opt');
opt.addEventListener('change', (e) => {
    let value = e.target.value.toLowerCase();
    result.innerHTML = '';

    if (value === 'all' || value === '') {
        renderData();
        return;
    }

    let filtered = dataArry.filter(student => student.Gender.toLowerCase() === value);
StudentFilter = filtered 
    
    filtered.forEach((student, index) => {
        console.log(student);
        
        let div = document.createElement('div');
        div.className = "box";
        div.innerHTML = `
            <h1>Name: ${student.Name}</h1>
            <p>Full Name: ${student.FullName}</p>
            <p>Class: ${student.Class}</p>
            <p>Age: ${student.Age}</p>
            <p>Email: ${student.Email}</p>
            <p>Gender: ${student.Gender}</p>
            <div class="btn">
                <button onclick="showStudent(${index})">Show</button>
                <button onclick="removeItem(${index})">Delete</button>
                <button onclick="edit(${index})">Edit</button>
            </div>
        `;
        result.appendChild(div);
 boolean =  true       
    });
});


renderData();

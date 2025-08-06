const recetteContainer = document.querySelector(".Recettecontainer");
const clearnAl = document.querySelector(".clearAll");
const formRecette = document.getElementById('Recetteform');
const modBox = document.getElementById('modBox');
const searchinput = document.getElementById('search');
const searchbtn = document.getElementById('btnSearch');
let Recette = JSON.parse(localStorage.getItem('Recette')) || [];
let currenedit = null;
function saveRecette() {
    localStorage.setItem('Recette', JSON.stringify(Recette));
}

function addBox() {
    const box = document.getElementById('Recetteform');
    box.style.display = 'block';
   
}
function closebox(){
 const box = document.getElementById('Recetteform');
    box.style.display = 'none';
}

function createBox() {
    recetteContainer.innerHTML = '';
    if (Recette.length == 0) {
        recetteContainer.innerHTML = '<p class="p">Aucune recette trouvée.</p>';
        return;
    }
    Recette.forEach((task, index) => {
        const li = document.createElement('div');
        li.className = "recette";
        li.innerHTML = `
    <div class="Recette">
    <div class="btnBox">
    <i class="fa-light fa-trash"></i>
<i class="fa-solid fa-trash"onclick="suppbtn(${task.id})"></i>
    </div>
    <br>
    <div>
    <strong class="h1">Nom:</strong>
    <span>${task.Nom}</span>
    <p><i class="fa-solid fa-clock-rotate-left"></i>${task.time}</p>
    <strong class="h1">categorie:</strong><br>
    <span class="ing">${task.select}</span><br>
    <strong class="h1">ingrediant:</strong><br>
    <span class="ing">${task.ing}</span><br>
    <strong class="h1">instruction:</strong><br>
    <span>${task.instruct}</span>
    <p class=time>cree le : <i class="fa-solid fa-calendar-days"></i> ${task.date}<p>
    </div>
   </div>`;

        recetteContainer.appendChild(li);

    });
    if (Recette.length === 0) {
        clearnAl.style.display = 'none';
        recetteContainer.classList.remove('bordercontainer');
    } else {
        clearnAl.style.display = 'block';
        recetteContainer.classList.add('bordercontainer');
    }



    saveRecette();
}
function addRecette() {
    const nameRecette = document.getElementById("nomRecette");
    const timeRecette = document.getElementById("timeRecette");
    const seclectCategories = document.getElementById("seclectCategories");
    const ingRecette = document.getElementById("ingRecette").value.trim();
    const instructRecette = document.getElementById("instructRecette");
    const Nom = nameRecette.value.trim();
    const time = timeRecette.value.trim();
    const select = seclectCategories.value.trim();
    const ing = ingRecette;
    const instruct = instructRecette.value.trim();

    if (!Nom || !time || !select || !ing || !instruct) {
        alert("veiller tout remplir sinon cela ne fonctionneras pas");
        return;
    }
    const exixting = Recette.some(task => task.Nom.trim() == Nom);
    if (exixting) {
        alert('c\'ette element existe deja');
        return;
    }

    const newobjet = {
        id: Date.now(),
        Nom,
        time,
        select,
        ing,
        instruct,
        date: new Date().toLocaleString()
    }

    Recette.push(newobjet);

    formRecette.reset();
    saveRecette();
    createBox();
}

function suppbtn(id) {
    Recette = Recette.filter(task => task.id !== id);

    if (Recette.length === 0) {
        clearnAl.style.display = 'none';
        recetteContainer.classList.remove('bordercontainer');
    } else {
        clearnAl.style.display = 'block';
        recetteContainer.classList.add('bordercontainer');
    }


    createBox();
    saveRecette();

}
function closeall() {
    if (Recette.length === 0) {
        alert('il ya auccun repertoire a supprimer veiller enter des recette pour pouvoir executer la suppression');
        return;
    }
    if (confirm('vouler vous vraiment tout supprimmer:')) {
        localStorage.clear();
        recetteContainer.innerHTML = '';
        window.location.reload(true);
    }

}


    const body = document.querySelector('.body');
    const btnbgc = document.querySelector('.cercle');
    const btncont = document.querySelector('.barre');
    const savedTheme=localStorage.getItem('theme');
    if(savedTheme){
        body.className=savedTheme;
    }else{
        body.classList.add("white");
    }
   btnbgc.addEventListener('click',function(){
body.classList.toggle('white');
body.classList.toggle('dark');
   
    const currentTheme=body.classList.contains('dark')?'dark':'white';
   localStorage.setItem('theme',currentTheme);
   });
createBox();

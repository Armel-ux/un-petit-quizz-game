let reponses_vrai = ["c","b","b","a","c"]
const form = document.forms[0]
let tab_resultat = []
let parents=[]
let parent_vrai = []
let verif = []
const button =document.querySelector('.form-quizz button')
const anonce = document.querySelector(".annonce p")
form.addEventListener("submit",(e)=>{
    e.preventDefault()
    tab_resultat=[]
    for(let i = 1 ; i<6 ;i++){
        tab_resultat.push(document.querySelector(`input[name=q${i}]:checked`).value)         
    }
    verif = []
    for (let a = 0 ; a < 5 ;a++){
        if(tab_resultat[a] === reponses_vrai[a]){
            verif.push(true)
            parent_vrai = []
            parent_vrai.push(document.querySelector(`input[name=q${a+1}]:checked`).parentElement.parentElement)

            parent_vrai.forEach((element)=>{
                element.classList.remove("echec")
                element.classList.remove("reussit")
                element.classList.add("reussit")
                
            })
            console.log(parent_vrai)
        }
        
        
        else if (tab_resultat[a] != reponses_vrai[a]) {
            verif.push(false)
            parents = []
        parents.push(document.querySelector(`input[name=q${a+1}]:checked`).parentElement.parentElement)
        parents.forEach((parent)=>{
            console.log(parent);
            parent.classList.add('echec')
            parent.classList.remove('reussit')

            setTimeout(() => {
            parent.classList.remove("echec")
            }, 1000);
        })
        }
        vrai = verif.filter(el => el == true)
    }
    console.log(vrai)
    console.log(verif);
    if(vrai.length != 0 && vrai.length <reponses_vrai.length  ){
        anonce.style.color = "orange"
        anonce.innerHTML = `Vous avez ${verif.filter(el=> el == true).length} reponse correct sur ${tab_resultat.length}`
    }  
    else {
        anonce.style.color = "green"
        anonce.innerHTML = ` bravo c'est un sans faute vous avez eu ${tab_resultat.length} / ${tab_resultat.length}`
    }
     if (vrai.length == 0){
        anonce.style.color = "red"
        anonce.innerHTML = `Vous avez ${verif.filter(el=> el == true).length} reponse correct sur ${tab_resultat.length}`
    }

})

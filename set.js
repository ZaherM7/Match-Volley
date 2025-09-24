let ptsequipe1; //liste dans laquelle on va insérer des 1 ou 0 en fonction de si le point est gagné ou non
let ptsequipe2;
let nomequipe1;
let nomequipe2;
let scoreequipe1;
let scoreequipe2;
let finduSet;
let finduMatch;
let equipeDomicile;
let equipeExterieur;
let set1; // [[equipeDomicile,score],[equipeExterieur,score]]
let set2;
let set3;
let set4;
let set5;
let numset=1;
let setLocaux=0;
let setVisiteurs=0;

//Premier affichage de la page

document.getElementById("validerfinset").hidden=true;
document.getElementById("set").hidden=true;
document.getElementById("annuler").hidden=true;
document.getElementById("echange").hidden=true;
document.getElementById("suivimatch").hidden=true;


const boutonMatch=document.getElementById("validerequipes");
boutonMatch.addEventListener("click", function() {
    equipeDomicile=document.getElementById("domicile").value;
    equipeExterieur=document.getElementById("exterieur").value;
    document.getElementById("set").hidden=false;
    document.getElementById("annuler").hidden=false;
    document.getElementById("suivimatch").hidden=false;
    document.getElementById("validerequipes").hidden=true;
    document.getElementById("entrantMatch").hidden=true;
    finduSet, nomequipe1,nomequipe2,ptsequipe1,ptsequipe2,scoreequipe1,scoreequipe2=debutSet(equipeDomicile,equipeExterieur);
    //debutSet(equipeDomicile,equipeExterieur);
    return equipeDomicile,equipeExterieur;
})

const boutonEchange=document.getElementById("echange");
boutonEchange.addEventListener("click", function() {
    finduSet, nomequipe1,nomequipe2,ptsequipe1,ptsequipe2,scoreequipe1,scoreequipe2=debutSet(nomequipe2,nomequipe1);
    document.getElementById("echange").hidden=true;
    return equipeDomicile,equipeExterieur;
})







function debutSet(equipe1,equipe2) {
    nomequipe1=equipe1;
    nomequipe2=equipe2;
    finduSet=false;
    ptsequipe1=[];
    ptsequipe2=[];
    scoreequipe1=0;
    scoreequipe2=0;
    document.getElementById("validerfinset").hidden=true;
    document.getElementById("echange").hidden=false;
    document.getElementById("score-equipe-1").innerHTML=scoreequipe1;
    document.getElementById("score-equipe-2").innerHTML=scoreequipe2;
    document.getElementById("equipe1").innerHTML=equipe1;
    document.getElementById("equipe2").innerHTML=equipe2;
    return finduSet, nomequipe1,nomequipe2,ptsequipe1,ptsequipe2,scoreequipe1,scoreequipe2;
};


//fonctionnalité des boutons
const boutonEquipe1=document.getElementById("point-equipe-1");
boutonEquipe1.addEventListener("click", function() {
    if (document.getElementById("validerfinset").hidden) {
        ptsequipe1,ptsequipe2=PointEquipe1 (ptsequipe1,ptsequipe2);
        scoreequipe1=add(ptsequipe1);
        scoreequipe2=add(ptsequipe2);
        document.getElementById("score-equipe-1").innerHTML=scoreequipe1;
        document.getElementById("score-equipe-2").innerHTML=scoreequipe2;
    }
    if (testFinSet(scoreequipe1,scoreequipe2)) {
        document.getElementById("validerfinset").hidden=false;
    }
})

function PointEquipe1 (ptsequipe1,ptsequipe2) {
    ptsequipe1.push(1);
    ptsequipe2.push(0);
    return ptsequipe1,ptsequipe2;
}



const boutonEquipe2=document.getElementById("point-equipe-2");
boutonEquipe2.addEventListener("click", function() {
    if (document.getElementById("validerfinset").hidden) {
        ptsequipe1,ptsequipe2=PointEquipe2 (ptsequipe1,ptsequipe2);
        scoreequipe1=add(ptsequipe1);
        scoreequipe2=add(ptsequipe2);
        document.getElementById("score-equipe-1").innerHTML=scoreequipe1;
        document.getElementById("score-equipe-2").innerHTML=scoreequipe2;
    }
    if (testFinSet(scoreequipe1,scoreequipe2)) {
        document.getElementById("validerfinset").hidden=false;
    }
})

function PointEquipe2 (ptsequipe1,ptsequipe2){
    ptsequipe2.push(1);
    ptsequipe1.push(0);
    return ptsequipe1,ptsequipe2;
}



const boutonAnnuler=document.getElementById("annuler");
boutonAnnuler.addEventListener("click",function() {
    ptsequipe1,ptsequipe2=annulerdernierpoint(ptsequipe1,ptsequipe2);
    scoreequipe1=add(ptsequipe1);
    scoreequipe2=add(ptsequipe2);
    document.getElementById("score-equipe-1").innerHTML=scoreequipe1;
    document.getElementById("score-equipe-2").innerHTML=scoreequipe2;
})

function annulerdernierpoint(ptsequipe1,ptsequipe2) {
    let longueur1=ptsequipe1.length;
    let longueur2=ptsequipe1.length;
    if (!document.getElementById("validerfinset").hidden) {
        document.getElementById("validerfinset").hidden=true;
    }
    if (longueur1!=0 && longueur2!=0) {
        ptsequipe1.pop();
        ptsequipe2.pop();
        return ptsequipe1,ptsequipe2;
    } else if (longueur1===0 && longueur2!=0) {
        ptsequipe2.pop();
        return ptsequipe1,ptsequipe2;
    } else if (longueur1!=0 && longueur2===0) {
        ptsequipe1.pop();
        return ptsequipe1,ptsequipe2;
    } else {
        return ptsequipe1,ptsequipe2;
    }
}

//Fonction permettant d'ajouter les éléments d'un tableau, pour calculer les points
function add (arr) {
    return arr.reduce((a, b) => a + b, 0);
};


function testFinSet(scoreequipe1,scoreequipe2) {
        if (numset!=5) {
            if ((scoreequipe1>=25 || scoreequipe2>=25) && (Math.abs(scoreequipe1-scoreequipe2)>=2)) {
                finduSet=true;

            } else {
                finduSet=false;
            };
        } else { // Tie break (5e set) en 15 points
            if ((scoreequipe1>=15 || scoreequipe2>=15) && (Math.abs(scoreequipe1-scoreequipe2)>=2)) {
                finduSet=true;
            } else {
                finduSet=false;
            };
        }
        return finduSet;
};

function finSet(scoreequipe1,scoreequipe2) {
        if (finduSet) {
            if (numset==1) {
                    if (nomequipe1==equipeDomicile) {
                        set1=[[nomequipe1,scoreequipe1],[nomequipe2,scoreequipe2]];
                        setLocaux+=1;
                    } else {
                        set1=[[nomequipe2,scoreequipe2],[nomequipe1,scoreequipe1]];
                        setVisiteurs+=1;
                    }
                    console.log("fin du 1er set");
                    console.log(set1);
                    console.log("Locaux " + setLocaux + " - " + setVisiteurs + " Visiteurs");
            } else if (numset ==2) {
                    if (nomequipe1==equipeDomicile) {
                        set2=[[nomequipe1,scoreequipe1],[nomequipe2,scoreequipe2]];
                        setLocaux+=1;
                    } else {
                        set2=[[nomequipe2,scoreequipe2],[nomequipe1,scoreequipe1]];
                        setVisiteurs+=1;
                    }
                    console.log("fin du 2e set");
                    console.log(set2);
                    console.log("Locaux " + setLocaux + " - " + setVisiteurs + " Visiteurs");
            } else if (numset==3) {
                    if (nomequipe1==equipeDomicile) {
                        set3=[[nomequipe1,scoreequipe1],[nomequipe2,scoreequipe2]];
                        setLocaux+=1;
                    } else {
                        set3=[[nomequipe2,scoreequipe2],[nomequipe1,scoreequipe1]];
                        setVisiteurs+=1;
                    }
                    console.log("fin du 3e set");
                    console.log(set3);
                    console.log("Locaux " + setLocaux + " - " + setVisiteurs + " Visiteurs");
            } else if (numset==4) {
                    if (nomequipe1==equipeDomicile) {
                        set4=[[nomequipe1,scoreequipe1],[nomequipe2,scoreequipe2]];
                        setLocaux+=1;
                    } else {
                        set4=[[nomequipe2,scoreequipe2],[nomequipe1,scoreequipe1]];
                        setVisiteurs+=1;
                    }
                    console.log("fin du 4e set");
                    console.log(set4);
                    console.log("Locaux " + setLocaux + " - " + setVisiteurs + " Visiteurs");
            } else if (numset==5) {
                    if (nomequipe1==equipeDomicile) {
                        set5=[[nomequipe1,scoreequipe1],[nomequipe2,scoreequipe2]];
                        setLocaux+=1;
                    } else {
                        set5=[[nomequipe2,scoreequipe2],[nomequipe1,scoreequipe1]];
                        setVisiteurs+=1;
                    }
                    console.log("fin du 5e set");
                    console.log(set5);
                    console.log("Locaux " + setLocaux + " - " + setVisiteurs + " Visiteurs");
                } else {
                    console.log("Erreur : numéro de set incorrect");
            }
        };
        return finduSet;
    }

const boutonFinset=document.getElementById("validerfinset");
boutonFinset.addEventListener("click",function() {
        finSet(scoreequipe1,scoreequipe2);
        if (numset==1) {
            document.getElementById("scoressets").innerHTML=equipeDomicile + " vs " + equipeExterieur +" : " + set1[0][1] + "-" + set1[1][1];
        } else if (numset==2) {
            document.getElementById("scoressets").innerHTML+=" / " + set2[0][1] + "-" + set2[1][1];
        } else if (numset==3) {
            document.getElementById("scoressets").innerHTML+=" / " + set3[0][1] + "-" + set3[1][1];
        } else if (numset==4) {
            document.getElementById("scoressets").innerHTML+=" / " + set4[0][1] + "-" + set4[1][1];
        } else if (numset==5) {
            document.getElementById("scoressets").innerHTML+=" / " + set5[0][1] + "-" + set5[1][1];
        };
        if (finMatch(setLocaux,setVisiteurs)) {
            window.confirm("Fin du match !");
        } else {
        numset+=1;
        console.log("Début du set "+ numset);
        finduSet, nomequipe1,nomequipe2,ptsequipe1,ptsequipe2,scoreequipe1,scoreequipe2=debutSet(equipeDomicile,equipeExterieur);
        }
    })

function finMatch (setLocaux, setVisiteurs) {
    if ((setLocaux>=3 || setVisiteurs>=3) && (Math.abs(setLocaux-setVisiteurs)>=2)){
        finduMatch=true;
    } else {
        finduMatch=false;
    }
    return finduMatch;
}
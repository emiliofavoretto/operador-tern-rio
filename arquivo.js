let status;
if (estoque > 0){
    status = "disponivel";
} else {
    status = "esgotado"
}

//new way

const status2 = estoque > 0 ? 'disponivel' : 'esgotado';


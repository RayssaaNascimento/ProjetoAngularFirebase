export interface IProduto { //I grande = interface, para não confundir com class
    nome: string;
    validade: string;
    tipo: ITipo[];
}

export interface ITipo {
    nome: string;
}
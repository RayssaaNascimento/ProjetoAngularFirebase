export interface ILivro { //I grande = interface, para não confundir com class
    isbn: string;
    titulo: string;
    categoria: ICategoria[];
}

export interface ICategoria {
    nome: string;
}
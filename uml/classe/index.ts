export class UmaClasse {
    constructor(
        private nome: string,
        public sobrenome: string,
        protected idade: number
    ) { }

    public getNome() {
        return this.nome;
    }

    public getIdade() {
        return this.idade;
    }

    public setNome(nome: string) {
        this.nome = nome;
    }

    public setIdade(idade: number) {
        this.idade = idade;
    }
}
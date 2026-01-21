class heroi{
     constructor(nome,idade,tipo,ataque){
       this.nome=nome
       this.idade=idade
       this.tipo=tipo
       this.ataque=ataque

     }

     atacar(){
       console.log(`${this.tipo} atacou usando ${this.ataque} `)
     }
}
let novo=new heroi("Fumaça",30,"Ninja","Shuriken")
novo.atacar()
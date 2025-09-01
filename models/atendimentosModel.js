const conexao = require("../infraestrutura/conexao");
class AtendimentoModel{
    lista(){
        const sql = "SELECT * FROM atendimentos";
        return new Promise((resolve, reject) =>{
            conexao.query(sql, {},(error, resposta) =>{
            if (error) {
                console.log("deu erro ao lista");
                reject(error);
            }
            console.log('Listouu!!');
            resolve(resposta);
        } );
        })   
    };
    criar(novoAtendimento){
        const sql = `INSERT INTO atendimentos SET ?`;
        return new Promise((resolve, reject) =>{
            conexao.query(sql, novoAtendimento, (error, resposta) =>{
            if (error) {
                console.log("erro ao Cadastrar");
                reject(error);
            }
            console.log("criou Atendiemnto");
            resolve(resposta);
        })

        }) 
    };
    atualizar(novoAtendimento, id ){
        const sql = `UPDATE atendimentos SET ? where id = ?`;
        return new Promise((resolve, reject) =>{
            conexao.query(sql, [novoAtendimento, id], (error, resposta) =>{
            if (error) {
                console.log("erro ao Editar");
                reject(error);
            }
            console.log("Editou Atendiemnto");
            resolve(resposta);
        })

        }) 
    };
    delete(id ){
        const sql = `DELETE FROM atendimentos WHERE id = ?`;
        return new Promise((resolve, reject) =>{
            conexao.query(sql, id, (error, resposta) =>{
            if (error) {
                console.log("erro ao Deletar");
                reject(error);
            }
            console.log("Deletou Atendiemnto");
            resolve(resposta);
        })

        }) 
    }

};

module.exports = new AtendimentoModel();
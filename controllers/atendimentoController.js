const atendimentosModel = require("../models/atendimentosModel");
const AtendimentoModel = require("../models/atendimentosModel");
class AtendimentoController {
    buscar(){
        return atendimentosModel.lista();
    };
    criar(novoAtendimento){
        return atendimentosModel.criar(novoAtendimento) ;
    };
    alterar(novoAtendimento,id){
        return atendimentosModel.atualizar(novoAtendimento, id) ;
    };
    deletar(id){
        return atendimentosModel.delete(id);
    }
};

module.exports = new AtendimentoController();
const { Router } = require('express');
const router = Router();
const AtendimentoController = require("../controllers/atendimentoController");
const atendimentoController = require('../controllers/atendimentoController');


router.get("/atendimentos", (req, res)=>{
    const listaAtendimentos = atendimentoController.buscar();
    listaAtendimentos.then(atendimentos => res.status(200).json(atendimentos)).catch(error => res.status(400).json(error.message));
});

router.post("/atendimentos", (req, res) =>{
    const novoAtendimento = req.body;
    const atendimento = atendimentoController.criar(novoAtendimento);
    atendimento.then(atendimentoCriado => res.status(201).json(
    atendimentoCriado).catch((error) => res.status(400).json(error.message)));
});

router.put("/atendimentos/:id", (req, res) =>{
    const { id } = req.params;
    const atendimentoAtualizado = req.body;
    const atendimento = atendimentoController.alterar(atendimentoAtualizado ,id);
    atendimento.then(resulAtendimento => 
        res.status(200).json(resulAtendimento).catch((error) => res.status(400).json(error.message)));
});

router.delete("/atendimentos/:id", (req, res) =>{
    const { id } = req.params;
    const atendimento = atendimentoController.deletar(id);
    atendimento.then(resultAtendimento =>
        res.status(200).json(resultAtendimento).catch((error) => res.status(400).json(error.message))
     );
});

module.exports = router;


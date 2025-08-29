const { Router } = require('express');
const router = Router();

router.get("/atendimentos", (req, res)=>{
    res.send("Chegou aqui, estamos testando todos os atendimentos...");
});


router.post("/atendimentos", (req, res) =>{
    res.send("Salvando atendimento");
});

router.put("/atendimentos/:id", (req, res) =>{
    const { id } = req.params;
    res.send(`Salvando atendimento ${id}`);
});

router.delete("/atendimentos/:id", (req, res) =>{
    const { id } = req.params;
    res.send("Deletando atendimento"+ id );
});

module.exports = router;


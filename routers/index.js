const routerAtendimento = require("./atendimentoRouter");
module.exports = (app, express) => {
    app.use(express.json());
    app.use(express.urlencoded({extends: true}));
    app.use(routerAtendimento);
}
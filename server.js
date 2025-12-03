
const express = require('express');
const exphbs = require ('express-handlebars');

const app = express();
const port = 3000;

const servico = require ('./models/servico.model');
const bd = require ('./config/database');

app.use(express.json());
app.use(express.urlencoded ({ extended: true}));

app.engine('handlebars', exphbs.engine({defaultLayout: false}));
app.set('view engine', 'handlebars');




app.get("/", (req, res) => {
  res.render("inicio");
});


// SERVIÇos
app.get("/servicos", async (req, res) => {
try{
  let servicos = await servico.findAll({raw:true});
res.render('listarServicos', {servicos});} 
catch (error){
  console.error('erro ao listar serviços', error);
  res.status(500).send('erro ao listar pessoas');}});


//criar
app.post("/servicos/criar", async (req, res) => {
  try {
    await servico.create({ nome: req.body.nome });
    res.redirect("/servicos");
  } catch (error) {
    console.error("Erro ao criar serviço:", error);
    res.status(500).send("Erro ao criar serviço.");
  }
});


//detalhar servico
app.get("/servicos/:id", async (req, res) => {
  try {
    const servicoDetalhar = await servico.findByPk(req.params.id, { raw: true });

    res.render("detalharServico", { servico: servicoDetalhar });
  } catch (error) {
    console.error("Erro ao detalhar serviço:", error);
    res.status(500).send("Erro ao detalhar serviço.");
  }
});


//atualizar
app.get("/servicos/editar/:id", async (req, res) => {
  try {
    const servicoEditar = await servico.findByPk(req.params.id, { raw: true });

    res.render("editarServico", { servico: servicoEditar });
  } catch (error) {
    console.error("Erro ao buscar serviço para edição:", error);
    res.status(500).send("Erro ao buscar serviço para edição.");
  }
});

app.post("/servicos/:id", async (req, res) => {
  try {
    let servicoAtualizar = await servico.findByPk(req.params.id);
    servicoAtualizar.nome = req.body.nome;
    await servicoAtualizar.save();

    res.redirect("/servicos");
  } catch (error) {
    console.error("Erro ao atualizar serviço:", error);
    res.status(500).send("Erro ao atualizar serviço.");
  }
});

//remover
app.get("/servicos/remover/:id", async (req, res) => {
  try {
    const servicoExcluir = await servico.findByPk(req.params.id);
    await servicoExcluir.destroy();

    res.redirect("/servicos");

  } catch (erro) {
    console.error("Erro ao excluir serviço:", erro);
    res.status(500).send("Erro interno ao excluir serviço!");
  }
});


// CLIENTES
app.get("/clientes", async (req, res) => {
  try {
    const clientes = await Cliente.findAll({ raw: true });
    res.render("listarClientes", { clientes });
  } catch (error) {
    console.error("Erro ao listar clientes:", error);
    res.status(500).send("Erro ao listar clientes.");
  }
});


app.post("/clientes/criar", async (req, res) => {
  try {
    await Cliente.create({
      nome: req.body.nome,
      telefone: req.body.telefone
    });
    res.redirect("/clientes");
  } catch (error) {
    console.error("Erro ao criar cliente:", error);
    res.status(500).send("Erro ao criar cliente.");
  }
});

app.get("/clientes/:id", async (req, res) => {
  try {
    const cliente = await Cliente.findByPk(req.params.id, { raw: true });

    if (!cliente) return res.status(404).send("Cliente não encontrado.");

    res.render("detalharCliente", { cliente });
  } catch (error) {
    console.error("Erro ao detalhar cliente:", error);
    res.status(500).send("Erro ao detalhar cliente.");
  }
});


app.get("/clientes/editar/:id", async (req, res) => {
  try {
    const cliente = await Cliente.findByPk(req.params.id, { raw: true });

    res.render("editarCliente", { cliente });
  } catch (error) {
    console.error("Erro ao buscar cliente para edição:", error);
    res.status(500).send("Erro ao editar cliente.");
  }
});


app.post("/clientes/:id", async (req, res) => {
  try {
    const cliente = await Cliente.findByPk(req.params.id);

    cliente.nome = req.body.nome;
    cliente.telefone = req.body.telefone;

    await cliente.save();
    res.redirect("/clientes");

  } catch (error) {
    console.error("Erro ao atualizar cliente:", error);
    res.status(500).send("Erro ao atualizar cliente.");
  }
});


app.get("/clientes/remover/:id", async (req, res) => {
  try {
    const cliente = await Cliente.findByPk(req.params.id);
    await cliente.destroy();
    res.redirect("/clientes");
  } catch (error) {
    console.error("Erro ao excluir cliente:", error);
    res.status(500).send("Erro ao excluir cliente.");
  }
});


// AGENDAMENTOS
app.get("/agendamentos", async (req, res) => {
  try {
    const agendamentos = await Agendamento.findAll({ raw: true });

    res.render("listarAgendamentos", { agendamentos });
  } catch (error) {
    console.error("Erro ao listar agendamentos:", error);
    res.status(500).send("Erro ao listar agendamentos.");
  }
});


app.post("/agendamentos/criar", async (req, res) => {
  try {
    await Agendamento.create({
      horario: req.body.horario,
      clienteId: req.body.clienteId,
      servicoId: req.body.servicoId
    });

    res.redirect("/agendamentos");
  } catch (error) {
    console.error("Erro ao criar agendamento:", error);
    res.status(500).send("Erro ao criar agendamento.");
  }
});


app.post("/agendamentos/criar", (req, res) => {
  agendamentos.push({
    id: idAgendamento++,
    horario: req.body.horario,
    clienteId: Number(req.body.clienteId),
    servicoId: Number(req.body.servicoId)
  });

  res.redirect("/agendamentos");
});

app.get("/agendamentos/:id", async (req, res) => {
  try {
    const a = await Agendamento.findByPk(req.params.id, { raw: true });

    res.render("detalharAgendamento", { agendamento: a });
  } catch (error) {
    console.error("Erro ao detalhar agendamento:", error);
    res.status(500).send("Erro ao detalhar agendamento.");
  }
});


app.get("/agendamentos/editar/:id", async (req, res) => {
  try {
    const agendamento = await Agendamento.findByPk(req.params.id, { raw: true });

    const clientes = await Cliente.findAll({ raw: true });
    const servicos = await Servico.findAll({ raw: true });

    res.render("editarAgendamento", { agendamento, clientes, servicos });

  } catch (error) {
    console.error("Erro ao buscar agendamento para edição:", error);
    res.status(500).send("Erro ao editar agendamento.");
  }
});


app.post("/agendamentos/:id", async (req, res) => {
  try {
    const agendamento = await Agendamento.findByPk(req.params.id);

    agendamento.horario = req.body.horario;
    agendamento.clienteId = req.body.clienteId;
    agendamento.servicoId = req.body.servicoId;

    await agendamento.save();
    res.redirect("/agendamentos");

  } catch (error) {
    console.error("Erro ao atualizar agendamento:", error);
    res.status(500).send("Erro ao atualizar agendamento.");
  }
});

app.get("/agendamentos/remover/:id", async (req, res) => {
  try {
    const agendamento = await Agendamento.findByPk(req.params.id);
    await agendamento.destroy();

    res.redirect("/agendamentos");

  } catch (error) {
    console.error("Erro ao remover agendamento:", error);
    res.status(500).send("Erro ao remover agendamento.");
  }
});


// HORÁRIOS DISPONÍVEIS
app.get("/agendamentos/disponiveis", (req, res) => {
  const horarios = [
    "08:00", "09:00", "10:00", "11:00",
    "13:00", "14:00", "15:00", "16:00", "17:00"
  ];

  const ocupados = agendamentos.map(a => a.horario);
  const livres = horarios.filter(h => !ocupados.includes(h));

  res.render("agendamentos/disponiveis", { livres });
});



bd.sync({}).then(()  =>{
  console.log('banco de dados sicronizado!');
})
.catch(e =>{
  console.error('erro ao sicronizar bd', e);});

app.listen(3000, () => {
  console.log("SERVIDOR RODANDO http://localhost:3000");
});
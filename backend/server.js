import Fastify from "fastify";
import dotenv from "dotenv";

import petsDatabase from "./pets-database.js";

dotenv.config();

const app = Fastify();


// ROTA PRINCIPAL
app.get("/", async () => {

    return "Servidor Petshop funcionando";
});


// LISTAR PETS
app.get("/pets", async () => {

    const pets = await petsDatabase.listar();

    return pets;
});


// CADASTRAR PET
app.post("/pets", async (request) => {

    const pet = request.body;

    await petsDatabase.criar(pet);

    return "Pet cadastrado";
});


// ATUALIZAR PET
app.put("/pets/:id", async (request) => {

    const id = request.params.id;

    const pet = request.body;

    await petsDatabase.atualizar(id, pet);

    return "Pet atualizado";
});


// DELETAR PET
app.delete("/pets/:id", async (request) => {

    const id = request.params.id;

    await petsDatabase.deletar(id);

    return "Pet deletado";
});


// INICIAR SERVIDOR
app.listen({
    port: process.env.PORT
})
.then(() => {

    console.log(`
        Servidor rodando
        http://localhost:${process.env.PORT}
    `);
});
import conexao from "./db.js";

class PetsDatabase {

    // LISTAR TODOS OS PETS
    async listar() {

        const [pets] = await conexao.query(`
            SELECT * FROM tbpets
        `);

        return pets;
    }


    // CADASTRAR PET
    async criar(pet) {

        const {
            nome_pet,
            especie,
            nome_dono,
            servico
        } = pet;

        await conexao.query(`
            INSERT INTO tbpets
            (nome_pet, especie, nome_dono, servico)
            VALUES (?, ?, ?, ?)
        `, [
            nome_pet,
            especie,
            nome_dono,
            servico
        ]);
    }


    // ATUALIZAR PET
    async atualizar(id, pet) {

        const {
            nome_pet,
            especie,
            nome_dono,
            servico
        } = pet;

        await conexao.query(`
            UPDATE tbpets
            SET
                nome_pet = ?,
                especie = ?,
                nome_dono = ?,
                servico = ?
            WHERE id = ?
        `, [
            nome_pet,
            especie,
            nome_dono,
            servico,
            id
        ]);
    }


    // DELETAR PET
    async deletar(id) {

        await conexao.query(`
            DELETE FROM tbpets
            WHERE id = ?
        `, [id]);
    }
}

export default new PetsDatabase();
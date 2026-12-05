
class RepositoryBase {

    // constructor para crear objeto de la clase 
        // siguiendo el modelo
    constructor(model) {
    this.model = model;
}



//CRUD

async findAll() {
    try {
    return await this.model.findAll({
        order: [['id', 'ASC']]
    });
    } catch (error) {
    console.log(error);
    return null;
    }
}

    async findOne(id) {
    try {
    return await this.model.findOne({
        where: { id: id }
})
    } catch (error) {
    console.log(error);
    return null;
    }
}

async create(entity) {
    try {
    return await this.model.create(entity)
    } catch (error) {
    console.log(error);
    return null;
    }
}


async update(entity, id) {
    try {
    await this.model.update(entity, {
        where: { id: id }
    })
    return await this.findOne(id);
    } catch (error) {
    console.log(error);
    return null;
    }
}

async remove(id) {
    try {
    return await this.model.destroy({
        where: { id: id }
    })
    } catch (error) {
    console.log(error);
    return null;
    }
}
}

export default RepositoryBase

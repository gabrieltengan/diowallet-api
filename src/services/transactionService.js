import transactionRepository from "../repositories/transactionRepository.js"

async function create(body, id) {
    if (!id) throw new Error("User id is required")
    return await transactionRepository.create({ ...body, userId: id })
}

async function findAllByUser(id) {
    if (!id) throw new Error("User id is required")
    return await transactionRepository.findAllByUser(id)
}

async function update(id, body, userId) {
    const isTransactionFromUser = await transactionRepository.findById(id)
    if (userId !== isTransactionFromUser.userId)
        throw new Error("You can't update a transaction that is not yours")
    return await transactionRepository.update(id, body)
}

export default { create, findAllByUser, update }

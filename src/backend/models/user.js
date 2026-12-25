import userSchema from '../schemes/user.js';

const createUser = (user) =>{
    return userSchema.create(user);
}

const getUserById = (id) => {
    return userSchema.findById(id);
}

const getUserByName = (email) => {
    return userSchema.findOne({ email });
}

const updateUser = (id, user) => {
    return userSchema.findByIdAndUpdate(id, user, { new: true });
}

const deleteUser = (id) => {
    return userSchema.findByIdAndDelete(id);
}

export { createUser, getUserById, updateUser, deleteUser, getUserByName };
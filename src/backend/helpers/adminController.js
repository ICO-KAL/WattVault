const publicAdmin = (admin) => {
    if (!admin) return null;
    const data = admin.toObject ? admin.toObject() : { ...admin };
    delete data.password;
    return data;
};

export { publicAdmin };
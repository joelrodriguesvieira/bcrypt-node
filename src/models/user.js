export const users = [];

export const UserModel = {
  create(user) {
    users.push(user);
    return user;
  },

  findByEmail(email) {
    return users.find((u) => u.email === email);
  },
};

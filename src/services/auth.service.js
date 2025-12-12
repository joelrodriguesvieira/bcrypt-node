import bcrypt from "bcrypt";
import { UserModel } from "../models/user.js";

export const authService = {
  async register(name, email, password) {
    const exists = UserModel.findByEmail(email);
    if (exists) throw new Error("Email já cadastrado.");

    const passwordHash = await bcrypt.hash(password, 11);

    const newUser = {
      name,
      email,
      password: passwordHash,
    };

    UserModel.create(newUser);

    return { message: "Usuário cadastrado com sucesso!" };
  },

  async login(email, password) {
    const user = UserModel.findByEmail(email);
    if (!user) throw new Error("Usuário não encontrado.");

    const match = await bcrypt.compare(password, user.password);
    if (!match) throw new Error("Senha incorreta.");

    return { message: "Login realizado com sucesso!", user };
  },
};

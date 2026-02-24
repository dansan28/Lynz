import { User } from "../../models/index.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import {ApiError} from "../../utils/ApiError.js";

dotenv.config()

export const getUsers = async (req, res) => {
    const users = await User.findAll({attributes:["username","email","role"]})
    res.json(users);
};

export const createUser = async (req, res) => {
    const {username, email, password} = req.body

    if (await User.findOne({where: {username}}))
        throw new ApiError("Username already exists", 400);
    if (await User.findOne({where: {email}}))
        throw new ApiError("Email already exists", 400);

    const hashedPassword = await bcrypt.hash(password, Number(process.env.SALT_ROUNDS) || 10)
    const user = await User.create({username, email, password:hashedPassword})
    const token = jwt.sign(
        {user_id: user.id}, 
        process.env.SECRET_KEY, 
        {expiresIn: "1h"}
    )

    res
        .cookie("access_token", token, {httpOnly: true, secure: true, sameSite:"strict"})
        .sendStatus(201)
};

export const login = async (req, res) => {
    const {username, password} = req.body
    const user = await User.findOne({where: {username}})

    if (!user) throw new ApiError("Username not found", 400);

    const passValidation = await bcrypt.compare(password, user.password)
    if (!passValidation) throw new ApiError("Wrong password", 400);

    const token = jwt.sign(
        {user_id: user.id}, 
        process.env.SECRET_KEY, 
        {expiresIn: "1h"}
    )

    res
        .cookie("access_token", token, {httpOnly: true, secure: true, sameSite:"strict"})
        .status(200)
        .send("Login succesful")
}

export const logout = async (req, res) => {
    res.clearCookie("access_token", {httpOnly: true, secure: true, sameSite:"strict"}).sendStatus(200)
}

export const getPublicUserDataById = async (req, res) => {
    const {id} = req.params
    const user = await User.findByPk(id, {attributes:["username","email","role"]})

    if (!user) throw new ApiError("User not found", 404);
    res.json(user)
}

export const getPrivateUserDataById = async (req, res) => {
    const {id} = req.params
    const user = await User.findByPk(id, {attributes:["username","email","role"]})
    if (!user) throw new ApiError("User not found", 404);
    res.json(user)
}


export const updateUserData = async (req, res) => {
    const {id} = req.params
    const {newUsername, newEmail, newPassword} = req.body
    const user = await User.findByPk(id)

    if (!user) throw new ApiError("User doesnt exist", 400)

    const updates = {}
    if (newUsername && user.username != newUsername){
        if (await User.findOne({where: {username}}))
            throw new ApiError("Username already exists", 400);
        updates.username = newUsername;
    } 
    if (newEmail && user.email != newEmail) {
        if (await User.findOne({where: {email}}))
            throw new ApiError("Email already exists", 400);
        updates.email = newEmail;
    }
    if (newPassword) {
        const newHashedPassword = await bcrypt.hash(newPassword,
            Number(process.env.SALT_ROUNDS) || 10);
        updates.password = newHashedPassword
    }
    await User.update(updates, {where:{id}})

    res.sendStatus(200)
    
};

export const updateUserRole = async (req, res) => {
    const {id} = req.params
    const {role} = req.body
    await User.update({role}, {where:{id}})
    res.sendStatus(200)
}

export const requestDeleteUser = async (req, res) => {
    const {id} = req.params
    const user = await User.findByPk(id)

    if (!user) throw new ApiError("Username not found", 400);
    
    const deleteToken = jwt.sign(
        {user_id: user.id}, 
        process.env.SECRET_KEY, 
        {expiresIn: "5m"}
    )

    res
        .cookie("delete_token", deleteToken, {httpOnly: true, secure: true, sameSite:"strict"})
        .status(200)
        .send("Token obtained succesfully, use the given token to delete this account")
}

export const deleteUser = async (req, res) => {
    const token = req.cookies.delete_token
    if (!token) throw new ApiError("Invalid delete account token", 400);

    const {user_id} = jwt.verify(token, process.env.SECRET_KEY)
    const status = await User.destroy({where:{id:user_id}})

    if (status === 0) throw new ApiError("Username could not be deleted");
    res.clearCookie("delete_token", {httpOnly: true, secure: true, sameSite:"strict"}).sendStatus(204);
};
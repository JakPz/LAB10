import { Request, Response } from "express";
import * as db from "../data/seed";

export const listPage = (req: Request, res: Response) => {
    res.render("list", {
        listTitle: "Today",
        items: db.getTodos(),
        username: req.session.username
    });
};

export const addItem = (req: Request, res: Response) => {
    const name = (req.body.newItem ?? "").toString().trim();
    if (name) db.addTodo(name);
    res.redirect("/todos");
};

export const deleteItem = (req: Request, res: Response) => {
    const id = Number(req.body.checkbox);
    if (!Number.isNaN(id)) db.deleteTodo(id);
    res.redirect("/todos");
};
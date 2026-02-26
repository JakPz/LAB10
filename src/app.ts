import express, { Request, Response } from "express";
import session from "express-session";
import { seedUsers } from "./data/seed";
import { requireLogin } from "./middleware/requireLogin";
import * as todoCtrl from "./controllers/todoController";

const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: "super-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: "lax", maxAge: 60 * 60 * 1000 }
}));

app.get("/", (req: Request, res: Response) => {
    const q = req.query.q;
    let error = null;
    if (q === "invalid") error = "Invalid username or password.";
    if (q === "need-login") error = "Please login first.";
    res.render("index", { error });
});

// Route: Login Action
app.post("/login", (req: Request, res: Response) => {
    const { username, password } = req.body;
    const user = seedUsers.find(u => u.username === username?.trim() && u.password === password);
    
    if (user) {
        req.session.userId = user.id;
        req.session.username = user.username;
        return res.redirect("/todos");
    }
    res.redirect("/?q=invalid");
});

// Routes: ToDo (Protected by requireLogin)
app.get("/todos", requireLogin, todoCtrl.listPage);
app.post("/add", requireLogin, todoCtrl.addItem);
app.post("/delete", requireLogin, todoCtrl.deleteItem);

// Route: Logout
app.post("/logout", requireLogin, (req: Request, res: Response) => {
    req.session.destroy(() => res.redirect("/"));
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
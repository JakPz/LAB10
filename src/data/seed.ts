import fs from "fs";
import path from "path";

const filePath = path.join(__dirname, "todos.json");

function loadTodos(): any[] {
    try {
        if (!fs.existsSync(filePath)) {
            const initialData = [
                { id: 1, name: "Buy food" },
                { id: 2, name: "Read book" },
                { id: 3, name: "Do LAB10" }
            ];
            saveTodos(initialData);
            return initialData;
        }
        const data = fs.readFileSync(filePath, "utf-8");
        return JSON.parse(data);
    } catch (error) {
        console.error("Error reading todos:", error);
        return [];
    }
}

function saveTodos(items: any[]) {
    try {
        fs.writeFileSync(filePath, JSON.stringify(items, null, 2));
    } catch (error) {
        console.error("Error saving todos:", error);
    }
}

export const seedUsers = [
    { id: 1, username: "user1", password: "password1" },
    { id: 2, username: "user2", password: "password2" }
];

export function getTodos() {
    return loadTodos();
}

export function addTodo(name: string) {
    const items = loadTodos();

    const newId = items.length > 0 ? Math.max(...items.map((i: any) => i.id)) + 1 : 1;
    items.push({ id: newId, name: name });
    saveTodos(items); 
}


export function deleteTodo(id: number) {
    const items = loadTodos();
    const filteredItems = items.filter((item: any) => item.id !== id);
    saveTodos(filteredItems); 
}
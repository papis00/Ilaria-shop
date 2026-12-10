// API simulee

import { products } from "../data/products";

const LATENCY = 350; // millisecondes 

const wait = (ms = LATENCY) => new Promise((resolve) => setTimeout(resolve, ms));

// Erreur <<metier>> portant un code HTTP, comme le ferait un serveur
export class ApiError extends Error {
    constructor(message, status = 400) {
        super(message);
        this.name = 'ApiError'
        this.status = status;
    }
}

// ----- Petite << base de donnees >> dans le localStorage

const read = (key, fallback) => {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
        
    } catch{
        return fallback; // Json corrompu ou stockage indisponible
        
    }
};

const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));

//---------------------------------------catalogue---------------------------

export async function fetchProducts() {
    await wait();
    return products
}

export async function fetchProducts(id) {
    await wait(250);
    const product = products.find((p) => p.id === Number(id)); // l'url donne du texte -> Number()
    if (!product) throw new ApiError('Produit introuvable', 404)
    return product;
}

// --------------------------------- Authentification ----------------------------------------------

const USERS_KEY = 'ilaria-shop:users';

export async function registerUser({ name, email, password }) {
    await wait();
    const users = read(USERS_KEY, []);
    const exists = users.some((u) => u.email === email.trim().toLowerCase());
    if (exists) throw new ApiError('Un compte existe deja avec cet email', 409);

    const user = { id: Date.now(), name: name.trim(), email: email.trim(), password };
    write(USERS_KEY, [...users, user]);
    return publicUser(user);
    
}

export async function loginUser({ email, password }) {
    await wait();
    const user = read(USERS_KEY, []).find((u) => u.email === email.trim().toLowerCase()); 
    if (!user || user.password !== password) throw new ApiError('Email ou mot de passe incorrect', 401);
    return publicUser(user);
}

// on ne renvoie jamais le mot de passe au reste de l'application
const publicUser = ({ id, name, email }) => ({ id, name, email });

// -----------------------------------Commandes ----------------------------------

const ORDERS_KEY = 'ilaria-shop:orders';

export async function createOrder({ userId, items, shipping, payment, summary }) {
    await wait(600);

    if (!items.length) throw new ApiError('Le panier est vide', 400);

    const order = {
        id: 'CMD-' + Date.now().toString(36).toUpperCase(),
        userId,
        items,
        shipping,
        payment,
        summary,
        status: 'En preparation',
        createdAt: new Date().toISOString()
    
    };

    write(ORDERS_KEY, [order, ...read(ORDERS_KEY, [])]);
    return order
}

export async function fetchOrders(userId) {
    await wait(250);
    return read(ORDERS_KEY, []).filter((o) => o.userId === userId); 
}

export async function fetchOrder(id, userId) {
    await wait(250); 
    const order = read(ORDERS_KEY, []).find((o) => o.id === id && o.userId === userId)
    if (!order) throw new ApiError('Commade introuvable', 404);
    return order;
}
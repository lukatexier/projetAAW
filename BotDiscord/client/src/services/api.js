// src/services/api.js

const BASE_URL = "http://localhost:3000/api/spreadsheet"; // URL de ton backend

export async function fetchMe() {
  const res = await fetch("http://localhost:3000/api/user/me", {
    credentials: "include"   
  });

  if (res.status === 401) return null;

  if (!res.ok) throw new Error("Erreur lors de la récupération du profil");
  return res.json();
}

/**
 * Récupère la liste des étudiants
 */
export async function fetchStudents() {
  const res = await fetch(`${BASE_URL}/etudiants`, {
    credentials: "include" 
  });

  if (!res.ok) throw new Error("Erreur lors de la récupération des étudiants");
  return res.json();
}

/**
 * Récupère l'emploi du temps d'un étudiant
 */
export async function fetchEDT(id) {
  const res = await fetch(`${BASE_URL}/etudiants/${id}`, {
    credentials: "include" 
  });

  if (!res.ok) throw new Error("Erreur lors de la récupération de l'emploi du temps");
  return res.json();
}

/**
 * Met à jour un cours pour un étudiant
 */
export async function setCours(id, jour, heure, cours) {
  const res = await fetch(`${BASE_URL}/etudiants/${id}`, {
    method: "POST",
    credentials: "include",  
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ jour, heure, cours }),
  });

  if (!res.ok) throw new Error("Erreur lors de la mise à jour du cours");
  return res.json();
}

export async function fetchAllEDT() {
  const res = await fetch(`${BASE_URL}/edt`, {
    credentials: "include"   
  });

  if (!res.ok) throw new Error("Erreur lors de la récupération de tous les emplois du temps");
  return res.json();
}

export async function logout() {
  await fetch("http://localhost:3000/auth/logout", {
    method: "POST",
    credentials: "include"
  });
}

export async function adminLogoutUser(discord_id) {
  const res = await fetch("http://localhost:3000/api/admin/logout-user", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ discord_id })
  });

  return res.json();
}


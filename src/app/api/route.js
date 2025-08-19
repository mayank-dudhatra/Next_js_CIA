// src/app/api/users/route.js

export async function GET(request) {
    const users = [
      { name: "Mayank", email: "mayank@example.com" },
      { name: "priy", email: "priy@example.com" },
    ];
  
    return new Response(JSON.stringify(users), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }
 
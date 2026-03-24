import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-768739fd/health", (c) => {
  return c.json({ status: "ok" });
});

// Inscription utilisateur (client par défaut)
app.post("/make-server-768739fd/signup", async (c) => {
  try {
    const { nom, prenom, telephone } = await c.req.json();
    
    if (!nom || !prenom || !telephone) {
      return c.json({ error: "Tous les champs sont requis" }, 400);
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
    );

    // Créer un utilisateur avec téléphone comme email (format: +221XXXXXXXXX@tiaktiak.sn)
    const email = `${telephone.replace(/\s/g, '')}@tiaktiak.sn`;
    // Générer un mot de passe aléatoire (l'utilisateur se connectera avec son code SMS)
    const password = crypto.randomUUID();

    // Vérifier si c'est l'admin
    const isAdmin = telephone === '778628648';

    const { data, error } = await supabase.auth.admin.createUser({
      email: email,
      password: password,
      phone: telephone,
      user_metadata: { 
        nom: nom,
        prenom: prenom,
        telephone: telephone,
        role: isAdmin ? 'admin' : 'client',
        is_driver: false,
        is_admin: isAdmin,
      },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });

    if (error) {
      console.error('Erreur lors de la création de l\'utilisateur:', error);
      return c.json({ error: error.message }, 400);
    }

    // Stocker les infos utilisateur dans KV store
    await kv.set(`user:${data.user.id}`, {
      id: data.user.id,
      nom,
      prenom,
      telephone,
      role: isAdmin ? 'admin' : 'client',
      is_driver: false,
      is_admin: isAdmin,
      created_at: new Date().toISOString(),
    });

    // Générer un code de vérification à 6 chiffres
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    await kv.set(`verification:${telephone}`, {
      code: verificationCode,
      userId: data.user.id,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(), // 10 minutes
    });

    console.log(`Code de vérification pour ${telephone}: ${verificationCode}`);

    return c.json({ 
      success: true,
      userId: data.user.id,
      message: "Utilisateur créé avec succès. Code de vérification envoyé.",
      // En développement, on retourne le code
      verificationCode: verificationCode
    });

  } catch (error) {
    console.error('Erreur serveur lors de l\'inscription:', error);
    return c.json({ error: "Erreur serveur" }, 500);
  }
});

// Vérifier le code et se connecter
app.post("/make-server-768739fd/verify-code", async (c) => {
  try {
    const { telephone, code } = await c.req.json();

    if (!telephone || !code) {
      return c.json({ error: "Téléphone et code requis" }, 400);
    }

    // Récupérer le code de vérification
    const verification = await kv.get(`verification:${telephone}`);

    if (!verification) {
      return c.json({ error: "Code de vérification non trouvé ou expiré" }, 400);
    }

    // Vérifier l'expiration
    if (new Date() > new Date(verification.expiresAt)) {
      await kv.del(`verification:${telephone}`);
      return c.json({ error: "Code de vérification expiré" }, 400);
    }

    // Vérifier le code
    if (verification.code !== code) {
      return c.json({ error: "Code de vérification incorrect" }, 400);
    }

    // Code valide, supprimer le code de vérification
    await kv.del(`verification:${telephone}`);

    // Récupérer les infos utilisateur
    const user = await kv.get(`user:${verification.userId}`);

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '',
    );

    // Créer une session pour l'utilisateur
    const { data: sessionData, error: sessionError } = await supabase.auth.admin.generateLink({
      type: 'magiclink',
      email: `${telephone.replace(/\s/g, '')}@tiaktiak.sn`,
    });

    if (sessionError) {
      console.error('Erreur lors de la création de la session:', sessionError);
      return c.json({ error: sessionError.message }, 400);
    }

    return c.json({ 
      success: true,
      user: user,
      accessToken: sessionData.properties.hashed_token,
    });

  } catch (error) {
    console.error('Erreur serveur lors de la vérification:', error);
    return c.json({ error: "Erreur serveur" }, 500);
  }
});

// Demander un code de connexion
app.post("/make-server-768739fd/request-login-code", async (c) => {
  try {
    const { telephone } = await c.req.json();

    if (!telephone) {
      return c.json({ error: "Numéro de téléphone requis" }, 400);
    }

    // Chercher l'utilisateur par téléphone
    const users = await kv.getByPrefix("user:");
    const user = users.find((u: any) => u.telephone === telephone);

    if (!user) {
      return c.json({ error: "Utilisateur non trouvé. Veuillez vous inscrire d'abord." }, 404);
    }

    // Pour l'admin, connexion directe sans code
    if (user.is_admin) {
      return c.json({ 
        success: true,
        autoLogin: true,
        user: user,
        message: "Connexion admin automatique"
      });
    }

    // Générer un code de vérification à 6 chiffres
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    await kv.set(`verification:${telephone}`, {
      code: verificationCode,
      userId: user.id,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(), // 10 minutes
    });

    console.log(`Code de connexion pour ${telephone}: ${verificationCode}`);

    return c.json({ 
      success: true,
      autoLogin: false,
      message: "Code de vérification envoyé.",
      // En développement, on retourne le code
      verificationCode: verificationCode
    });

  } catch (error) {
    console.error('Erreur serveur lors de la demande de code:', error);
    return c.json({ error: "Erreur serveur" }, 500);
  }
});

// Devenir conducteur
app.post("/make-server-768739fd/become-driver", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_ANON_KEY') || '',
    );

    const { data: { user: authUser }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (authError || !authUser) {
      return c.json({ error: 'Non autorisé' }, 401);
    }

    const { 
      permis_conduire,
      carte_grise,
      assurance,
      visite_technique 
    } = await c.req.json();

    if (!permis_conduire || !carte_grise || !assurance || !visite_technique) {
      return c.json({ error: "Tous les documents sont requis" }, 400);
    }

    // Mettre à jour l'utilisateur
    const user = await kv.get(`user:${authUser.id}`);
    
    if (!user) {
      return c.json({ error: "Utilisateur non trouvé" }, 404);
    }

    user.is_driver = true;
    user.driver_info = {
      permis_conduire,
      carte_grise,
      assurance,
      visite_technique,
      status: 'pending', // En attente de validation
      submitted_at: new Date().toISOString(),
    };

    await kv.set(`user:${authUser.id}`, user);

    return c.json({ 
      success: true,
      message: "Demande de conducteur soumise avec succès. En attente de validation.",
      user: user
    });

  } catch (error) {
    console.error('Erreur serveur lors de la demande conducteur:', error);
    return c.json({ error: "Erreur serveur" }, 500);
  }
});

// Admin: Lister toutes les demandes de conducteurs
app.get("/make-server-768739fd/admin/driver-requests", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_ANON_KEY') || '',
    );

    const { data: { user: authUser }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (authError || !authUser) {
      return c.json({ error: 'Non autorisé' }, 401);
    }

    // Vérifier que c'est un admin
    const adminUser = await kv.get(`user:${authUser.id}`);
    
    if (!adminUser || !adminUser.is_admin) {
      return c.json({ error: 'Accès refusé. Vous devez être admin.' }, 403);
    }

    // Récupérer tous les utilisateurs
    const users = await kv.getByPrefix("user:");
    
    // Filtrer ceux qui ont soumis une demande conducteur
    const driverRequests = users.filter((u: any) => 
      u.is_driver && u.driver_info && u.driver_info.status
    );

    // Trier par statut (pending d'abord) puis par date
    driverRequests.sort((a: any, b: any) => {
      if (a.driver_info.status === 'pending' && b.driver_info.status !== 'pending') return -1;
      if (a.driver_info.status !== 'pending' && b.driver_info.status === 'pending') return 1;
      return new Date(b.driver_info.submitted_at).getTime() - new Date(a.driver_info.submitted_at).getTime();
    });

    return c.json({ 
      success: true,
      requests: driverRequests
    });

  } catch (error) {
    console.error('Erreur serveur lors de la récupération des demandes:', error);
    return c.json({ error: "Erreur serveur" }, 500);
  }
});

// Admin: Approuver ou rejeter une demande
app.post("/make-server-768739fd/admin/update-driver-status", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') || '',
      Deno.env.get('SUPABASE_ANON_KEY') || '',
    );

    const { data: { user: authUser }, error: authError } = await supabase.auth.getUser(accessToken);
    
    if (authError || !authUser) {
      return c.json({ error: 'Non autorisé' }, 401);
    }

    // Vérifier que c'est un admin
    const adminUser = await kv.get(`user:${authUser.id}`);
    
    if (!adminUser || !adminUser.is_admin) {
      return c.json({ error: 'Accès refusé. Vous devez être admin.' }, 403);
    }

    const { userId, status, reason } = await c.req.json();

    if (!userId || !status || !['approved', 'rejected'].includes(status)) {
      return c.json({ error: "userId et status (approved/rejected) requis" }, 400);
    }

    // Mettre à jour le statut de l'utilisateur
    const user = await kv.get(`user:${userId}`);
    
    if (!user) {
      return c.json({ error: "Utilisateur non trouvé" }, 404);
    }

    if (!user.driver_info) {
      return c.json({ error: "Aucune demande conducteur trouvée" }, 400);
    }

    user.driver_info.status = status;
    user.driver_info.reviewed_at = new Date().toISOString();
    user.driver_info.reviewed_by = adminUser.id;
    
    if (status === 'rejected' && reason) {
      user.driver_info.rejection_reason = reason;
    }

    // Si approuvé, mettre à jour le rôle
    if (status === 'approved') {
      user.role = 'driver';
    }

    await kv.set(`user:${userId}`, user);

    return c.json({ 
      success: true,
      message: `Demande ${status === 'approved' ? 'approuvée' : 'rejetée'} avec succès.`,
      user: user
    });

  } catch (error) {
    console.error('Erreur serveur lors de la mise à jour du statut:', error);
    return c.json({ error: "Erreur serveur" }, 500);
  }
});

Deno.serve(app.fetch);
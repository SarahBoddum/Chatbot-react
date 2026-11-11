import { createClient  } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error("Supabase URL or Anon Key is not defined in environment variables.");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function requireAuth(req, res, next) {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({ error: "Authorization header is missing" });
        }

const token = authHeader.split(" ")[1];
        if (!token) {
            return res.status(401).json({ error: "Token is missing" });
        }
      const { data: { user }, error } = await supabase.auth.getUser(token);

    if (error || !user) {
        return res.status(401).json({ error: "Invalid token" });
    }

    req.user_id = user.id;
    console.log("AUTH MIDDLEWARE USER ID:", req.user_id);
next();
    } catch (error) {
        console.error("Authentication error:", error);
        return res.status(401).json({ error: "Internal server error" });
    }

};

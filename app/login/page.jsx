'use client';
import { supabaseClient } from '@/lib/supabaseClient';
import { useState } from 'react';

export default function LoginPage(){
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  async function sendMagic(){
    const { error } = await supabaseClient.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: typeof window !== 'undefined' ? `${window.location.origin}/admin` : undefined }
    });
    if (!error) setSent(true);
    else alert(error.message);
  }
  return (
    <div className="container py-12 max-w-md">
      <h1 className="text-2xl font-bold mb-4">Acceso administrativo</h1>
      {sent ? (
        <div className="space-y-3">
          <p className="text-green-600 font-medium">✅ Enlace mágico enviado!</p>
          <p className="text-sm text-gray-600">Revisa tu correo y haz clic en el enlace para iniciar sesión.</p>
          <p className="text-xs text-gray-500">Si no ves el correo, revisa tu carpeta de spam.</p>
        </div>
      ) : (
        <div className="space-y-3">
          <input 
            className="input w-full" 
            placeholder="tu@email.com" 
            value={email} 
            onChange={e=>setEmail(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && sendMagic()}
          />
          <button onClick={sendMagic} className="btn-primary">Enviar enlace de acceso</button>
          <p className="text-xs text-gray-500">
            Recibirás un enlace mágico en tu correo para acceder sin contraseña.
          </p>
        </div>
      )}
    </div>
  );
}

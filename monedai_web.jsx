import { useState, useEffect } from "react";
import Script from "next/script";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const [coins, setCoins] = useState(200);
  const [prompt, setPrompt] = useState("");
  const [gallery, setGallery] = useState([]);

  const handleGenerate = () => {
    if (coins < 50) return alert("No tienes suficientes monedas");
    setCoins(coins - 50);
    // Simulación de imagen generada
    const fakeImage = `https://placehold.co/300x300?text=${encodeURIComponent(
      prompt || "IA"
    )}`;
    setGallery([fakeImage, ...gallery]);
    setPrompt("");
  };

  const handleRecharge = (amount) => {
    setCoins(coins + amount);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Script global de AdSense (se pegará aquí el client real cuando lo tengas) */}
      <Script
        id="adsense-script"
        strategy="afterInteractive"
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"
      />
      <Script id="adsense-init" strategy="afterInteractive">
        {`(adsbygoogle = window.adsbygoogle || []).push({});`}
      </Script>

      {/* Header */}
      <header className="flex justify-between items-center p-4 shadow bg-white">
        <h1 className="text-2xl font-bold">MonedAI</h1>
        <nav className="space-x-4">
          <a href="#" className="hover:underline">Inicio</a>
          <a href="#generator" className="hover:underline">Generar</a>
          <a href="#gallery" className="hover:underline">Mi Galería</a>
          <a href="#pricing" className="hover:underline">Recargar monedas</a>
          <Button variant="outline">Login</Button>
        </nav>
      </header>

      {/* Hero */}
      <section className="text-center py-16 bg-gradient-to-r from-yellow-200 to-orange-200">
        <h2 className="text-4xl font-bold mb-4">
          Crea imágenes con IA usando tus monedas
        </h2>
        <p className="mb-6 text-lg">
          Escribe tu idea, gasta monedas y obtén resultados únicos.
        </p>
        <Button size="lg">Empezar a crear</Button>
      </section>

      {/* Generador */}
      <section id="generator" className="p-8 text-center">
        <h3 className="text-2xl font-semibold mb-4">Generador de IA</h3>
        <div className="flex justify-center gap-2 mb-4">
          <input
            type="text"
            placeholder="Escribe tu idea..."
            className="border rounded p-2 w-1/2"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <Button onClick={handleGenerate}>Generar (50 monedas)</Button>
        </div>
        <p className="text-gray-700">Saldo: {coins} monedas</p>
      </section>

      {/* Galería */}
      <section id="gallery" className="p-8 bg-gray-100">
        <h3 className="text-2xl font-semibold mb-4 text-center">Mi Galería</h3>
        {/* Bloque de anuncio de Google AdSense */}
        <ins
          className="adsbygoogle"
          style={{ display: "block" }}
          data-ad-client="ca-pub-XXXXXXX"  // <- aquí pondrás tu ID de cliente
          data-ad-slot="1234567890"        // <- aquí pondrás tu slot de anuncio
          data-ad-format="auto"
          data-full-width-responsive="true"
        ></ins>

        {gallery.length === 0 ? (
          <p className="text-center text-gray-500">Todavía no has generado imágenes</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            {gallery.map((img, idx) => (
              <Card key={idx}>
                <CardContent>
                  <img src={img} alt="Generado" className="rounded-lg" />
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Recarga de monedas */}
      <section id="pricing" className="p-8 text-center">
        <h3 className="text-2xl font-semibold mb-4">Recarga de Monedas</h3>
        <div className="flex justify-center gap-4">
          <Button onClick={() => handleRecharge(50)}>50 monedas</Button>
          <Button onClick={() => handleRecharge(200)}>200 monedas</Button>
          <Button onClick={() => handleRecharge(500)}>500 monedas</Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="p-6 text-center text-sm text-gray-500 bg-white border-t">
        <p>© 2025 MonedAI. Todos los derechos reservados.</p>
        <div className="mt-2 space-x-4">
          <a href="#" className="hover:underline">Contacto</a>
          <a href="#" className="hover:underline">Política de privacidad</a>
          <a href="#" className="hover:underline">Términos</a>
        </div>
        {/* Bloque de anuncio en el footer */}
        <ins
          className="adsbygoogle"
          style={{ display: "block" }}
          data-ad-client="ca-pub-XXXXXXX"  // <- aquí pondrás tu ID de cliente
          data-ad-slot="9876543210"        // <- aquí pondrás tu slot de anuncio
          data-ad-format="auto"
          data-full-width-responsive="true"
        ></ins>
      </footer>
    </div>
  );
}

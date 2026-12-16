import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4">
      <div className="text-center max-w-2xl">
        <h1 className="text-9xl font-bold text-[#1F1E1C] mb-4">404</h1>
        <h2 className="text-3xl md:text-4xl font-bold text-[#1F1E1C] mb-6">
          Página no encontrada
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          Lo sentimos, la página que buscas no existe o ha sido movida.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-8 py-4 bg-[#1F1E1C] text-white text-lg font-semibold rounded-xl hover:brightness-110 transition-all duration-200"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Volver al inicio
          </Link>
          <Link
            href="/contacto"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#1F1E1C] text-lg font-semibold rounded-xl border-2 border-[#1F1E1C] hover:bg-[#F5F6F7] transition-all duration-200"
          >
            Contacto
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
          <Link href="/soluciones" className="p-4 bg-white rounded-lg border border-gray-200 hover:border-[#E4E6E9] transition-colors">
            <div className="font-semibold text-[#1F1E1C] mb-1">Soluciones</div>
            <div className="text-sm text-gray-600">Nuestros agentes de IA</div>
          </Link>
          <Link href="/como-funciona" className="p-4 bg-white rounded-lg border border-gray-200 hover:border-[#E4E6E9] transition-colors">
            <div className="font-semibold text-[#1F1E1C] mb-1">Cómo funciona</div>
            <div className="text-sm text-gray-600">Nuestro proceso</div>
          </Link>
          <Link href="/resultados" className="p-4 bg-white rounded-lg border border-gray-200 hover:border-[#E4E6E9] transition-colors">
            <div className="font-semibold text-[#1F1E1C] mb-1">Resultados</div>
            <div className="text-sm text-gray-600">Qué generamos</div>
          </Link>
          <Link href="/contacto" className="p-4 bg-white rounded-lg border border-gray-200 hover:border-[#E4E6E9] transition-colors">
            <div className="font-semibold text-[#1F1E1C] mb-1">Contacto</div>
            <div className="text-sm text-gray-600">Habla con nosotros</div>
          </Link>
        </div>
      </div>
    </main>
  );
}

import Image from "next/image";
import Chatbot from "./components/Chatbot";
export default function Home() {
  return (
    <div className="flex h-screen bg-white dark:bg-black">
      {/* Sidebar con estilo mejorado */}
      <aside className="w-80 flex flex-col border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-black">
        {/* Imagen con overlay y efectos */}
        <div className="p-6 pb-0">
          <div className="relative rounded-2xl overflow-hidden group shadow-lg">
            <Image
              src="/UDB.jpg"
              width={400}
              height={52}
              alt="UDB"
            />
            {/* Overlay gradiente */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

            {/* Título sobre la imagen */}
            <div className="absolute bottom-4 left-4 right-4">
              <h3 className="text-white font-bold text-lg">Asistente virtual</h3>
            </div>
          </div>
        </div>

        {/* Texto centrado con fondo estilizado */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="relative">
            {/* Fondo decorativo */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-3xl blur-xl"></div>

            {/* Contenedor del texto con fondo */}
            <div className="relative bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-black p-8 rounded-3xl shadow-xl border border-gray-200/50 dark:border-gray-800/50 backdrop-blur-sm max-w-sm">

              {/* Texto principal */}
              <h2 className="text-2xl font-bold text-center mb-3 bg-gradient-to-r from-blue-600 to-yellow-600 dark:from-blue-400 dark:to-yellow-400 bg-clip-text text-transparent">
                Servicios Estudiantiles UDB
              </h2>

              <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed text-sm">
                Brindandote un espacio más cercano y accesible para conocer sobre nuestra institución.
              </p>

            </div>
          </div>
        </div>
      </aside>

      {/* Área principal con Chatbot */}
      <main className="flex-1 bg-gray-50 dark:bg-black">
        <Chatbot />
      </main>
    </div>
  );
}

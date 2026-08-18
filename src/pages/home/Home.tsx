import { Link } from 'react-router-dom';


export function Home() {
  return (
    <div className="pt-32 pb-20 min-h-screen flex flex-col justify-center">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-600 tracking-tight leading-tight">
            Inovando o Futuro Digital
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
            Construímos soluções tecnológicas inteligentes que aceleram a transformação da sua empresa. Precisão enterprise com a agilidade de uma startup moderna.
          </p>
          <div>
            <Link
              to="/about"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-3.5 rounded-xl shadow-lg transition-all"
            >
              Saiba Mais
            </Link>
          </div>
        </div>

        <div className="w-full flex justify-center">
          <img
            src="https://ik.imagekit.io/5vuiz7ql2/hero.jpg?updatedAt=1787061523716"
            alt="Futuristic city technology"
            className="rounded-2xl shadow-xl border border-slate-200 object-cover w-full h-95 md:h-105"
          />
        </div>

      </div>
    </div>
  );
}


export function About() {
  return (
    <div className="pt-32 pb-20 min-h-screen flex flex-col justify-center">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-600 tracking-tight">
            Nossa Missão
          </h1>
          <p className="text-slate-600 leading-relaxed text-base md:text-lg">
            Transformar o cenário empresarial através da tecnologia. Na TechNexus, acreditamos que a inovação não é apenas um diferencial, mas a espinha dorsal do progresso sustentável. Desenvolvemos soluções robustas, escaláveis e intuitivas que capacitam as organizações a atingirem seu potencial máximo na era digital.
          </p>
        </div>

        <div className="w-full flex justify-center">
          <img
            src="https://ik.imagekit.io/5vuiz7ql2/sobre.png?updatedAt=1787061528591"
            alt="Team working together"
            className="rounded-2xl shadow-xl border border-slate-200 object-cover w-full h-95 md:h-105"
          />
        </div>

      </div>
    </div>
  );
}
import { Link } from 'react-router-dom';
import logo from '../../../assets/logo_app_portafolio.png';

const AuthLayout = ({ title, subtitle, children, footer }) => {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-stone-100 via-stone-50 to-amber-50 px-4 py-10">
      
      <div className="absolute left-4 top-4 lg:left-8 lg:top-8">
        <Link 
          to="/" 
          className="group flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-stone-500 transition-colors hover:bg-stone-200/50 hover:text-amber-700"
        >
          <svg 
            className="h-4 w-4 transition-transform group-hover:-translate-x-1" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Volver al inicio
        </Link>
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] pt-8 lg:pt-0">
        <section className="hidden lg:block animate-fade-in-up">
          <div className="surface-panel-soft p-9">
            <span className="status-chip border-amber-200 bg-amber-100 text-amber-800">Sistema SGC</span>
            <h2 className="mb-3 mt-4 text-4xl font-black leading-tight text-stone-900">
              Gestion profesional para comunidades y condominios.
            </h2>
            <p className="m-0 text-base text-stone-600">
              Controla pagos, reservas, usuarios y operacion diaria desde una sola plataforma segura.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl border border-stone-200 bg-white p-3">
                <p className="m-0 text-xs font-semibold uppercase tracking-wide text-stone-500">Pagos</p>
                <p className="m-0 mt-1 font-bold text-stone-800">Validacion centralizada</p>
              </div>
              <div className="rounded-xl border border-stone-200 bg-white p-3">
                <p className="m-0 text-xs font-semibold uppercase tracking-wide text-stone-500">Reservas</p>
                <p className="m-0 mt-1 font-bold text-stone-800">Agenda y control de cupos</p>
              </div>
            </div>
          </div>
        </section>

        <div className="surface-panel w-full max-w-md justify-self-center p-8 animate-fade-in-up">
          <header className="mb-6 text-center">
            <div className="mb-2 flex justify-center">
              <img src={logo} alt="Logo SGC" className="max-h-20 w-auto" />
            </div>
            <h1 className="text-2xl font-extrabold text-stone-900">{title}</h1>
            {subtitle && <p className="mt-2 text-sm text-stone-600">{subtitle}</p>}
          </header>

          {children}

          {footer && <footer className="mt-6 text-center text-sm text-stone-600">{footer}</footer>}
        </div>
      </div>
    </div>
  )
}

export default AuthLayout;
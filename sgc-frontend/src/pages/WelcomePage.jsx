import { Link } from 'react-router-dom'
import { APP_ROUTES } from '@app/routes'
import backgroundImage from '../assets/condominio.jpg' 

const WelcomePage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-stone-50 font-sans text-stone-900 scroll-smooth">
      
      {/* --- NAVBAR PÚBLICO --- */}
      <header className="fixed top-0 z-50 w-full border-b border-stone-200 bg-white/90 shadow-sm backdrop-blur-md transition-all">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-600 text-xl font-black text-white shadow-md">
              SGC
            </div>
            <span className="hidden text-xl font-bold tracking-wide text-stone-800 sm:block">
              Sistema de Gestión
            </span>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <a 
              href="#credenciales" 
              className="hidden px-4 py-2 font-bold text-amber-700 transition-colors hover:text-amber-500 md:block"
            >
              Credenciales de Prueba
            </a>
            <Link 
              to={APP_ROUTES.login} 
              className="px-4 py-2 font-semibold text-stone-600 transition-colors hover:text-amber-600"
            >
              Iniciar Sesión
            </Link>
            <Link 
              to={APP_ROUTES.register} 
              className="rounded-lg bg-stone-900 px-4 py-2.5 font-bold text-white shadow-md transition-all hover:bg-stone-800 hover:shadow-lg sm:px-5"
            >
              Registrarse
            </Link>
          </div>
        </div>
      </header>

      {/* --- HERO SECTION --- */}
      <main className="mt-20 flex-1">
        <section className="relative flex min-h-[600px] w-full items-center justify-center overflow-hidden py-12 lg:py-0">
          <div className="absolute inset-0 z-0">
            <img src={backgroundImage} alt="Condominio" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-stone-950/95 via-stone-900/80 to-stone-900/60" />
          </div>

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
              
              <div className="max-w-2xl">
                <span className="mb-4 inline-block rounded-full border border-amber-500/30 bg-amber-500/20 px-3 py-1 text-sm font-bold tracking-wider text-amber-300">
                  PLATAFORMA INTEGRAL
                </span>
                <h1 className="mb-6 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
                  Gestión Inteligente para tu <span className="text-amber-500">Comunidad</span>
                </h1>
                <p className="mb-10 text-lg leading-relaxed text-stone-300 sm:text-xl">
                  Transparencia financiera, reserva de espacios comunes y comunicación directa con conserjería. Todo desde la palma de tu mano.
                </p>
                <div className="flex flex-col gap-4 sm:flex-row">
                  <Link 
                    to={APP_ROUTES.login} 
                    className="rounded-xl bg-amber-600 px-8 py-4 text-center text-lg font-bold text-white shadow-lg transition-all hover:-translate-y-1 hover:bg-amber-500 hover:shadow-amber-600/30"
                  >
                    Acceder a mi portal
                  </Link>
                </div>
              </div>

              <div className="mx-auto w-full max-w-md lg:ml-auto lg:mr-0 animate-fade-in-up">
                <div className="overflow-hidden rounded-2xl border border-stone-700/50 bg-stone-900/40 p-6 shadow-2xl backdrop-blur-md">
                  <div className="mb-5 flex items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-amber-500 bg-amber-700 text-2xl font-black text-white shadow-inner">
                      HO
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-white">Hugo Ojeda</h3>
                      <p className="text-sm font-semibold text-amber-500">Desarrollador Full-Stack</p>
                    </div>
                  </div>

                  <div className="mb-5">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-400">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
                      </span>
                      Disponible para traslado a trabajar en cualquier ciudad del pais.
                    </span>
                  </div>

                  <ul className="mb-6 space-y-3 text-sm text-stone-300">
                    <li className="flex items-center gap-3">
                      <svg className="h-5 w-5 shrink-0 text-stone-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                      </svg>
                      Analista Programador Computacional - Duoc UC
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="h-5 w-5 text-stone-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      hu.ojeda@duocuc.cl
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="h-5 w-5 text-stone-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      +569 3386 4038
                    </li>
                    <li className="flex items-center gap-3">
                      <svg className="h-5 w-5 shrink-0 text-stone-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>
                        Valparaíso, Chile 
                      </span>
                    </li>
                  </ul>

                  <div className="border-t border-stone-700/50 pt-4">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-stone-400">
                      Stack Tecnológico
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="rounded bg-stone-800/80 px-2.5 py-1 text-xs font-medium text-stone-300 border border-stone-700">JavaScript</span>
                      <span className="rounded bg-stone-800/80 px-2.5 py-1 text-xs font-medium text-stone-300 border border-stone-700">React</span>
                      <span className="rounded bg-stone-800/80 px-2.5 py-1 text-xs font-medium text-stone-300 border border-stone-700">Python</span>
                      <span className="rounded bg-stone-800/80 px-2.5 py-1 text-xs font-medium text-stone-300 border border-stone-700">Django</span>
                      <span className="rounded bg-stone-800/80 px-2.5 py-1 text-xs font-medium text-stone-300 border border-stone-700">SQL</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* --- FEATURES SECTION --- */}
        <section className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-3xl font-black text-stone-900">Todo lo que necesitas en un solo lugar</h2>
              <p className="mx-auto max-w-2xl text-lg text-stone-500">Moderniza la administración de tu edificio o condominio con herramientas diseñadas para facilitar la convivencia.</p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              <div className="group rounded-2xl border border-stone-200 bg-stone-50 p-8 transition-all hover:border-amber-400 hover:shadow-lg">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 transition-transform group-hover:scale-110">
                  <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <h3 className="mb-3 text-xl font-bold text-stone-800">Finanzas Claras</h3>
                <p className="leading-relaxed text-stone-600">Paga tus gastos comunes en línea, revisa tu historial de transacciones y accede a los comprobantes de forma inmediata.</p>
              </div>

              <div className="group rounded-2xl border border-stone-200 bg-stone-50 p-8 transition-all hover:border-amber-400 hover:shadow-lg">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-600 transition-transform group-hover:scale-110">
                  <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                </div>
                <h3 className="mb-3 text-xl font-bold text-stone-800">Reserva de Espacios</h3>
                <p className="leading-relaxed text-stone-600">Agenda el quincho, la piscina o la multi-cancha con un par de clics. Sujeto a validación automática de deudas.</p>
              </div>

              <div className="group rounded-2xl border border-stone-200 bg-stone-50 p-8 transition-all hover:border-amber-400 hover:shadow-lg">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-amber-100 text-amber-600 transition-transform group-hover:scale-110">
                  <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                </div>
                <h3 className="mb-3 text-xl font-bold text-stone-800">Seguridad y Control</h3>
                <p className="leading-relaxed text-stone-600">Conserjería digitalizada para un mejor registro de visitas, control de medidores y gestión de paquetería.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- DEMO CREDENTIALS SECTION --- */}
        <section id="credenciales" className="bg-stone-100 py-24 border-t border-stone-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            
            <div className="mb-12 text-center">
              <span className="mb-4 inline-block rounded-full bg-amber-200 px-4 py-1.5 text-xs font-bold tracking-widest text-amber-900 shadow-sm">
                MODO DEMO
              </span>
              <h2 className="mb-4 text-3xl font-black text-stone-900">Explora el Sistema</h2>
              <p className="mx-auto max-w-2xl text-lg text-stone-600">
                Conócenos, prueba las funcionalidades de cada rol utilizando las siguientes credenciales de acceso.
              </p>
              
              <div className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-6 py-3 shadow-md border border-stone-200">
                <span className="text-sm font-semibold text-stone-500">Contraseña universal:</span>
                <code className="rounded bg-stone-100 px-3 py-1 font-mono text-lg font-bold text-amber-700">SgcSecure2026!</code>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              
              {/* Card Superadmin */}
              <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
                <h3 className="mb-1 text-lg font-bold text-stone-900">Superadmin</h3>
                <p className="mb-4 text-sm text-stone-500">Acceso total, configuración de condominios y maestros.</p>
                <div className="rounded-lg bg-stone-50 p-3 border border-stone-100">
                  <span className="block text-xs font-semibold text-stone-400 mb-1">Email</span>
                  <span className="font-mono text-sm font-semibold text-stone-700 break-all">no disponible por seguridad</span>
                </div>
              </div>

              {/* Card Admin */}
              <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
                <h3 className="mb-1 text-lg font-bold text-stone-900">Administrador</h3>
                <p className="mb-4 text-sm text-stone-500">Gestión de unidades, residentes, finanzas y reportes.</p>
                <div className="rounded-lg bg-stone-50 p-3 border border-stone-100">
                  <span className="block text-xs font-semibold text-stone-400 mb-1">Email</span>
                  <span className="font-mono text-sm font-semibold text-stone-700 break-all">admin@sgc.cl</span>
                </div>
              </div>

              {/* Card Conserje */}
              <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
                <h3 className="mb-1 text-lg font-bold text-stone-900">Conserjería</h3>
                <p className="mb-4 text-sm text-stone-500">Control de acceso, medidores, visitas y paquetería.</p>
                <div className="rounded-lg bg-stone-50 p-3 border border-stone-100">
                  <span className="block text-xs font-semibold text-stone-400 mb-1">Email</span>
                  <span className="font-mono text-sm font-semibold text-stone-700 break-all">conserje@sgc.cl</span>
                </div>
              </div>

              {/* Card Residente */}
              <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm border-b-4 border-b-amber-500">
                <h3 className="mb-1 text-lg font-bold text-stone-900">Residente</h3>
                <p className="mb-4 text-sm text-stone-500">Vista de gastos comunes, reservas, pagos y perfil.</p>
                <div className="rounded-lg bg-stone-50 p-3 border border-stone-100">
                  <span className="block text-xs font-semibold text-stone-400 mb-1">Email (Prueba con 1, 2 o 3)</span>
                  <span className="font-mono text-sm font-semibold text-stone-700 break-all">residente1@sgc.cl</span>
                </div>
              </div>

            </div>
          </div>
        </section>

      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-stone-950 py-12 text-stone-400">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-amber-600 text-sm font-bold text-white">SGC</div>
              <span className="text-lg font-bold text-white">Sistema de Gestión</span>
            </div>
            <p className="text-sm">Modernizando la vida en comunidad mediante tecnología accesible y transparente.</p>
          </div>
          <div>
            <h4 className="mb-4 font-bold text-white">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#credenciales" className="transition-colors hover:text-amber-500">Credenciales Demo</a></li>
              <li><Link to={APP_ROUTES.login} className="transition-colors hover:text-amber-500">Iniciar Sesión</Link></li>
              <li><Link to={APP_ROUTES.register} className="transition-colors hover:text-amber-500">Crear Cuenta</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-bold text-white">Soporte Técnico</h4>
            <ul className="space-y-2 text-sm">
              <li>hu.ojeda@duocuc.cl</li>
              <li>+569 3386 4038</li>
              <li>Valparaíso, Chile</li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-7xl border-t border-stone-800 px-4 pt-8 text-center text-sm sm:px-6 lg:px-8">
          &copy; {new Date().getFullYear()} SGC. Proyecto de Título. Todos los derechos reservados.
        </div>
      </footer>
    </div>
  )
}

export default WelcomePage
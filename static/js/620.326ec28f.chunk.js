"use strict";(Array.isArray(globalThis.webpackChunkbiblioteca_kevin_aguilar_pfy2202)?globalThis.webpackChunkbiblioteca_kevin_aguilar_pfy2202:globalThis.webpackChunkbiblioteca_kevin_aguilar_pfy2202=[]).push([[620],{697(e,s,a){a.d(s,{A:()=>l});var r=a(7176),i=a(6723);const t={primary:"btn-primary",secondary:"btn-secondary",light:"btn-light"},o={sm:"btn-sm",lg:"btn-lg"};function l({variant:e="primary",size:s,to:a,className:l="",children:n,...c}){var d;const p=`btn ${t[e]} ${null!==(d=o[s])&&void 0!==d?d:""} ${l}`;return a?(0,i.jsx)(r.N_,{to:a,className:p,...c,children:n}):(0,i.jsx)("button",{type:"button",className:p,...c,children:n})}},8650(e,s,a){a.d(s,{A:()=>t});var r=a(697),i=a(6723);function t({titulo:e="No pudimos cargar la informaci\xf3n",error:s,onReintentar:a,children:t}){var o;return(0,i.jsxs)("div",{className:"flex min-h-[200px] flex-col items-center justify-center gap-3 rounded-lt border border-red-200 bg-red-50 p-8 text-center",role:"alert",children:[(0,i.jsx)("span",{className:"text-4xl","aria-hidden":"true",children:"\u26a0\ufe0f"}),(0,i.jsx)("p",{className:"font-display text-lg text-lt-madera",children:e}),s&&(0,i.jsx)("p",{className:"text-lt-rojo",children:null!==(o=s.message)&&void 0!==o?o:String(s)}),(0,i.jsxs)("div",{className:"mt-2 flex flex-wrap justify-center gap-2",children:[a&&(0,i.jsx)(r.A,{onClick:a,children:"Reintentar"}),t]})]})}},3278(e,s,a){var r=a(3284);const i=r.J1`
  fragment CamposPrestamo on Prestamo {
    id
    fechaPrestamo
    fechaDevolucion
    estado
    libro {
      isbn
      titulo
      autor
      genero
    }
  }
`,t=r.J1`
  query Resumen {
    resumen {
      totalLibros
      totalCopias
      copiasPrestadas
      copiasDisponibles
      totalUsuarios
      usuariosConPrestamos
    }
  }
`,o=r.J1`
  ${i}
  query Usuarios {
    usuarios {
      id
      nombre
      tipo
      totalActivos
      prestamos(soloActivos: true) {
        ...CamposPrestamo
      }
    }
  }
`,l=r.J1`
  ${i}
  query Usuario($id: ID!) {
    usuario(id: $id) {
      id
      nombre
      tipo
      email
      totalActivos
      prestamos {
        ...CamposPrestamo
      }
    }
  }
`,n=r.J1`
  query Libro($isbn: ID!) {
    libro(isbn: $isbn) {
      isbn
      titulo
      autor
      genero
      anio
      copias
      prestadas
      disponibles
      prestamosActivos {
        id
        fechaPrestamo
        fechaDevolucion
        usuario {
          id
          nombre
          tipo
        }
      }
    }
  }
`;a.d(s,["Fv",0,l,"Yx",0,o,"r6",0,n,"wT",0,t])},3620(e,s,a){a.r(s),a.d(s,{default:()=>x});var r=a(2483),i=a(9272),t=a(7176),o=a(5822),l=a(697),n=a(5690),c=a(8650),d=a(3278),p=a(7298),m=a(6723);const u={Novela:"\ud83d\udcd6","Fantas\xeda":"\ud83d\udc09","Ciencia ficci\xf3n":"\ud83d\ude80",Misterio:"\ud83d\udd75\ufe0f","Poes\xeda":"\ud83e\udeb6",Infantil:"\ud83e\uddf8"};function x(){const e=(0,i.wA)(),s=(0,t.Zp)(),{generos:a,estadoGeneros:x,errorGeneros:b}=(0,i.d4)(p.Hj),{data:h,loading:g,error:v,refetch:j}=(0,o.IT)(d.wT);(0,r.useEffect)(()=>{"inactivo"===x&&e((0,p.O2)())},[e,x]);const f=null===h||void 0===h?void 0:h.resumen,N=f?[{valor:f.totalLibros,texto:"t\xedtulos en la colecci\xf3n",id:"total-libros"},{valor:f.copiasPrestadas,texto:"copias prestadas",id:"copias-prestadas"},{valor:f.copiasDisponibles,texto:"copias disponibles",id:"copias-disponibles"},{valor:f.usuariosConPrestamos,texto:`de ${f.totalUsuarios} usuarios con pr\xe9stamos`,id:"usuarios-activos"}]:[];return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("section",{className:"bg-lt-hero py-12 text-white sm:py-16","aria-labelledby":"hero-titulo",children:(0,m.jsxs)("div",{className:"container-app grid items-center gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-12",children:[(0,m.jsxs)("div",{children:[(0,m.jsx)("p",{className:"mb-3 font-bold uppercase tracking-[0.2em] text-amber-200",children:"Biblioteca comunitaria"}),(0,m.jsx)("h1",{id:"hero-titulo",className:"mb-4 text-[clamp(2rem,5vw,3.2rem)] font-extrabold leading-[1.1] text-white",children:"Pr\xe9stamos y copias, siempre a la vista"}),(0,m.jsx)("p",{className:"mb-7 max-w-[52ch] text-lg text-amber-50/90",children:"Consulta qu\xe9 libros est\xe1n disponibles por g\xe9nero, cu\xe1ntas copias quedan y qui\xe9n tiene cada pr\xe9stamo."}),(0,m.jsxs)("div",{className:"flex flex-wrap gap-2",children:[(0,m.jsx)(l.A,{to:"/libros",size:"lg",className:"!bg-lt-ambar hover:!bg-amber-700",children:"Explorar libros"}),(0,m.jsx)(l.A,{to:"/usuarios",variant:"light",size:"lg",children:"Ver usuarios"})]})]}),(0,m.jsxs)("div",{"aria-live":"polite",children:[g&&(0,m.jsx)(n.A,{texto:"Cargando resumen\u2026"}),v&&(0,m.jsx)(c.A,{titulo:"No pudimos cargar el resumen",error:v,onReintentar:()=>j()}),f&&(0,m.jsx)("ul",{className:"grid grid-cols-2 gap-4","aria-label":"Resumen de la biblioteca",children:N.map(e=>(0,m.jsxs)("li",{className:"flex flex-col rounded-lt border border-white/20 bg-black/20 p-5",children:[(0,m.jsx)("strong",{className:"font-display text-3xl","data-testid":e.id,children:e.valor}),(0,m.jsx)("span",{className:"text-amber-50/90",children:e.texto})]},e.id))})]})]})}),(0,m.jsx)("section",{className:"section","aria-labelledby":"generos-titulo",children:(0,m.jsxs)("div",{className:"container-app",children:[(0,m.jsxs)("div",{className:"section-head",children:[(0,m.jsx)("h2",{id:"generos-titulo",children:"Explora por g\xe9nero"}),(0,m.jsx)("p",{children:"Elige un g\xe9nero para ver hasta 10 libros con sus copias y pr\xe9stamos."})]}),"cargando"===x&&(0,m.jsx)(n.A,{texto:"Cargando g\xe9neros\u2026"}),"error"===x&&(0,m.jsx)(c.A,{error:b,onReintentar:()=>e((0,p.O2)())}),"listo"===x&&(0,m.jsx)("ul",{className:"grid grid-cols-2 gap-4 md:grid-cols-3",children:a.map(({nombre:a,totalLibros:r})=>{var i;return(0,m.jsx)("li",{children:(0,m.jsxs)("button",{type:"button",onClick:()=>{return r=a,e((0,p.rC)(r)),void s("/libros");var r},className:"panel flex w-full items-center gap-4 text-left transition hover:-translate-y-0.5 hover:border-lt-ladrillo hover:shadow-libro",children:[(0,m.jsx)("span",{className:"text-4xl","aria-hidden":"true",children:null!==(i=u[a])&&void 0!==i?i:"\ud83d\udcda"}),(0,m.jsxs)("span",{children:[(0,m.jsx)("span",{className:"block font-display text-lg font-bold text-lt-madera",children:a}),(0,m.jsxs)("span",{className:"text-sm text-lt-suave",children:[r," t\xedtulos"]})]})]})},a)})})]})})]})}}}]);
//# sourceMappingURL=620.326ec28f.chunk.js.map
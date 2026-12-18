"use strict";(Array.isArray(globalThis.webpackChunkbiblioteca_kevin_aguilar_pfy2202)?globalThis.webpackChunkbiblioteca_kevin_aguilar_pfy2202:globalThis.webpackChunkbiblioteca_kevin_aguilar_pfy2202=[]).push([[212],{697(s,e,a){a.d(e,{A:()=>o});var i=a(7176),t=a(6723);const l={primary:"btn-primary",secondary:"btn-secondary",light:"btn-light"},r={sm:"btn-sm",lg:"btn-lg"};function o({variant:s="primary",size:e,to:a,className:o="",children:n,...d}){var c;const m=`btn ${l[s]} ${null!==(c=r[e])&&void 0!==c?c:""} ${o}`;return a?(0,t.jsx)(i.N_,{to:a,className:m,...d,children:n}):(0,t.jsx)("button",{type:"button",className:m,...d,children:n})}},6350(s,e,a){a.d(e,{A:()=>r,y:()=>l});var i=a(1886),t=a(6723);function l({disponibles:s}){return 0===s?(0,t.jsx)("span",{className:"tag tag-agotado",children:"Sin copias disponibles"}):1===s?(0,t.jsx)("span",{className:"tag tag-alerta",children:"\xdaltima copia"}):(0,t.jsx)("span",{className:"tag tag-ok",children:"Disponible"})}function r({prestadas:s,disponibles:e}){const a=s+e,l=Math.round(s/a*100);return(0,t.jsxs)("div",{children:[(0,t.jsx)("div",{className:"h-2.5 overflow-hidden rounded-full bg-green-200",role:"progressbar","aria-label":"Copias prestadas","aria-valuemin":0,"aria-valuemax":a,"aria-valuenow":s,children:(0,t.jsx)("div",{className:"h-full rounded-full bg-lt-ladrillo",style:{width:`${l}%`}})}),(0,t.jsxs)("dl",{className:"mt-2 grid grid-cols-2 gap-2 text-sm",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("dt",{className:"text-lt-suave",children:"Prestadas"}),(0,t.jsx)("dd",{className:"font-bold text-lt-ladrillo","data-testid":"copias-prestadas",children:s})]}),(0,t.jsxs)("div",{className:"text-right",children:[(0,t.jsx)("dt",{className:"text-lt-suave",children:"Disponibles"}),(0,t.jsx)("dd",{className:"font-bold text-lt-verde","data-testid":"copias-disponibles",children:e})]})]}),(0,t.jsx)("p",{className:"sr-only",children:`${(0,i.LS)(s,"copia prestada","copias prestadas")} de ${a}`})]})}},8650(s,e,a){a.d(e,{A:()=>l});var i=a(697),t=a(6723);function l({titulo:s="No pudimos cargar la informaci\xf3n",error:e,onReintentar:a,children:l}){var r;return(0,t.jsxs)("div",{className:"flex min-h-[200px] flex-col items-center justify-center gap-3 rounded-lt border border-red-200 bg-red-50 p-8 text-center",role:"alert",children:[(0,t.jsx)("span",{className:"text-4xl","aria-hidden":"true",children:"\u26a0\ufe0f"}),(0,t.jsx)("p",{className:"font-display text-lg text-lt-madera",children:s}),e&&(0,t.jsx)("p",{className:"text-lt-rojo",children:null!==(r=e.message)&&void 0!==r?r:String(e)}),(0,t.jsxs)("div",{className:"mt-2 flex flex-wrap justify-center gap-2",children:[a&&(0,t.jsx)(i.A,{onClick:a,children:"Reintentar"}),l]})]})}},3278(s,e,a){var i=a(3284);const t=i.J1`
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
`,l=i.J1`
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
`,r=i.J1`
  ${t}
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
`,o=i.J1`
  ${t}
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
`,n=i.J1`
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
`;a.d(e,["Fv",0,o,"Yx",0,r,"r6",0,n,"wT",0,l])},4212(s,e,a){a.r(e),a.d(e,{default:()=>x});var i=a(7176),t=a(5822),l=a(697),r=a(5690),o=a(8650),n=a(6350),d=a(3278),c=a(1886),m=a(6723);function x(){const{isbn:s}=(0,i.g)(),{data:e,loading:a,error:x,refetch:p}=(0,t.IT)(d.r6,{variables:{isbn:s}});let h;if(a)h=(0,m.jsx)(r.A,{texto:"Cargando libro\u2026"});else if(x)h=(0,m.jsx)(o.A,{error:x,onReintentar:()=>p()});else if(e.libro){const s=e.libro;h=(0,m.jsxs)(m.Fragment,{children:[(0,m.jsxs)("div",{className:"grid gap-6 lg:grid-cols-[1.4fr_1fr]",children:[(0,m.jsxs)("div",{className:"panel",children:[(0,m.jsx)("p",{className:"mb-1 text-sm font-bold uppercase tracking-[0.1em] text-lt-ambar",children:s.genero}),(0,m.jsx)("h1",{className:"mb-2 text-[clamp(1.7rem,3.5vw,2.4rem)]",children:s.titulo}),(0,m.jsxs)("dl",{className:"grid gap-x-6 gap-y-2 sm:grid-cols-2",children:[(0,m.jsxs)("div",{children:[(0,m.jsx)("dt",{className:"text-sm text-lt-suave",children:"Autor"}),(0,m.jsx)("dd",{className:"font-semibold",children:s.autor})]}),(0,m.jsxs)("div",{children:[(0,m.jsx)("dt",{className:"text-sm text-lt-suave",children:"ISBN"}),(0,m.jsx)("dd",{className:"font-mono font-semibold",children:s.isbn})]}),(0,m.jsxs)("div",{children:[(0,m.jsx)("dt",{className:"text-sm text-lt-suave",children:"A\xf1o"}),(0,m.jsx)("dd",{className:"font-semibold",children:s.anio})]}),(0,m.jsxs)("div",{children:[(0,m.jsx)("dt",{className:"text-sm text-lt-suave",children:"Copias totales"}),(0,m.jsx)("dd",{className:"font-semibold","data-testid":"copias-totales",children:s.copias})]})]})]}),(0,m.jsxs)("div",{className:"panel flex flex-col justify-center gap-3",children:[(0,m.jsxs)("div",{className:"flex items-center justify-between",children:[(0,m.jsx)("h2",{className:"text-lg",children:"Disponibilidad"}),(0,m.jsx)(n.y,{disponibles:s.disponibles})]}),(0,m.jsx)(n.A,{prestadas:s.prestadas,disponibles:s.disponibles})]})]}),(0,m.jsx)("h2",{className:"mb-3 mt-10 text-xl",children:"Usuarios con copias prestadas"}),0===s.prestamosActivos.length?(0,m.jsx)("p",{className:"panel text-lt-suave",children:"Todas las copias est\xe1n disponibles en la biblioteca."}):(0,m.jsx)("div",{className:"overflow-x-auto rounded-lt border border-lt-borde bg-white",children:(0,m.jsxs)("table",{className:"tabla",children:[(0,m.jsxs)("caption",{className:"sr-only",children:["Usuarios con copias prestadas de ",s.titulo]}),(0,m.jsx)("thead",{children:(0,m.jsxs)("tr",{children:[(0,m.jsx)("th",{scope:"col",children:"Usuario"}),(0,m.jsx)("th",{scope:"col",children:"Tipo"}),(0,m.jsx)("th",{scope:"col",children:"Fecha de pr\xe9stamo"}),(0,m.jsx)("th",{scope:"col",children:"Fecha de devoluci\xf3n"})]})}),(0,m.jsx)("tbody",{children:s.prestamosActivos.map(({id:s,usuario:e,fechaPrestamo:a,fechaDevolucion:t})=>(0,m.jsxs)("tr",{children:[(0,m.jsx)("td",{children:(0,m.jsx)(i.N_,{to:`/usuarios/${e.id}`,className:"enlace",children:e.nombre})}),(0,m.jsx)("td",{children:e.tipo}),(0,m.jsx)("td",{children:(0,c.tL)(a)}),(0,m.jsx)("td",{children:(0,c.tL)(t)})]},s))})]})})]})}else h=(0,m.jsx)(o.A,{titulo:"Libro no encontrado",error:`No existe un libro con ISBN ${s}.`,children:(0,m.jsx)(l.A,{to:"/libros",variant:"secondary",children:"Volver a libros"})});return(0,m.jsx)("section",{className:"section",children:(0,m.jsxs)("div",{className:"container-app",children:[(0,m.jsx)(i.N_,{to:"/libros",className:"enlace mb-5 inline-block",children:"\u2190 Volver a libros"}),h]})})}},1886(s,e,a){function i(s){if(!s)return"\u2014";const[e,a,i]=s.split("-");return`${i}-${a}-${e}`}a.d(e,{LS:()=>t,Yf:()=>l,tL:()=>i});const t=(s,e,a=`${e}s`)=>`${s} ${1===s?e:a}`,l=s=>s.split(" ").slice(0,2).map(s=>s[0]).join("").toUpperCase()}}]);
//# sourceMappingURL=212.d1c654eb.chunk.js.map
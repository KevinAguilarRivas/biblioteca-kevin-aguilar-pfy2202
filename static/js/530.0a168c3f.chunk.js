"use strict";(Array.isArray(globalThis.webpackChunkbiblioteca_kevin_aguilar_pfy2202)?globalThis.webpackChunkbiblioteca_kevin_aguilar_pfy2202:globalThis.webpackChunkbiblioteca_kevin_aguilar_pfy2202=[]).push([[530],{697(e,s,a){a.d(s,{A:()=>o});var r=a(7176),t=a(6723);const i={primary:"btn-primary",secondary:"btn-secondary",light:"btn-light"},l={sm:"btn-sm",lg:"btn-lg"};function o({variant:e="primary",size:s,to:a,className:o="",children:n,...c}){var d;const u=`btn ${i[e]} ${null!==(d=l[s])&&void 0!==d?d:""} ${o}`;return a?(0,t.jsx)(r.N_,{to:a,className:u,...c,children:n}):(0,t.jsx)("button",{type:"button",className:u,...c,children:n})}},8650(e,s,a){a.d(s,{A:()=>i});var r=a(697),t=a(6723);function i({titulo:e="No pudimos cargar la informaci\xf3n",error:s,onReintentar:a,children:i}){var l;return(0,t.jsxs)("div",{className:"flex min-h-[200px] flex-col items-center justify-center gap-3 rounded-lt border border-red-200 bg-red-50 p-8 text-center",role:"alert",children:[(0,t.jsx)("span",{className:"text-4xl","aria-hidden":"true",children:"\u26a0\ufe0f"}),(0,t.jsx)("p",{className:"font-display text-lg text-lt-madera",children:e}),s&&(0,t.jsx)("p",{className:"text-lt-rojo",children:null!==(l=s.message)&&void 0!==l?l:String(s)}),(0,t.jsxs)("div",{className:"mt-2 flex flex-wrap justify-center gap-2",children:[a&&(0,t.jsx)(r.A,{onClick:a,children:"Reintentar"}),i]})]})}},2173(e,s,a){a.d(s,{A:()=>t});var r=a(6723);function t({icono:e="\ud83d\udd0d",children:s}){return(0,r.jsxs)("div",{className:"flex min-h-[180px] flex-col items-center justify-center gap-4 rounded-lt border border-dashed border-lt-borde p-8 text-center text-lt-suave",children:[(0,r.jsx)("span",{className:"text-5xl","aria-hidden":"true",children:e}),s]})}},9631(e,s,a){a.d(s,{A:()=>t});var r=a(6723);function t({title:e,subtitle:s,children:a}){return(0,r.jsxs)("div",{className:"section-head flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("h1",{children:e}),s&&(0,r.jsx)("p",{children:s})]}),a&&(0,r.jsx)("div",{className:"flex flex-wrap gap-2",children:a})]})}},3278(e,s,a){var r=a(3284);const t=r.J1`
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
`,i=r.J1`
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
`,l=r.J1`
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
`,o=r.J1`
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
`;a.d(s,["Fv",0,o,"Yx",0,l,"r6",0,n,"wT",0,i])},530(e,s,a){a.r(s),a.d(s,{default:()=>x});var r=a(9272),t=a(5822),i=a(9631),l=a(7176),o=a(1886),n=a(6723);function c({usuario:e}){const{id:s,nombre:a,tipo:r,totalActivos:t,prestamos:i}=e;return(0,n.jsxs)("article",{className:"panel flex h-full flex-col gap-4","data-testid":"usuario-card",children:[(0,n.jsxs)("div",{className:"flex items-center gap-3",children:[(0,n.jsx)("span",{className:"grid h-12 w-12 shrink-0 place-items-center rounded-full bg-lt-ambar-claro font-display font-bold text-lt-madera","aria-hidden":"true",children:(0,o.Yf)(a)}),(0,n.jsxs)("div",{className:"min-w-0 flex-1",children:[(0,n.jsx)("h3",{className:"truncate text-lg",children:a}),(0,n.jsx)("p",{className:"text-sm text-lt-suave",children:r})]}),(0,n.jsx)("span",{className:"tag "+(t>0?"tag-alerta":"tag-neutro"),children:(0,o.LS)(t,"libro","libros")})]}),(0,n.jsx)("div",{className:"flex-1",children:0===i.length?(0,n.jsx)("p",{className:"text-sm text-lt-suave",children:"No tiene libros prestados actualmente."}):(0,n.jsx)("ul",{className:"grid gap-3","aria-label":`Libros prestados a ${a}`,children:i.map(({id:e,libro:s,fechaPrestamo:a,fechaDevolucion:r})=>(0,n.jsxs)("li",{className:"rounded-md bg-lt-papel px-3 py-2 text-sm",children:[(0,n.jsx)("p",{className:"font-semibold",children:s.titulo}),(0,n.jsxs)("p",{className:"text-lt-suave",children:[s.autor," \xb7 ",(0,n.jsxs)("span",{className:"whitespace-nowrap",children:["ISBN ",(0,n.jsx)("span",{className:"font-mono",children:s.isbn})]})]}),(0,n.jsxs)("p",{className:"mt-1",children:["Pr\xe9stamo: ",(0,n.jsx)("strong",{children:(0,o.tL)(a)})," \xb7 Devoluci\xf3n:"," ",(0,n.jsx)("strong",{children:(0,o.tL)(r)})]})]},e))})}),(0,n.jsx)(l.N_,{to:`/usuarios/${s}`,className:"btn btn-secondary btn-sm self-start","aria-label":`Ver historial de ${a}`,children:"Ver historial"})]})}var d=a(5690),u=a(8650),m=a(2173),p=a(3278),h=a(2723);function x(){const e=(0,r.wA)(),s=(0,r.d4)(h.DL),{data:a,loading:l,error:o,refetch:x}=(0,t.IT)(p.Yx);let b;if(l)b=(0,n.jsx)(d.A,{texto:"Cargando usuarios\u2026"});else if(o)b=(0,n.jsx)(u.A,{error:o,onReintentar:()=>x()});else{const r=(0,h.o9)(a.usuarios,s);b=(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)("p",{className:"mb-4 text-lt-suave","data-testid":"conteo-usuarios",children:["Mostrando ",r.length," de ",a.usuarios.length," usuarios"]}),0===r.length?(0,n.jsxs)(m.A,{children:[(0,n.jsx)("p",{children:"No hay usuarios que coincidan con los filtros."}),(0,n.jsx)("button",{type:"button",className:"btn btn-secondary",onClick:()=>e((0,h.e6)()),children:"Limpiar filtros"})]}):(0,n.jsx)("div",{className:"grid gap-5 md:grid-cols-2 lg:grid-cols-3",children:r.map(e=>(0,n.jsx)(c,{usuario:e},e.id))})]})}return(0,n.jsx)("section",{className:"section",children:(0,n.jsxs)("div",{className:"container-app",children:[(0,n.jsx)(i.A,{title:"Usuarios",subtitle:"Usuarios de la biblioteca y los libros que tienen en pr\xe9stamo."}),(0,n.jsxs)("div",{className:"panel mb-6 grid gap-4 md:grid-cols-[1fr_220px_auto] md:items-end",children:[(0,n.jsxs)("div",{children:[(0,n.jsx)("label",{htmlFor:"buscarUsuario",className:"form-label",children:"Buscar"}),(0,n.jsx)("input",{id:"buscarUsuario",type:"search",className:"form-input",placeholder:"Nombre del usuario o t\xedtulo del libro\u2026",value:s.busqueda,onChange:s=>e((0,h.v4)(s.target.value))})]}),(0,n.jsxs)("div",{children:[(0,n.jsx)("label",{htmlFor:"tipoUsuario",className:"form-label",children:"Tipo de usuario"}),(0,n.jsx)("select",{id:"tipoUsuario",className:"form-input",value:s.tipo,onChange:s=>e((0,h.pv)(s.target.value)),children:h.Dg.map(e=>(0,n.jsx)("option",{value:e,children:e},e))})]}),(0,n.jsxs)("label",{className:"flex cursor-pointer items-center gap-2 py-2 font-semibold",children:[(0,n.jsx)("input",{type:"checkbox",className:"h-4 w-4 accent-lt-ladrillo",checked:s.soloConPrestamos,onChange:()=>e((0,h.rl)())}),"Solo con pr\xe9stamos activos"]})]}),b]})})}},1886(e,s,a){function r(e){if(!e)return"\u2014";const[s,a,r]=e.split("-");return`${r}-${a}-${s}`}a.d(s,{LS:()=>t,Yf:()=>i,tL:()=>r});const t=(e,s,a=`${s}s`)=>`${e} ${1===e?s:a}`,i=e=>e.split(" ").slice(0,2).map(e=>e[0]).join("").toUpperCase()}}]);
//# sourceMappingURL=530.0a168c3f.chunk.js.map
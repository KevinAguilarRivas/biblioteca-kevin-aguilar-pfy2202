"use strict";(Array.isArray(globalThis.webpackChunkbiblioteca_kevin_aguilar_pfy2202)?globalThis.webpackChunkbiblioteca_kevin_aguilar_pfy2202:globalThis.webpackChunkbiblioteca_kevin_aguilar_pfy2202=[]).push([[85],{697(s,e,a){a.d(e,{A:()=>l});var t=a(7176),r=a(6723);const o={primary:"btn-primary",secondary:"btn-secondary",light:"btn-light"},i={sm:"btn-sm",lg:"btn-lg"};function l({variant:s="primary",size:e,to:a,className:l="",children:n,...c}){var d;const m=`btn ${o[s]} ${null!==(d=i[e])&&void 0!==d?d:""} ${l}`;return a?(0,r.jsx)(t.N_,{to:a,className:m,...c,children:n}):(0,r.jsx)("button",{type:"button",className:m,...c,children:n})}},8650(s,e,a){a.d(e,{A:()=>o});var t=a(697),r=a(6723);function o({titulo:s="No pudimos cargar la informaci\xf3n",error:e,onReintentar:a,children:o}){var i;return(0,r.jsxs)("div",{className:"flex min-h-[200px] flex-col items-center justify-center gap-3 rounded-lt border border-red-200 bg-red-50 p-8 text-center",role:"alert",children:[(0,r.jsx)("span",{className:"text-4xl","aria-hidden":"true",children:"\u26a0\ufe0f"}),(0,r.jsx)("p",{className:"font-display text-lg text-lt-madera",children:s}),e&&(0,r.jsx)("p",{className:"text-lt-rojo",children:null!==(i=e.message)&&void 0!==i?i:String(e)}),(0,r.jsxs)("div",{className:"mt-2 flex flex-wrap justify-center gap-2",children:[a&&(0,r.jsx)(t.A,{onClick:a,children:"Reintentar"}),o]})]})}},3278(s,e,a){var t=a(3284);const r=t.J1`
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
`,o=t.J1`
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
`,i=t.J1`
  ${r}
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
`,l=t.J1`
  ${r}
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
`,n=t.J1`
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
`;a.d(e,["Fv",0,l,"Yx",0,i,"r6",0,n,"wT",0,o])},7085(s,e,a){a.r(e),a.d(e,{default:()=>u});var t=a(7176),r=a(5822),o=a(697),i=a(5690),l=a(8650),n=a(1886),c=a(6723);function d({prestamos:s,mostrarEstado:e=!0,titulo:a="Pr\xe9stamos"}){return(0,c.jsx)("div",{className:"overflow-x-auto rounded-lt border border-lt-borde bg-white",children:(0,c.jsxs)("table",{className:"tabla",children:[(0,c.jsx)("caption",{className:"sr-only",children:a}),(0,c.jsx)("thead",{children:(0,c.jsxs)("tr",{children:[(0,c.jsx)("th",{scope:"col",children:"T\xedtulo"}),(0,c.jsx)("th",{scope:"col",children:"Autor"}),(0,c.jsx)("th",{scope:"col",children:"ISBN"}),(0,c.jsx)("th",{scope:"col",children:"Pr\xe9stamo"}),(0,c.jsx)("th",{scope:"col",children:"Devoluci\xf3n"}),e&&(0,c.jsx)("th",{scope:"col",children:"Estado"})]})}),(0,c.jsx)("tbody",{children:s.map(({id:s,libro:a,fechaPrestamo:r,fechaDevolucion:o,estado:i})=>(0,c.jsxs)("tr",{children:[(0,c.jsx)("td",{children:(0,c.jsx)(t.N_,{to:`/libros/${a.isbn}`,className:"enlace",children:a.titulo})}),(0,c.jsx)("td",{children:a.autor}),(0,c.jsx)("td",{className:"whitespace-nowrap font-mono",children:a.isbn}),(0,c.jsx)("td",{className:"whitespace-nowrap",children:(0,n.tL)(r)}),(0,c.jsx)("td",{className:"whitespace-nowrap",children:(0,n.tL)(o)}),e&&(0,c.jsx)("td",{children:(0,c.jsx)("span",{className:"tag "+("Devuelto"===i?"tag-neutro":"tag-alerta"),children:i})})]},s))})]})})}var m=a(3278);function u(){const{usuarioId:s}=(0,t.g)(),{data:e,loading:a,error:u,refetch:x}=(0,r.IT)(m.Fv,{variables:{id:s}});let h;if(a)h=(0,c.jsx)(i.A,{texto:"Cargando usuario\u2026"});else if(u)h=(0,c.jsx)(l.A,{error:u,onReintentar:()=>x()});else if(e.usuario){const{nombre:s,tipo:a,email:t,totalActivos:r,prestamos:o}=e.usuario;h=(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("div",{className:"panel mb-8 flex flex-col gap-4 sm:flex-row sm:items-center",children:[(0,c.jsx)("span",{className:"grid h-16 w-16 shrink-0 place-items-center rounded-full bg-lt-ambar-claro font-display text-2xl font-bold text-lt-madera","aria-hidden":"true",children:(0,n.Yf)(s)}),(0,c.jsxs)("div",{className:"flex-1",children:[(0,c.jsx)("h1",{className:"text-[clamp(1.6rem,3vw,2.2rem)]",children:s}),(0,c.jsxs)("p",{className:"text-lt-suave",children:[a," \xb7 ",t]})]}),(0,c.jsxs)("dl",{className:"flex gap-6",children:[(0,c.jsxs)("div",{className:"text-center",children:[(0,c.jsx)("dt",{className:"text-sm text-lt-suave",children:"Pr\xe9stamos activos"}),(0,c.jsx)("dd",{className:"font-display text-2xl font-bold text-lt-ladrillo","data-testid":"prestamos-activos",children:r})]}),(0,c.jsxs)("div",{className:"text-center",children:[(0,c.jsx)("dt",{className:"text-sm text-lt-suave",children:"Total de pr\xe9stamos"}),(0,c.jsx)("dd",{className:"font-display text-2xl font-bold","data-testid":"prestamos-totales",children:o.length})]})]})]}),(0,c.jsx)("h2",{className:"mb-3 text-xl",children:"Libros prestados"}),0===o.length?(0,c.jsx)("p",{className:"panel text-lt-suave",children:"Este usuario a\xfan no ha solicitado libros."}):(0,c.jsx)(d,{prestamos:o,titulo:`Pr\xe9stamos de ${s}`})]})}else h=(0,c.jsx)(l.A,{titulo:"Usuario no encontrado",error:`No existe el usuario "${s}".`,children:(0,c.jsx)(o.A,{to:"/usuarios",variant:"secondary",children:"Volver a usuarios"})});return(0,c.jsx)("section",{className:"section",children:(0,c.jsxs)("div",{className:"container-app",children:[(0,c.jsx)(t.N_,{to:"/usuarios",className:"enlace mb-5 inline-block",children:"\u2190 Volver a usuarios"}),h]})})}},1886(s,e,a){function t(s){if(!s)return"\u2014";const[e,a,t]=s.split("-");return`${t}-${a}-${e}`}a.d(e,{LS:()=>r,Yf:()=>o,tL:()=>t});const r=(s,e,a=`${e}s`)=>`${s} ${1===s?e:a}`,o=s=>s.split(" ").slice(0,2).map(s=>s[0]).join("").toUpperCase()}}]);
//# sourceMappingURL=85.778a6ce7.chunk.js.map
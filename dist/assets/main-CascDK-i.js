(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const l of i.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&s(l)}).observe(document,{childList:!0,subtree:!0});function a(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(n){if(n.ep)return;n.ep=!0;const i=a(n);fetch(n.href,i)}})();const S="schoolTaskList";function j(){const t=localStorage.getItem(S);let e=[],a=1;return t&&(e=JSON.parse(t),e.length>0&&(a=Math.max(...e.map(s=>s.id))+1)),{tasks:e,counter:a}}function f(t){localStorage.setItem(S,JSON.stringify(t))}function B(t,e,a){if(!t||!e||!a)return alert("¡Craftea todos los campos! (Completa todos los campos)"),!1;const s=new Date;s.setHours(0,0,0,0);const n=new Date(a);return n.setHours(0,0,0,0),n<s?(alert("La fecha de entrega no puede ser del pasado (¡Viaje en el tiempo no permitido!)"),!1):!0}function O(){const t=document.getElementById("dueDateInput");if(t){const e=new Date().toISOString().split("T")[0];t.min=e,t.value=e}}function x(t){const e=new Date(t);return isNaN(e.getTime())?"Fecha inválida":e.toLocaleDateString("es-ES",{day:"2-digit",month:"2-digit",year:"numeric"})}function m(){return{taskForm:document.getElementById("taskForm"),subjectInput:document.getElementById("subjectInput"),activityInput:document.getElementById("activityInput"),dueDateInput:document.getElementById("dueDateInput"),addTaskButton:document.getElementById("addTaskButton"),taskTableBody:document.getElementById("taskTableBody"),totalTasks:document.getElementById("totalTasks"),pendingTasks:document.getElementById("pendingTasks"),completedTasks:document.getElementById("completedTasks")}}function g(t){const e=t.length,a=t.filter(i=>i.completed).length,s=e-a,n=m();n.totalTasks&&(n.totalTasks.textContent=e),n.pendingTasks&&(n.pendingTasks.textContent=s),n.completedTasks&&(n.completedTasks.textContent=a)}function r(t,e){const a=m();if(a.taskTableBody){if(a.taskTableBody.innerHTML="",t.length===0){const s=document.createElement("tr");s.innerHTML=`
      <td colspan="6" class="empty-message">
        No hay tareas registradas. ¡Craftea tu primera tarea!
      </td>
    `,a.taskTableBody.appendChild(s);return}t.forEach(s=>{const n=N(s,e);a.taskTableBody.appendChild(n)})}}function N(t,e){const a=document.createElement("tr");t.completed&&a.classList.add("completed");const s=e===t.id;return a.innerHTML=`
    <td>${t.id}</td>
    <td class="${s?"editing":""}">
      ${s?`<input type="text" class="edit-input edit-subject" value="${t.subject}">`:t.subject}
    </td>
    <td class="${s?"editing":""}">
      ${s?`<input type="text" class="edit-input edit-activity" value="${t.activity}">`:t.activity}
    </td>
    <td class="${s?"editing":""}">
      ${s?`<input type="date" class="edit-input edit-dueDate" value="${t.dueDate}">`:x(t.dueDate)}
    </td>
    <td>
      <span class="${t.completed?"status-completed":"status-pending"}">
        ${t.completed?"Completada":"Pendiente"}
      </span>
    </td>
    <td>
      <div class="action-buttons">
        ${s?`<button class="action-button save-button" data-id="${t.id}">Guardar</button>
           <button class="action-button cancel-button" data-id="${t.id}">Cancelar</button>`:`<button class="action-button complete-button" data-id="${t.id}">
            ${t.completed?"Marcar Pendiente":"Completar"}
           </button>
           <button class="action-button edit-button" data-id="${t.id}">Modificar</button>
           <button class="action-button delete-button" data-id="${t.id}">Eliminar</button>`}
      </div>
    </td>
  `,a}function F(t,e){var y,b,v;const{addNewTask:a,toggleTaskStatus:s,enableTaskEditing:n,saveTaskChanges:i,cancelTaskEditing:l,deleteTask:w}=e;(y=t.addTaskButton)==null||y.addEventListener("click",()=>{const p=t.subjectInput.value,d=t.activityInput.value,u=t.dueDateInput.value;a(p,d,u)&&(C(),t.subjectInput.focus())}),(b=t.taskForm)==null||b.addEventListener("submit",p=>{var d;p.preventDefault(),(d=t.addTaskButton)==null||d.click()}),(v=t.taskTableBody)==null||v.addEventListener("click",p=>{var I,k,E;const d=p.target,u=parseInt(d.dataset.id);if(u)if(d.classList.contains("complete-button"))s(u);else if(d.classList.contains("edit-button"))n(u);else if(d.classList.contains("delete-button"))confirm("¿Estás seguro de que quieres eliminar esta tarea? (¡Cuidado, es irreversible!)")&&w(u);else if(d.classList.contains("save-button")){const T=d.closest("tr"),D=(I=T.querySelector(".edit-subject"))==null?void 0:I.value,h=(k=T.querySelector(".edit-activity"))==null?void 0:k.value,L=(E=T.querySelector(".edit-dueDate"))==null?void 0:E.value;D&&h&&L&&i(u,D,h,L)}else d.classList.contains("cancel-button")&&l()})}function C(){var a;const t=m();t.subjectInput&&(t.subjectInput.value=""),t.activityInput&&(t.activityInput.value="");const e=new Date().toISOString().split("T")[0];t.dueDateInput&&(t.dueDateInput.value=e,(a=t.subjectInput)==null||a.focus())}let o=[],$=1,c=null;function M(t,e,a){if(!B(t,e,a))return!1;const s={id:$++,subject:t.trim(),activity:e.trim(),dueDate:a,completed:!1,createdAt:new Date().toISOString()};return o.push(s),f(o),g(o),r(o,c),!0}function q(t){const e=o.findIndex(a=>a.id===t);e!==-1&&(o[e].completed=!o[e].completed,f(o),g(o),r(o,c))}function P(t){c=t,r(o,c)}function A(t,e,a,s){if(!B(e,a,s))return!1;const n=o.findIndex(i=>i.id===t);return n!==-1?(o[n].subject=e.trim(),o[n].activity=a.trim(),o[n].dueDate=s,f(o),c=null,r(o,c),!0):!1}function H(){c=null,r(o,c)}function R(t){o=o.filter(e=>e.id!==t),f(o),g(o),r(o,c)}function G(){const t=j();o=t.tasks,$=t.counter,O(),g(o),r(o,c),C();const e=m();F(e,{addNewTask:M,toggleTaskStatus:q,enableTaskEditing:P,saveTaskChanges:A,cancelTaskEditing:H,deleteTask:R})}document.addEventListener("DOMContentLoaded",G);

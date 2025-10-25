const todo=document.querySelector("#todo")
const doing=document.querySelector("#doing")
const done=document.querySelector("#done")
const trash=document.querySelector(".cus-trash")
let dragItem=null;
const items=document.querySelectorAll(".cus-item")
for(let i=0;i<items.length;i++){
    items[i].addEventListener("dragstart",(e) =>{
        e.target.style.opacity="50%";
        e.target.classList.add("drag-item")
        dragItem=e.target;
    })
       items[i].addEventListener("dragend",(e) =>{
        e.target.style.opacity="100%";
        e.target.classList.remove("drag-item ")
})
} 
todo.addEventListener("dragenter",()=>{
    todo.appendChild(dragItem);
})
doing.addEventListener("dragenter",()=>{
    doing.appendChild(dragItem);
})
done.addEventListener("dragenter",()=>{
    done.appendChild(dragItem);
})
todo.addEventListener("dragleave",()=>{
    todo.appendChild(dragItem);
})
doing.addEventListener("dragleave",()=>{
    doing.appendChild(dragItem);
})
done.addEventListener("dragleave",()=>{
    done.appendChild(dragItem);
})

trash.addEventListener("dragenter",()=>{
    dragItem.style.display="none";
})
trash.addEventListener("dragleave",()=>{
    dragItem.style.display="block";
})
trash.addEventListener("dragover",(e)=>{
    e.preventDefault()
})
trash.addEventListener("drop",()=>{
    var result=window.confirm("are you sure?")
    if(result){
dragItem.remove()
    }
    else{
        dragItem.style.display="block";
    }
    
})

function add_drag(product){
  product.addEventListener("dragstart",(e)=>{
    e.target.style.opacity="50%"
    e.target.classList.add("drag-item")
    dragItem=e.target
  })
  product.addEventListener("dragend",(e)=>{
    e.target.style.opacity="100%"
    e.target.classList.remove("drag-item ")
  })
}

const addproduct=document.getElementById("addProduct")
const newproduct=document.getElementById("newProduct")

if(addproduct && newproduct){
  addproduct.addEventListener("submit",(e)=>{
    e.preventDefault()
   const txt = newproduct.value.trim();
if (txt === "") {
  return;
}
    const d=document.createElement("div")
    d.className="cus-item"
    d.draggable=true
    d.innerHTML=`<p>${txt}</p>`

    add_drag(d)         
    todo.appendChild(d)    

    newtext.value=""
    newtext.focus()
  })
}
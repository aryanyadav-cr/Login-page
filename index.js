const form = document.getElementById('form');
const formContent = document.getElementById('formcontent');

form.addEventListener('mouseenter',()=>{
    form.classList.remove('h-32');
    form.classList.add('h-96');
    formContent.classList.remove('opacity-0','pointer-events-none');
    formContent.classList.add('opacity-100','pointer-events-auto');
});
form.addEventListener('mouseleave',()=>{
    form.classList.remove('h-96');
    form.classList.add('h-32');
    formContent.classList.remove('opacity-100','pointer-events-auto');
    formContent.classList.add('opacity-0','pointer-events-none');
}

);

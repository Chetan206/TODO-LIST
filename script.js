const todolist = [];
randorTodoList();

function randorTodoList() {
   let totolistHTMl = '';
   for (let i = 0; i < todolist.length; i++) {
      const todo = todolist[i];
      const html = `<span id="span"> ${todo} 
         <button onclick="todolist.splice(${i},1);randorTodoList();">DELETE</button> 
      </span><br>`;
      totolistHTMl += html;
   }

   document.querySelector('.output').innerHTML = totolistHTMl;
}

   function myFunction() {
      const inputtaker = document.querySelector('.input-box');
      const inputTakerValue = inputtaker.value;
      const dateTaker = document.querySelector('#date');
      const dateTakerValue = dateTaker.value;
      if (inputTakerValue && dateTakerValue) {
         todolist.push(`${inputTakerValue} - ${dateTakerValue}`);
   }
   inputtaker.value = '';
   dateTaker.value = '';
   randorTodoList();
}

let laptop =0;
let mobile=0;
let watch =0;
let television=0;
let total = 0;
function Addtocart(id){
  if(id==1){
    laptop++;
    total=total+30000;
  }
  else if(id==2){
    mobile++;
    total = total+7000;
  }
  else if(id==3){
    watch++;
    total=total+1700;
  }
  else if(id==4){
    television++;
    total = total+25000;
  }
  cartdetail();
}

function plus(id){
  Addtocart(id);
}

function minus(id){
  if(id==1 && laptop>0){
    laptop--;
    total =  total-30000;
  }
  else if(id==2 && mobile>0){
    mobile--;
    total =  total-7000;
  }
  else if(id==3 && watch>0){
    watch--;
    total =  total-1700;
  }
  else if(id==4 && television>0){
    television--;
    total =  total-25000;
  }
  cartdetail();
}
function remove(id){
  if (id == 1 && laptop > 0) {
      total = total - (laptop * 30000);
      laptop = 0;
    }
   else if (id == 2 && mobile > 0){
      total = total - (mobile * 7000);
      mobile = 0;
    }
   else if (id == 3 && watch > 0) {
      total = total - (watch * 1700);
      watch = 0;
    }
  else if (id == 4 && television > 0) {
      total = total - (television * 25000);
      television = 0;
    }
    cartdetail();
  }
function cartdetail(){
  let data = " ";
  for(let i=1; i<=4;i++){
    if(i==1 && laptop>0){
      data = data+"laptop X" + laptop + " = "+(laptop*30000)+
       " <button onclick='plus(1)'><pre>  +  </pre></button> "+
       " <button onclick='minus(1)'><pre>  -  </pre></button> " +
       " <button onclick='remove(1)'><pre> Remove </pre></button> <br> " ;
    }
    else if(i==2 && mobile>0){
      data = data+"mobile X" + mobile + " = "+(mobile*7000)+
       " <button onclick='plus(2)'><pre>  +  </pre></button> "+
       " <button onclick='minus(2)'><pre> -  </pre></button> " +
       " <button onclick='remove(2)'><pre> Remove  </pre></button> <br>" ;
  }
  else if(i==3 && watch>0){
      data = data+"watch X" + watch + " = "+(watch*1700)+
       " <button onclick='plus(3)'><pre>  +  </pre></button> "+
       " <button onclick='minus(3)'><pre> -  </pre></button> " +
       " <button onclick='remove(3)'><pre> Remove </pre></button> <br>" ;
  }
  else if(i==4 && television>0){
      data = data+"laptop X" + television + " = "+(television*25000)+
       " <button onclick='plus(4)'><pre>  +  </pre></button> "+
       " <button onclick='minus(4)'><pre> -  </pre></button> " +
       " <button onclick='remove(4)'><pre> Remove  </pre></button> <br>" ;
  }
}
document.getElementById("items").innerHTML=data;
document.getElementById("total").textContent ="total : " +total;
}
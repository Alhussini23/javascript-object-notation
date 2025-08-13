// نحصل على كل حقول الإدخال
let classesToadd = document.querySelectorAll("input");


// الاستماع لحقل الإدخال الأول لإضافة عناصر
classesToadd[0].addEventListener("input",function(){
    clearTimeout(decodeURIComponent)
    // دالة لتنفيذ أمر عند التوقف عن الكتابة
    decodeURIComponent = setTimeout(function(){
        
        let textspen = classesToadd[0].value;
        if (textspen !== ""){
            let div = document.querySelector(".classes-list div");
            let createlmentSpen = document.createElement("span");
            createlmentSpen.textContent = textspen;
            document.body.appendChild(createlmentSpen)
            div.append(createlmentSpen);

            // ونمسح النص من حقل الإدخال
            classesToadd[0].value = ""
        }

     // ننتظر 1 ثانية بعد التوقف عن الكتابة
    },1000)
})
// الاستماع لحقل الإدخال الثاني لإزالة عناصر
classesToadd[1].addEventListener("input",function(){
    clearTimeout(decodeURIComponent)
    decodeURIComponent = setTimeout(function(){
        let arreyspan = document.querySelectorAll(".assign .classes-list div span")
        
        // نبحث عن عنصر يطابق النص ونزيله.
        for(let i=0; i<arreyspan.length; i++){
            let textspen1 = arreyspan[i].textContent;
            let textspen2 = classesToadd[1].value;
            if (textspen1 === textspen2){
                arreyspan[i].remove();
                // ونمسح النص من حقل الإدخال
                classesToadd[1].value = "";
            }
            else{
                classesToadd[1].value = "";
            }
        }


    },1000)
})
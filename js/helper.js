import {  
    homeIcon, 
    jobIcon, 
    goToIcon, 
    parkIcon 
} from "./constant.js";




// * Biz normalde index html'deki option bölümüne giderek istediğimiz option bölümünün ismini değiştirebilirdik fakat burada farklı bir yöntemle yaptık, helper.js diye bir js dosyası açıp,getstatus diye bir değişkene bir fonksiyon atadık ve içerisine switch-case'ler ekledik, bu ve bu fonksiyona döndürmesi için status parametresini verdik, birinci case'imiz goto, eğer form'da goto girilirse, Ziyaret olarak döndür dedik ve bu getStatus'u export edip, main.js'de dinamil bölümde ${getStatus(note.status)} şeklinde kullandık, note.status formda girilen elemanı verir bu goto ise ekrana Ziyaret veririz, diğerleri de aşağıdaki gibidir, park girilirse forma Park, home girilirse Ev, job girilirse İş, farklı bir şey durumunu ise default için yaptık eğer default durum olursa tanımsız durum ekrana verilir.

// * Note içerisindeki status değerini istenilen formata dönüştüren fonksiyon

const getStatus=(status)=>{

    switch(status){

        case "goto":

        return "Ziyaret";


        case "park":

        return "Park";


        case "home":

        return "Ev";


        case "job":

        return "İş";

        
        
        
        default:

        return "Tanımsız Durum";


    }


};

// * Note status'üne göre renderlanacak icona karar veren fonksiyon

const getNoteIcon =(status)=>{

switch(status){

        case "goto":

        return goToIcon;


        case "park":

        return parkIcon;


        case "home":

        return homeIcon;


        case "job":

        return jobIcon;

        
        
        
        default:

        return null;


    }





};

export {getStatus,getNoteIcon};
import { personIcon } from "./constant.js";
import { getNoteIcon, getStatus } from "./helper.js";
import elements from "./ui.js";



// * window objesi kullanıcının açmış olduğu tarayıcı sekmesine karşılık gelir.Bu obje içerisinde birçok özellik tutar (alert,cookies,close,localstorage,...).Bu obje içerisinde navigator adında bir obje bulunur.Bu obje ise kullanıcının açmış olduğu tarayıcı sekmesi ile ilgili önemli veriler tutar (loacation,languages,gpu,bluetooth,storage).Bu kısımda karşımıza geoLocation adında bir obje çıkar.Bu obje içerisindeki  clearWatch,getCurrentPosition,watchPosition metotları ile kullanıcının konumu ile alakalı işlemler yapmamızı sağlar.Kulllanıcının anlık konumunu almaya yarayan getCurrentPosition metodu bizden iki adet call-back function ister.Bunlar sırasıyla success ve error durumları içindir.Bizde bu projede eğer success ise kullanıcının konumunda uygulamayı başlatacağız ama error kısmında ise uygulamayı varsayılan konumda başlatacağız.


// * Global Variables

// ? Aşağıda eriştiğimiz cooordinat değerlerini scope'u dışında kullanabilmek global scope'a almak için aşağıda const clickedCoords, yani ulaşmak istediğimiz değişkenin adını yazdık, fakat hata verdi, çünkü aşağıda coordinatlara eriştiğimiz noktada da const clickedCoords yazmakta, hatadan kurtulmak için aşağıdaki function scope içerisindeki clickedCoords önündeki anahtarı const'u sildik ve yine hata aldık bunun nedeni ise hemen aşağıdaki elemana const verirsek değiştiremeyiz, ondan aşağıyı da let'e çevirdik. Const'da bir değişken atamamız için o an atamalıyız, sonra ekleme çıkarma değiştirme yapamayız. Artık let ile beraber clickedCoords değişkenimizi global scope'a taşımız olduk.

let clickedCoords;

let notes = JSON.parse(localStorage.getItem("notes")) || [];

let layer;

var map;

console.log(notes);




window.navigator.geolocation.getCurrentPosition(
    
    (e)=>{

        // * Eğer kullanıcı konum bilgisini paylaşırsa uygulamayı bu konumda başlat

        // * Aşağıda loadMap isimli bir harita oluşturan fonksiyon yazdık ve burada kullanıcıdan konum izni alındığında, onay veyahut red ise de çalıştırırız aşağıda olduğu gibi onay ve red bölümüne de loadMap() çalıştırı verdik, evet dolayı da aşağıda da yani red durumunda da çalıştır konumu vermek için loadMap()'i verdik. Burada sorulan soru kullanıcının konumu ile ilgilidir. Bizim kullanıcının konum verilerine erişmemiz için ilk önce onay cevabı almamız lazım,sayfanın yukarısından bir popup açılır ve soru sorar, onay veririz ve onay aldığımız bu bölümde console'a bakarız, console.log(e) ile, bu bölümde koordinatlarımıza ulaşırız ve bu kordinatları loadMap içerisindeki haritada kullanarak onay verilen konuma ait bölgenin haritalarına ulaşırız. console.log(e) yaptığımızda ve onay durumunda bize konum verir bunlar event (e) içerisindeki cordinat bölümünde yani coords bölümünde bulunur, e.coords dediğimizde bunları görürüz. bu iki kordinattan biri latitude, diğeri longitude'dur bunları console'da console.log([e.coords.latitude,e.coords.longitude]); şeklinde görürüz. Bu ulaştığımız konumları aşağıda loadMap'te kullanacağız. İlk önce bunu loadMap içerisine yazarız aşağıdaki gibi sonra da bunu aşağıda loadMap içerisine currentPosition yazarak ve kordinat bölümüne de currentPosition'u ekleyerek görürüz.

      console.log([e.coords.latitude,e.coords.longitude]);
      

  loadMap([e.coords.latitude,e.coords.longitude],"Mevcut Konum");

    },
    
    
    (e)=>{

        // *Eğer konum bilgisini paylaşmazsa uygulamayı varsayılan konumda başlat(varsayılan konum Anıtkabir)

        // * Anıtkabir'e google haritalardan ulaştık ve kordinatlarını aldık, bu bölüm kulanıcının açılan popup'da izin vermeme bölümü, eğer kullanıcı izin vermezse, Anıtkabirin kordinatlarını kullansın diye aağıdaki loadMap'e yapıştırdık. loadMap([39.925725238234435, 32.83794384993286]); şu şekilde.

       loadMap([39.925725238234435, 32.83794384993286],"Varsayılan Konum");
    }

);







// ! Harita oluşturan fonksiyon

// * leaflet sitesinden aldığımız icon kodları bunu buraya yapıştırıp, aşağıdaki fonksiyonda kullandık, icon:myIcon şeklinde. Sonra bu bölümü yorum satırına aldık ve constant.js 'de oluşturduğumuz personIcon'ı kullandık

// const myIcon = L.icon({
//     iconUrl: '../images/person.png',
//     iconSize: [50,50],
    
// });

function loadMap(currentPosition,message){
   

// * Haritanın Kapsayıcısın Kurulumu ve default zoom çubuğunu iptal et

// ? En aşağıda fly buttonu özelliği eklerken map'i kullanmak zorundayız fakat hata verir, çünkü map aşağıda var map ile kullanılsa bile bir function scope içerisinde, ondan dolayu map değişkenini en yukarıya global scope taşır burada ise aşağıda olduğu gibi değer atarız. var map'i en yukarıya global scope taşırız, aşağıda da var'ı sileriz. Aşağısı artık şu şekildedir; map = L.map('map',{zoomControl:false}).setView(currentPosition, 1000);

map = L.map('map',{zoomControl:false}).setView(currentPosition, 10);


// ? Yukarıdaki karita kapsayıcısı ve harita content bölümü Leaflet kütüphanesinde tarif edildiği gibi uygulandı. var map = L.map('map').setView([51.505, -0.09], 13); bu bölüm içerisindeki 51.505, -0.09 değerleri koordinatlardır. 26-42 yaparak Türkiye'yi bulabliriz misal, bu koordinatlar istenilen şekilde ayarlanabilir. Biz yukarıda kordinata currentPositon kordinatlarını atadık

// ? setView([51.505, -0.09], 13); içerisindeki 13 değeri ise zoom değeridir. Yakınlaştırıp uzaklaştırabiliriz.

// ? Yukarıdaki ekentiler leaflet sitesinden alınmıştır. Dökümanları okumalıyız.



// * Harita Content Kurulumu

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);




// * Haritanın zoom çubuğunun konumunu ayarla

// ? Bu bölümü de leaflet sitesinden aldık, bu haritanın sağ altında bulunan uzaklaştır yakınlaştır, yani zoom ayarıdır-artı eksi ifadeleriyle gösterilen- aşağıdaki siteden aldığımız L.control.zoom({position:"bottomright"}).addTo(map);koduyla onu sağ alt köşeye eklemiş olduk normalde default olarak sol üstte olan bu bölümü sağ alta aldık yukarıdaki kodla. Yukarıdaki haritanın kapsayıcısını kurulumu bölümündeki kodda "map"'in yanındaki bölüme zoomControl:false yaparak zoom çubuğu default ayarlarını da iptal edebiliyoruz ;var map = L.map('map',{zoomControl:false}).setView(currentPosition, 1000); burada olduğu gibi.

L.control.zoom({position:"bottomright"}).addTo(map);





// * Kullanıcının başlangıç konumuna bir marker ekle


// * Bu marker kodunu da leafmet sitesinden aldık, L.marker([51.5, -0.09]).addTo(map);, bu aldığımız kodun içerisindeki koordinat değerlerini currentPosition yapacağız, bizim başlangıç konumumuz currentPosition değeridir, bu konuma marker ekleyeceğiz ve bu da = L.marker(currentPosition).addTo(map); ile sağlanır. Bu arada bu varsayılan icondur. İconu aşağıda özelleştirdik bunu da leaflet sitesinde icon bölümünden aldık ve currentPosition'un yanına virgül koyarak ekledik.Yukarıda fonksiyon dışında  myIcon değişkeni şeklinde leaflet'ten aldığımız ıcon codu kullandık fakat sonra constant.js de bütün imagelere benzer yapı yazıp, yukarıdaki myIcon'u yorum satırına alığ, constant.js'deki personIcon'u kullandık, import ettik

// * Leaflet sitesinde yine eklediğimiz iconun üzerine tıklandığında popup ekleme metodu L.marker(currentPosition,{icon:personIcon}).addTo(map); sonuna .bindPopup eklemekle sağlandığı söylenmeiş aşağıdaki koda .bindPopup ekleriz,L.marker(currentPosition,{icon:personIcon}).addTo(map).bindPopup(""); şeklinde ve biz bu bindPopup("") içerisine ne yazarsak ekranda icona tıkladığımızda onu görürüz. L.marker(currentPosition,{icon:personIcon}).addTo(map).bindPopup("Selam"); misal yanda yazdığımız gibi selam, böyle yaparsak tıklandığında selam görürüz. Burada varsayılan ve mevcut konum yazmasını istiyorsak, yukarıda fonksiyon içerisindeki bu bölümlere mesaj ekleriz yukarıda olduğu gibi; loadMap([e.coords.latitude,e.coords.longitude],"Mevcut Konum"); ve   loadMap([39.925725238234435, 32.83794384993286],"Varsayılan Konum"); de olduğu gibi, bunları ekler function'a bir message parametresi atar ve bunu da aşağıdaki L.marker bölümünün bindPopup'ına ekleriz.


L.marker(currentPosition,{icon:personIcon}
   ).addTo(map).bindPopup(message);





    //  * Harita üzerine bir layer katmanı ekle

    // ? Aşağıda aslında let layer diyerek layer'ın değişken atamasını yapmıştık, fakat biz buna başka yerlerde de erişmek istediğimizden, çünkü aşağıda bir yerde bu layer'a marker ekleyecek fonksiyonu yazdık, bizim bu layer değişken atamasını globalde yapmamız lazım, bu global işini yukarıdaki global variables bölümünde yaptık, yukarıda let layer; deriz aşağıda da göründüğü gibi  layer= L.layerGroup().addTo(map); ifadesiyle yukarıda globalde belirlediğimiz layer değişkenine değer atarız. Bizim bunu yapmamızın sebebi şudur biz bu layer'a hem yukarıdaki loadMap() fonksiyonunda harita yüklenirken, hem de  markerları renderladığımız noktada erişiriz.

    layer= L.layerGroup().addTo(map);

      





    // * Harita üzerindeki tıklanma olayını izle

    // * Burada yine leaflet sitesindeki komutlardan yararlandık, bize map.on() adında bir fonksiyon yazıp içerisine "click" olayını izleme komutu vermemizi istedi.-Bu bölümden itibaren aşağıdaki onMapClick fonksiyonuna atayıp map.on içerisinde çalıştırdık- sonra fonksiyona event "e" parametresi atayıp, consolda e.latlng yazıp baktık, lat latitude, lng ise longitude değeridir. tıklanan konumun bu değerlerini console'da görürüz bu şekilde. Biz console'u yorum satırına alıp. const anahtarına değişken atayıp bu konumları alır değişkene atarız.

   map.on("click",onMapClick);




    //  * Notları render et

    renderNotes();


    // * Markerları render et


    renderMarkers();

}




 // ! Harita üzerindeki tıklanma olayı gerçekleşine çalışacak fonksiyon

function onMapClick(e){

    // * Harita üzerinde tıklanan yerin koordinatını clickedCoord adındaki global scope'a sahip elemana aktar.

       clickedCoords = [e.latlng.lat,e.latlng.lng];

         //* Aside kısmını ekleme moduna geçir

         elements.aside.classList.add("add");

       
    
}


// ! CancelBtn'e tıklayınca aside kısmını eski haline çeviren fonksiyon

elements.cancelBtn.addEventListener("click",()=>{
 elements.aside.classList.remove("add");

});



// ! Form gönderildiğinde çalışacak fonksiyon

elements.form.addEventListener("submit",(e)=>{

    // * Sayfa yenilenmesini engelle

    e.preventDefault();

    // * Form içerisindeki değerlere eriş

   const title = e.target[0].value;
   const date = e.target[1].value;
   const status = e.target[2].value;

    // * Bir note objesi oluştur

    // ? Eğer tutmak istediğimiz verinin adeti çoksa en kullanışlı yol bu verileri obje şeklinde tutmaktır.

    const newNote = {

        // * id,title,date,status,coords

        // * Bu bölümde yukarıda yazılan verileri alacağız. Uniqe bir id değeri için new date ile güncel saati dönüp, getTime() ile de 1970'den bugüne geçen zamanı mili sn olarak alıyorduk bu bizim unique id'miz oluyordu. Title içinse yukarıda aynı scope içerisinde title değerini bulduk, aynı scope'da olduğumuzdan js'in güncel metodu bizden title:title yazmamızı istemez, direk title yazarız.bu date ve status için de geçerlidir. Fakat coords için geçerli değildir. ama coords:clickedCoords'da yapamayız çünkü scope'unun dışında çalışmaz peki biz bu clickedCoord değerini nasıl kullanacağız. Yukarıda clickedCoord değişkenini globale taşıdık let anahtarı ile en üstte, artık kullanabiliriz.

        id:new Date().getTime(),
        title,
        date,
        status,
        coords:clickedCoords,


    };

    // * Note objesini note dizisine ekle

    // * Ekran yenilendiğinde note objesini kaybetmemek için localstorage kaydetmeliyiz. Localstorage'a kaydederken,localstorage bizden bir key bir de value değeri ister fakat hem key hem de value değeri string formatında olmalıdır bundan dolayı Json.stringify ile formatını değiştiririz. 

    // *yaptığımız değişiklik sonrası yukarıdaki başlığı localstorage'a kaydet değil de diziye ekle diye değiştirdik. bir diziye bir eleman push ile eklenir
    notes.push(newNote);

    // * Localstorage'ı güncelle

    // ? Yeni form verisini push ile notes dizisine ekledikten sonra localStorage'ı güncelledik

    localStorage.setItem("notes",JSON.stringify(notes));

    // * Artık localstorage'a ekledik, eğer bundan sonra formu sıfırlamazsak ve formu gönderirsek aynı contente tekrardan sahip olmuş oluruz.Bundan dolayı formu sıfırlamalıyız. Biz aslında formu resetlerken aşağıya title.value="", date.value="", status.value="", yapabiliriz, ve bu şekilde aşağıda resetlemek istediklerimiz böyle yazarak sıfırlayabiliriz. Ama bu uzun bir yol olur ve bunun kısa bir yolu var.Bu da form.reset'tir fakat böyle olmaz çünkü biz forma e.target ile erişiriz. ondan dolayı kısaca e.target.reset() yaparak formu kısa yoldan sıfırlarız.

    // * Formu Resetle

    e.target.reset();

    // ? Fakat biz bunu yaptığımızda her yeni formda yeni bir content yükler ve eskisini silmiş oluruz, ama biz eski form verilerinin de kalmasını istiyoruz. Bundan dolayı en yukarıdaki global scope bölümüne gidip let notes = JSON.parse(localStorage.getItem("notes")) || []; şeklinde bir kod yazdık, bu kodun amacı bizim oluşturduğumuz formu alması ve dolu ise notes değişkenine ataması değilse boş dizi atamasıdır. global scope'da yapmamızın nedeni globalde kullanmak istememiz, let kullanmamızın nedeni her yeni formda yeni bir veriyi değişkene ekleyebilme isteğimizdir. Bu şekilde formu resetlemeden notes değişkenine atamış ve korumuz olmuş, sonra resetleyip yeni veriler için girilebilir hale getimiş olup, eski form verilerini de saklamış olduk. Bu arada Json.parse dememizin nedeni koruma istediğimiz eski veriyi js'deki değişkene atayacağımız ve localstorage'dan çekilen veri string objesi olduğundan js objesine çevirme isteğimizden kaynaklanmıştır. Yukarıda oluşturduğumuz değişkene yeni formu az yukarıda localstorage'ı güncellenin altında pushladık. sonrada hemen altında localstorage'ı güncelledik. Eğer let yerine globalde const kullansaydık her yeni form geldiğinde değişkene pushlama yapamayacaktık


    // * Aside kısmını eski haline çevir


  elements.aside.classList.remove("add");



// ? Bu aşağıdaki fonksiyonlar bir aşağıda sayfa yenilendiğinde , bir de burada form gönderildiğinde çalışır. Eğer buraya bu aşağıdaki fonksiyonları çalıştır diye eklemezsek, sayfa yenilenmeden ne notlar renderlanır, ne de eklediğimiz notun marker'ını görebiliriz. Buraya eklememizin nedeni sayfanın yenilenmesini beklemeden form gönderildiğinde yapılan değişiklikleri yapması için render fonksiyonlarını çalıştırması
    
  // * Notları render et

  renderNotes();



  // * Markerları render et

  renderMarkers();

});


// ! Mevcut notları aside kısmındaki liste içerisine renderlayan fonksiyon

function renderNotes(){

    // * Notes dizisini dönüp her bir note için bir html oluştur

    // ? Diziyi elemanlar olarak dönseydik forEach kullanmalıydık, fakat diziyi dönüp yeni bir dizi oluşturduğumuz için map() kullanırız.

    // * Verileri map ile note parametresi olarak döndük ve dinamik hale getirdiğimizde artık note olarak dönülen verilerin içerisindeki title,date,statüs ve benzerini döneceğiz. ${note.title} gibisinden. biz tarih bölümünü de bu şekilde yazdığımızda tarih verisi 2025-05-21 şeklinde istenilen proje ile uyumsuz ve ters bir şekilde geliyor ve ayrıca status kısmı da Türkçe olacak, il önce tarih bölümünü ayarlayacağız, bu bölümü ayarlamak için ilk önce noteCard'ın karşısında map() in parantezi içerisine kartı yapıştırmak için yazdığımız arrow fonksiyonu kaldırır ve süslü parantez koyup backtickli kartı içine yapıştırırız ve return atarız, ondan sonra new Date(note.date) ile tarih verisini çekeriz ve todatestring ile istediğimiz konuma ve formata göre ayarlarız. sonra bunu bir değişkene atarız, biz aşağıda date isimli değişkene atadık, ve bu date'i direk backtick içerisindeki tarih bölümüne note.date falan yazmadan ${date} yazarak kullandık. home-Ev kısmını değiştirmek için ise helpers.js dosyasını kullandık. 

    const noteCards = notes.map((note)=>{

        // * Tarih Ayarlaması
 
       const date = new Date(note.date).toLocaleDateString("tr",{

        day:"numeric",
        month:"long",
        year:"numeric",


       });

        return `<li>

               
                
                <div>
                    <p>${note.title}</p>
                    <p>${date}</p>
                    <p>${getStatus(note.status)}</p>
                </div>
                
                <div class="icons">

       <i data-id="${note.id}" class="bi bi-airplane-fill" id="fly-btn"></i>
       <i data-id="${note.id}" class="bi bi-trash" id="delete-btn"></i>
                </div>
            
            
            </li>`

        
        
        }).join("");

            // * bu yukarıdaki html'i dinamik hale getirip ul içerisine eklememiz lazım, bu yüzden ul'yi js içerisine ui.js'de çekeriz, çünkü dinamik hale gelen html, dinamik bir şekilde html'e bu şekilde eklenir. ui.js'e noteList key adıyla çektiğimiz ul elemanına yukarıda dinamik hale getirdiğimiz noteCards aşağıdaki gibi innerHtml ile eklenir. Ui.js'deki elements içerisindeki notelİST içerisine innerHtml ile noteCards eklenir. Yukarıda dizi şeklindeki veriyi noteCards adıyla diziler şeklinde dinamik bir şekilde döndük ve ui.js de js içerisine çektiğimiz ul'nin yani js adıyla noteList'in içerisine aşaıda innerHtml ile elements.noteList.innerHTML =noteCards; bu şekilde ekledik


    // * Elde edilen Html'i aside kısmındaki listeye aktar

    elements.noteList.innerHTML =noteCards;


    // * deleteIcon'lara eriş

    // ? DeleteIconlara burada erişmek istememizin nedeni, biz deleteIcon'un olduğu kartı html'den çıkarıp burada dinamik bir şekilde renderladık, yani bu fonksiyon çalışmadan biz Icon'a erişemeyiz, ondan geldik ıcon elemanının renderlandığı yerin altında eriştik.

    // ? Bu deleteIcon'lar notelist'e eklediğimiz adress sayısı kadar olduğundan queryselector değil de querySelectorAll kullandık, çünkü birden fazlalar, eğer querySelector kullansaydık bunlardan ilkini alıp gelecekti.

    // ? Biz bu eriştiğimiz delete buttonlarına olayyeri izleyici yani addEventListener komutu ile takip etmek istiyoruz fakat, bunlar birden çok oldukları için dizi şeklinde dönerler, ve biz dizi şeklinde bir yapıyı addEventListener ile takip edemeyiz, bundan dolayı hepsini ayrı ayrı forEach ile eleman dönüp takip etmeliyiz. Aşağıdaki gibi her bir elemanı btn olarak döneceğiz.

    document.querySelectorAll("#delete-btn").forEach((btn)=>{

        // ? Btn olarak her bir ıcon elemanını döndük şimdi olay izleyici ile takip edeceğiz aşağıdaki gibi

        // ? Aşağıda delete-btn elemanına atadığımız unique id değerine erişirz ve onu id isimli bir değişkene atarız. Ve aşağıdaki fonksiyonu çalıştırırken kullanırız.

        // * Silinecek elemanın id'sini sil iconuna atana id değerinden al ve bunu id değikenine ata

        const id = btn.dataset.id;


      btn.addEventListener("click",()=>{

        // ? Karışık bir görüntü olmasın diye tıklanmayı burada yaptık ve aşağıda silme işlemi yapan fonksiyon adı altındaki başlık altında fonksiyonu yazdık ama burada tıklandığında çalıştırdık.

        // ? Silme işlemi için bir unique değere ihtiyacımız vardır, bu değer ise id dir, yukarıda dinamik hale getirilip renderlanan kart içerisinde buttona bir data-id değeri atarız. Bu id'ye hemen yukarıda ulaşarak id isimli bir değişkene atar ve aşağıdaki fonksiyona parametre olarak veririz.

        // * Silme işlemi yapacak fonksiyona silinecek elemanın id'sini ver

        deleteNote(id);
      });
    });


    // * Fly Iconlarına eriş

    document.querySelectorAll("#fly-btn").forEach((btn)=>{

        // ? Yukarıda uçuş butonlarına eriştik, daha önce de dediğmiz gibi bu buttonlar bir dizi yapısında iseler, bunlara olay yeri izleyicisi addEventListener ekleyemeyiz, bundan dolayı bu dizi içerisinde olan bütün elemanları forEach ile ayrı ayrı eleman olarak döneriz yukarıda olduğu gibi ve parametre olarak btn'i kullandık. btn olarak döneceğiz.

        // ? Aşağıda yukarıda  eriştiğimiz ve btn olarak döndüğümüz elemanları olay yeri izleyici ile tıklanma olayı olarak takip ederiz.

        btn.addEventListener("click",()=>{

            // * Uçulacak elemanın id'sini fly iconundan al

            // ? Yukarıda dinamik hale getirip innerhtml'le oluşturduğumuz kartta delete için bir tıklanılan elemanın id'sini bulma işlemi yapmıştık, tıklanılan elemanın id'sini de dinamik olarak kartA aktarmıştık. aşağıda ise bu id'yi bulup id değişkenine atarız.

            const id= btn.dataset.id;

            // * Elde edilen uçuş iconunu flyToNote fonksiyonuna parametre olarak geç

            // ? id değişkenine atadığımız id'yi kullanarak, tıkladığımız uçuş butonunun idsidir ve biz onum uçma özelliğini gerçekleştirmesini istiyoruz, bunun için de aşağıda flyToNote() diye bu işlemi gerçekleştirecek fonksiyonu yazdık, bundan dolayı tiklanılan, hedef elemanın id sini aşağıda fonksiyona parametre olarak verdik.

            flyToNote(id);
        });
    });

   


}


// ! Silme işlemi yapan fonksiyon

function deleteNote(id){


    // * Kullanıcıdan silme işlemi için onay al

    const response = confirm("Not silme işlemini onaylıyor musunuz?");



    // * Eğer kullanıcı silme işlemini onayladıysa id'si bilinen notu sil

    if(response){

        // ? Aşağıda yaptığımız işlem şu, yukarıda confirm ile bir cevap alırız, eğer cevap sil ise, bunu if() in içerisine yazar ve içerisine şunu deriz, silmek istediğimiz eleman dışındaki elemanları dön, ve bu da yeni dizi olsun deriz. find() bir eleman bulmak dönmek için kullanılır, filter() ise birden fazla eleman, biz burada silme işlemi dışındakileri buluyor ve onu diziye tekrar atıyoruz, ve bu şekilde silinmesi istenen silinmiş oluyor, birden çok elemanı aradığımız içinse filter kullanıyoruz aşağıda notes dizisi içerisinden elemanlar bulmak istiyoruz, filter içerisinde returnsüz tek satırda döneceğimiz için bir arrow function yazıyoruz ve buna note diye bir parametre atıyoruz, notes dizisinin elemanlarını note diye dönsün, eğer dönmesini istediğimiz dizi elemanlarının id'si silinmesini istediğimiz elemanın id'sine eşit değikse dönsün ve yeni notes dizisini oluştursun istiyoruz.

        // * id'si bilinen notu notes dizisinden kaldır

        notes= notes.filter((note) => note.id!=id);

        // * Silme işlemi sonrasında localStorage'ı güncelle

        localStorage.setItem("notes",JSON.stringify(notes));

        // * Notları render et

        renderNotes();


        // * Markerları render et

        renderMarkers();
    }

   
}


// ! bir note uçma özelliğini gerçekleştiren fonksiyon

function flyToNote(id){

    

    // * id'si bilinen elemanı notes dizisi içerisinden bul

    // ? Yukarıda eriştiğimiz fly buttonuna tıklanma id'sini flyToNote fonksiyonuna yukarıda parametre olarak atadık ve hemen aşağıda elemana özellik atamak için elemanı bulmak istediğimiz yerde kullanacağız.

    // ? Aşağıda fly buttonuna tıklanan elemanı find metodu ile notes dizisi içerisinde bulup foundedNote değişkenine atadık. Bu şu şekilde yaptık; Elimizde tıklanan elemanın id si vardı find() parantezi içerisine note parametresini atıp dizi elemanlarını note ile döndük ve bu note elemanlarının id'si fly'a tıklanan elemanımızın id'sine eşit olanı seçtik bu tıklanan elemandı. ve  foundedNote değişkenine atadık tıklanan kartı.

    // ? Bizim aşağıda denklik(===) değil de eşitlik(==) kullanmamızın nedeni yukarıda elde edip id değişkenine atadığımız id değeri stringtir ve denklik değeri hem type hem de değer esitliği ister biz ya yukarı çıkıp  const id= btn.dataset.id; ifadesinde btn.dataset'in önüne (+) ya da ParseInt() ekleyeceğiz ya da aşağıdaki gibi eşitlik yapıp geçeceğiz, biz eşitlik olarak devam ettik. Aksi taktirde undefined hatası alırız.

   const foundedNote =notes.find((note)=> note.id == id);




   // * Bulunan elemana uç

    // ? Bu bölüme leaflet.js sitesindeki verilen komutlar sonrası eriştik, map.flyTo() parantezi bizden bir enlem boylam yani koordinat değeri bir de zoom değeri ister, aşağıda bu değerleri verdik. foundedNote.coords koordinat değerleridir, 11 ise zoom değeridir.


  map.flyTo(foundedNote.coords, 11);

   
}




// ! Mevcut notlar için birer marker render eden fonksiyon

function renderMarkers(){

    // * Notları dön ve herbir note için birer marker render et

// * Haritadaki markerları sıfırla


// ? Aşağıdaki clearLayers komutunun amacı ise üst üste marker eklendiğinde ya da rendermarkers yeniden çalıştırıldığında  önce markerları temizlemesi ve sonra yeniden eklemesi, böylece üst üste marker eklenmesi de engellenmiş olur

layer.clearLayers();

    

    notes.map((note)=>{

       const icon= getNoteIcon(note.status);

        // * Marker render et

      L.marker(note.coords, {icon}).addTo(layer);

    });


}



// ! Aside kısmına hide mode'a sokan fonksiyon

elements.arrowIcon.addEventListener("click", () => {
  elements.aside.classList.toggle("hide");
});



(function(){const x=document.createElement("link").relList;if(x&&x.supports&&x.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))l(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const p of t.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&l(p)}).observe(document,{childList:!0,subtree:!0});function o(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function l(e){if(e.ep)return;e.ep=!0;const t=o(e);fetch(e.href,t)}})();let i=`<div
        id="bmibtn"
        class="w-full h-[600px] bg-gradient-to-r from-teal-900 to-teal-500 lg:px-[40px] sm:px-[10px] border-b-[2px] border-teal-900"
      >
        <div class="w-[fit-content] h-full mx-auto">
          <div
            class="w-full h-full flex flex-col items-center justify-center gap-[20px]"
          >
            <form
              id="formBtn"
              action="#"
              class="flex flex-col gap-[20px] justify-center items-center"
            >
              <input
                id="weight"
                type="text"
                class="lg:w-[300px] sm:w-[250px]  h-[45px] text-center text-[15px] bg-teal-100 rounded-[20px] border-[1px] border-teal-900 outline-none cursor-pointer text-gray-400"
                placeholder="وزن(کیلوگرم)"
              />
              <input
                id="height"
                type="text"
                class="lg:w-[300px] sm:w-[250px] h-[45px] text-center text-[15px] bg-teal-100 rounded-[20px] border-[1px] border-teal-900 outline-none cursor-pointer text-gray-400"
                placeholder="قد(متر)"
              />
              <input
                type="submit"
                value="محاسبه"
                class="lg:w-[300px] sm:w-[250px] h-[45px] text-center text-[20px] bg-teal-100 rounded-[20px] border-[1px] border-teal-900 outline-none cursor-pointer text-gray-700"
              />
            </form>
            <div
              class="lg:w-[600px] sm:w-[300px] lg:h-[45px] sm:h-[90px] bg-teal-100 rounded-[20px] flex items-center border-[1px] border-teal-900 px-[10px] cursor-pointer gap-[10px]"
            >
              <p class="text-[16px] text-gray-700">وضعیت:</p>
              <p id="text" class="text-[14px] text-gray-700"></p>
            </div>
          </div>
        </div>
      </div>`,n=` <header
        id="header"
        class="w-full h-[100px] bg-teal-900 lg:px-[40px] sm:px-[20px] sticky top-0 border-b-[2px] border-teal-950"
      >
        <div class="w-full h-full mx-auto flex justify-between items-center">
          <img
            src="./assets/images/image1.jpg"
            alt="header"
            class="lg:w-[90px] lg:h-[90px] md:w-[70px] md:h-[70px] sm:w-[50px] sm:h-[50px] rounded-full"
          />
          <p
            class="text-white lg:text-[40px] md:text-[30px] sm:text-[18px] text-center font-bold"
          >
            محاسبه BMI ، شاخص توده بدنی
          </p>
          <img
            src="./assets/images/image1.jpg"
            alt="header"
            class="lg:w-[90px] lg:h-[90px] md:w-[70px] md:h-[70px] sm:w-[50px] sm:h-[50px] rounded-full"
          />
        </div>
      </header>`,d=`  <div class="w-full  lg:h-[400px] md:h-[300px] sm:h-[200px] lg:px-[40px] py-[20px] sm:px-[20px]">
        <div class="w-full h-full mx-auto">
          <img
            class="w-full h-full object-contain  "
            src="./assets/images/bmi.png"
            alt="ImageBtn"
          />
        </div>
      </div`,a=`
    <div
        class="w-[44px] h-[44px] bg-teal-950 fixed right-[40px] bottom-[40px] hover:border-[3px] flex items-center justify-center border-teal-800 border-[.5px] rounded-[3px] z-10"
      >
        <a href="#">
          <svg
            width="24px"
            height="48px"
            viewBox="0 0 24 24"
            fill="white"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M18.2929 15.2893C18.6834 14.8988 18.6834 14.2656 18.2929 13.8751L13.4007 8.98766C12.6195 8.20726 11.3537 8.20757 10.5729 8.98835L5.68257 13.8787C5.29205 14.2692 5.29205 14.9024 5.68257 15.2929C6.0731 15.6835 6.70626 15.6835 7.09679 15.2929L11.2824 11.1073C11.673 10.7168 12.3061 10.7168 12.6966 11.1073L16.8787 15.2893C17.2692 15.6798 17.9024 15.6798 18.2929 15.2893Z"
              fill="#ffffff"
            />
          </svg>
        </a>
      </div>
  `;const c=`<div class="w-full lg:px-[40px] sm:px-[10px] border-y-[2px] border-teal-900 mb-[20px]">
        <div
          class="w-full h-full lg:px-[200px] lg:py-[50px] sm:px-[60px] sm:py-[30px] flex flex-col gap-[20px]"
        >
          <h2 class="text-teal-950 text-[20px] font-bold">
            معرفی شاخص توده بدنی BMI
          </h2>
          <p class="text-[15px] leading-[30px]">
            شاخص توده بدنی (Body Mass Index) یا BMI ( بی ام آی ) ، یک معیار مهم
            برای اندازه گیری تناسب قد و وزن افراد میباشد و به کمک این شاخص
            میتوان مقدار اضافه وزن یا کمبود وزن را مشخص نمود.
            <br />
            در این سایت امکان محاسبه آنلاین شاخص توده بدنی ( BMI ) ، تشخیص وضعیت
            وزنی و محاسبه اضافه وزن یا کمبود وزن وجود دارد.
          </p>
          <h2 class="text-teal-950 text-[20px] font-bold">فرمول محاسبه BMI</h2>
          <p class="text-[15px] leading-[30px]">
            وزن و قد تنها عوامل موثر در محاسبه BMI میباشند. بنابراین سایر
            خصوصیات فیزیکی مانند سن ، جنسیت (زن ، مرد) ، نژاد ، نوع استخوانبندی
            و ... در اندازه گیری شاخص توده بدنی هیچ تاثیری ندارد. برای محاسبه
            BMI فرمول استانداردی وجود دارد که در ادامه آمده است.
          </p>
          <p class="text-teal-950 text-[20px] font-bold">
            فرمول محاسبه BMI : وزن تقسیم بر توان دوم قد. (وزن به کیلوگرم ، قد به
            متر)
          </p>
          <p class="text-[15px] leading-[30px]">
            منظور از فرمول بالا این است که وزن بر مقدار قد ضربدر قد ، تقسیم
            میشود. باید واحد وزن کیلوگرم و واحد قد متر باشد.
          </p>
          <h2 class="text-teal-950 text-[20px] font-bold">
            تحلیل شاخص توده بدنی بزرگسالان ( سن ۱۹ سال و بالاتر )
          </h2>
          <p>
            تحلیل نتیجه محاسبه BMI بزرگسالان ۱۹ ساله یا سن بالاتر ، مطابق تقسیم
            بندی زیر میباشد. (جنسیت تاثیری ندارد)
          </p>
          <ul class="text-[15px] leading-[30px]">
            <li>BMI کمتر از ۱۸/۵ : کمبود وزن</li>
            <li>BMI بین ۱۸/۵ تا ۲۴/۵ : وزن سلامت</li>
            <li>BMI بین ۲۵ تا ۲۹/۹ : اضافه وزن</li>
            <li>BMI بیشتر از ۳۰ : چاقی</li>
          </ul>
          <p class="text-[15px] leading-[30px]">
            توجه : زنان باردار ، ورزشکاران حرفه ای دارای بدن عضلانی ، افراد دچار
            بیماری شدید و نقص عضو ، نباید ازاین تقسیم بندی استفاده کنند.
          </p>
        </div>
      </div>`;let u=()=>{const s=document.querySelector("#weight"),x=document.querySelector("#height"),o=document.querySelector("#formBtn"),l=document.querySelector("#text");o.addEventListener("submit",e=>{e.preventDefault();let t=parseFloat(s.value),p=parseFloat(x.value),r=t/p**2;r<=18.5?l.innerText=`شاخص توده بدنی شما ${r.toFixed(1)} است وشما دارای کمبود وزن هستید .`:r<=24.9?l.innerText=`شاخص توده بدنی شما ${r.toFixed(1)} است وشما دارای وزن نرمال هستید .`:r<=29.9?l.innerText=`شاخص توده بدنی شما ${r.toFixed(1)} است وشما دارای اضافه وزن هستید .`:r>=30?l.innerText=`شاخص توده بدنی شما ${r.toFixed(1)} است وشما دارای وزن بالا وچاقی هستید .`:l.innerText="لطفا وزن وقد خود را وارد کنید !!!"})};const f=(...s)=>{s.forEach(x=>{document.querySelector("#root").insertAdjacentHTML("beforeend",x)})};f(n,i,d,c,a);u();

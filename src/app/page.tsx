
import Image from "next/image";
import React from "react";
import img1 from "../assets/olugasa.jpeg"
import { IoSearch } from "react-icons/io5";
async function CustomPhoneInput({params}) {
  function isAnagram(str1: string, str2:string) {
    const map1 = new Map()
       const map2 = new Map()
    for (const val of str1) {
      if (map1.has(val)) {
        map1.set(val, map1.get(val) + 1)
      } else { 
              map1.set(val, 1)
      }
    }

     for (const val of str2) {
      if (map2.has(val)) {
        map2.set(val, map2.get(val) + 1)
      } else { 
              map2.set(val, 1)
      }
     }

    return { map1, map2 }
    
    
  }
  let obj = (null == undefined);
console.log(Number(null));
 console.log(isAnagram("listen", "silentt"))
  return (
    <div className="">
    


   
     
 <Image src={img1} className="object-[650px]  " width={180} height={80} alt="" />

  
   <div className="grid grid-flow-col grid-rows-3 gap-4 auto-rows-[200px] h-full bg-red-700">
     <div className="row-span-2 row-start-2 bg-cyan-400">Andffff</div>
  <div className="row-span-2 row-end-3 bg-cyan-400">0</div>
  <div className="row-start-1 row-end-4 bg-cyan-400">6/3</div>

 



</div>
      <p className="max-w-[250px] w-full bg-gray-500 wrap-break-word">
The longest word in any of the major English language dictionaries is pneumonoultramicroscopicsilicovolcanoconiosis, a word that refers to a lung disease contracted from the inhalation of very fine silica particles, specifically from a volcano; medically, it is the same as silicosis.
      </p>
      



      <div className="relative  mt-5 max-w-[200px]">
  <div className="pointer-events-none absolute ...">
   <IoSearch />
  </div>
  <input type="text" placeholder="Search" className="w-full ps-6" />
      </div>
      


      <textarea className="resize-none w-full max-w-[900px] rounded-md caret-pink-700" rows={2} cols={50}></textarea>
    </div>
  );
}

export default CustomPhoneInput;

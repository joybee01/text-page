// ----------------------------USER LOGIN------------------------------------
// document.addEventListener("DOMContentLoaded",()=>{
$(document).ready(function(){
    $
    ("#submit").submit(function(event){
        event.preventDefault();
        // console.log("form submitted");
        let username = $("#username").val();
        // console.log(username);
        let password = $("#password").val();
        // console.log(password);
        
        // document.getElementById("username");
        localStorage.setItem('username', username);
        // ---------------------LOCATION AFTER SUBMIT---------------------------------------
        window.location.href="dashboard.html";
    })  
})
// ----------------------------SEARCH BAR-------------------------------------
function myFunction() {
    var input, filter, ul, li, a, i, txtValue;
    input = document.getElementById("myInput");
    filter = input.value.toUpperCase();
    ul = document.getElementById("myUL");
    li = ul.getElementsByTagName("li");
    for (i = 0; i < li.length; i++) {
      a = li[i].getElementsByTagName("a")[0];
      txtValue = a.textContent || a.innerText;
      if (txtValue.toUpperCase().indexOf(filter) > -1) {
        li[i].style.display = "";
      } else {
        li[i].style.display = "none";
      }
    }
  }
//   ----------------------------TO DISPLAY TWO FIRST LETTER-----------------------------------
    const username = localStorage.getItem("username");
    if(username){
        const showUsername = username.substring(0, 2).toLocaleUpperCase();
        document.getElementById("showUsername").textContent = showUsername;
    }
    // --------------------------VIDEO AND TITLE OBJECT LINKING-------------------------------------
    let video ={
      videoTitle: "<h2>Planned Protest Presidency Warn That It Could Plung <br> Nigeria Into Choas</h2>",
      videoPath: "https://www.youtube.com/embed/oYAm3MKINxI?si=T3QE3gmx7cFkNUIk"
    }
    let video1 = document.getElementById("video1");
    video1.src= video.videoPath;

    let title1 = document.getElementById("title1");
    title1.innerHTML = video.videoTitle;
    // ------------------------------------------------
    let video02 ={
      videoTitle2: "<h2>Boy Trouble</h2>",
      videoPath2: "https://www.youtube.com/embed/mdAhwxUt5SY?si=F3fOWeQFPCPX2bK7"
    }
    let video2 = document.getElementById("video2");
    video2.src= video02.videoPath2;

    let title2 = document.getElementById("title2");
    title2.innerHTML = video02.videoTitle2;
    // -----------------------------------------------------
    let video03 ={
      videoTitle3: "<h2>SHE WAS DESPERATE BUT SHE LEARNT A <br> HARD LESSON</h2>",
      videoPath3: "https://www.youtube.com/embed/nzMtb36NvpE?si=ZE8skpnRpRDAwZSO"
    }
    let video3 = document.getElementById("video3");
    video3.src= video03.videoPath3;

    let title3 = document.getElementById("title3");
    title3.innerHTML = video03.videoTitle3;
    // ------------------------------------------------------
    let video04 ={
      videoTitle4: "<h2>The BEST TIKTOK Song Covers on The Voice Kids</h2>",
      videoPath4: "https://www.youtube.com/embed/arW0XAS_HqU?si=XgbJ__L2GbgqxKbn"
      }
    let video4 = document.getElementById("video4");
    video4.src= video04.videoPath4

    let title4 = document.getElementById("title4");
    title4.innerHTML = video04.videoTitle4;
    // -----------------------------------------------------
    let video05 ={
      videoTitle5: "<h2>Five Little Ducklings Song</h2>",
      videoPath5: "https://www.youtube.com/embed/Srra6QdrMBI?si=iKMHVBiKfxhUtmOO"
    }
    let video5 = document.getElementById("video5");
    video5.src= video05.videoPath5;

    let title5 = document.getElementById("title5");
    title5.innerHTML = video05.videoTitle5;
    // --------------------------------------------
    let video06 ={
      videoTitle6: "<h2>Baby Shark & more Kindergarten Kids Songs</h2>",
      videoPath6: "https://www.youtube.com/embed/4SN6QPRbIaQ?si=vQpLgphgLiGadPZJ"
    }
    let video6 = document.getElementById("video6");
    video6.src= video06.videoPath6;

    let title6 = document.getElementById("title6");
    title6.innerHTML = video06.videoTitle6;
    // ---------------------------------------------------------
    let video07 ={
      videoTitle7: "<h2>ODUN ADEKOLA taught Bible Study with Woli Agba</h2>",
      videoPath7: "https://www.youtube.com/embed/8CbaWH24UyQ?si=0yub9KglXzym6BeO"
    }
    let video7 = document.getElementById("video7");
    video7.src= video07.videoPath7;

    let title7 = document.getElementById("title7");
    title7.innerHTML = video07.videoTitle7;
    // -------------------------------------------------
    let video08 ={
      videoTitle8: "<h2>THE NEW ANTHEM - BRAINJOTTER</h2>",
      videoPath8: "https://www.youtube.com/embed/GamQt0jN-4A?si=-BMSVZyVbWZIZMQW"
    }
    let video8 = document.getElementById("video8");
    video8.src= video08.videoPath8;

    let title8 = document.getElementById("title8");
    title8.innerHTML = video08.videoTitle8;
    // -----------------------------------------------------
    let video09 ={
      videoTitle9: "<h2>GUESS THE SINGER FT BURNA BOY</h2>",
      videoPath9: "https://www.youtube.com/embed/20MkCaGswco?si=bBXGrd7zQ_Sm4zGP"
    }
    let video9 = document.getElementById("video9");
    video9.src= video09.videoPath9;

    let title9 = document.getElementById("title9");
    title9.innerHTML = video09.videoTitle9;
    // ------------------------------------------------------
    let video010 ={
      videoTitle10: "<h2>MUMMY'S BOY | MR MACARONI</h2>",
      videoPath10: "https://www.youtube.com/embed/WPf4HG3wvYQ?si=ZdhB1YK4yuTIfIaT"
    }
    let video10 = document.getElementById("video10");
    video10.src= video010.videoPath10;

    let title10 = document.getElementById("title10");
    title10.innerHTML = video010.videoTitle10;
    // -----------------------------------------------------
    let video011 ={
      videoTitle11: "<h2>THE HOUSEMAIDS</h2>",
      videoPath11: "https://www.youtube.com/embed/39RhNz7llTk?si=YVSkA9qDFNLwVfhw"
    }
    let video11 = document.getElementById("video11");
    video11.src= video011.videoPath11;

    let title11 = document.getElementById("title11");
    title11.innerHTML = video011.videoTitle11;
    // --------------------------------------------
    let video012 ={
      videoTitle12: "<h2>JAMES BROWN & SKALES ON CURIOSITY MADE ME ASK</h2>",
      videoPath12: "https://www.youtube.com/embed/cUFoO6wDeKE?si=o9EVKXEW78vjCTaR"
    }
    let video12 = document.getElementById("video12");
    video12.src= video012.videoPath12;

    let title12 = document.getElementById("title12");
    title12.innerHTML = video012.videoTitle12;
    // // ------------------------------------------
     let video013 ={
        videoTitle13: "<h2>THE PHARMACIST: CHILD ABUSE</h2>",
        videoPath13: "https://www.youtube.com/embed/Cl1HwG59lvs?si=PHPE1drjlelJNRll"
      }
      let video13 = document.getElementById("video13");
      video13.src= video013.videoPath13;
  
      let title13 = document.getElementById("title13");
      title13.innerHTML = video013.videoTitle13;
    //   // ------------------------------------------------
      let video014 ={
        videoTitle14: "<h2>SMASH OR PASS LAGOS NIGERIA</h2>",
        videoPath14: "https://www.youtube.com/embed/8K4wE-geOt4?si=Cdn_ymiE3N1TTdit"
      }
      let video14 = document.getElementById("video14");
      video14.src= video014.videoPath14;
  
      let title14 = document.getElementById("title14");
      title14.innerHTML = video014.videoTitle14;
    //   // -----------------------------------------------------
      let video015 ={
        videoTitle15: "<h2>SCHOOL TRIP</h2>",
        videoPath15: "https://www.youtube.com/embed/OC79-JJpJbo?si=K5bc6W-pX9notINa"
      }
      let video15 = document.getElementById("video15");
      video15.src= video015.videoPath15;
  
      let title15 = document.getElementById("title15");
      title15.innerHTML = video015.videoTitle15;
    //   // ------------------------------------------------------
      let video016 ={
        videoTitle16: "<h2>BEST IN TOWN</h2>",
        videoPath16: "https://www.youtube.com/embed/bk8C-X-IMmo?si=m-Mfmec2KQwoQrws"
        }
      let video16 = document.getElementById("video16");
      video16.src= video016.videoPath16;
  
      let title16 = document.getElementById("title16");
      title16.innerHTML = video016.videoTitle16;
    //   // -----------------------------------------------------
      let video017 ={
        videoTitle17: "<h2>STUCK IN TRANCE</h2>",
        videoPath17: "https://www.youtube.com/embed/JVhKl6Lto-c?si=n_ri9-w285dPTjxE"
      }
      let video17 = document.getElementById("video17");
      video17.src= video017.videoPath17;
  
      let title17 = document.getElementById("title17");
      title17.innerHTML = video017.videoTitle17;
    //   // --------------------------------------------
      let video018 ={
        videoTitle18: "<h2>EVERYONE IN THE VILLAGE IS AFRAID OF HER<br> BECAUSE SHE WAS BORN DIFFERENT AFRICANTALES <br>AFRICANTALE MSA</h2>",
        videoPath18: "https://www.youtube.com/embed/AKlaxfXwE_Q?si=WtGa7868Pup7-E9R"
      }
      let video18 = document.getElementById("video18");
      video18.src= video018.videoPath18;
  
      let title18 = document.getElementById("title18");
      title18.innerHTML = video018.videoTitle18;
    //   // ---------------------------------------------------------
      let video019 ={
        videoTitle19: "<h2>PORTABLE ON CURIOSITY MADE ME ASK !</h2>",
        videoPath19: "https://www.youtube.com/embed/sTQD5dyi0fU?si=5UUnZI0Vh_5re-n7"
      }
      let video19 = document.getElementById("video19");
      video19.src= video019.videoPath19;
  
      let title19 = document.getElementById("title19");
      title19.innerHTML = video019.videoTitle19;
    //   // -------------------------------------------------
      let video020 ={
        videoTitle20: "<h2>PASTOR REMOTE on Bible Study with WOLI AGBA</h2>",
        videoPath20: "https://www.youtube.com/embed/4v5eHqgH7Qc?si=nltAF3w6E14eA8VN"
      }
      let video20 = document.getElementById("video20");
      video20.src= video020.videoPath20;
  
      let title20 = document.getElementById("title20");
      title20.innerHTML = video020.videoTitle20;
    //   // -----------------------------------------------------
      let video021 ={
        videoTitle21: "<h2>FACELESS</h2>",
        videoPath21: "https://www.youtube.com/embed/hp9PWbu3NlM?si=igc1370zBZpP0Hsa"
      }
      let video21 = document.getElementById("video21");
      video21.src= video021.videoPath21;
  
      let title21 = document.getElementById("title21");
      title21.innerHTML = video021.videoTitle21;
    //   // ------------------------------------------------------
      let video022 ={
        videoTitle22: "<h2>SPIRIT & LIFE || Spoken word || Darasimi Gomba</h2>",
        videoPath22: "https://www.youtube.com/embed/fdiCT5F41Yw?si=h7-CS81hz-SFmsJO"
      }
      let video22 = document.getElementById("video22");
      video22.src= video022.videoPath22;
  
      let title22 = document.getElementById("title22");
      title22.innerHTML = video022.videoTitle22;
    //   // -----------------------------------------------------
      let video023 ={
        videoTitle23: "<h2>This Teenager stirred the church on PURPOSE <br> || Special Chidren's Day Service at CCI</h2>",
        videoPath23: "https://www.youtube.com/embed/E27fOQTT9SU?si=i-4X9HNnI7QApCDA"
      }
      let video23 = document.getElementById("video23");
      video23.src= video023.videoPath23;
  
      let title23 = document.getElementById("title23");
      title23.innerHTML = video023.videoTitle23;
    //   // --------------------------------------------
      let video024 ={
        videoTitle24: "<h2>16-Year-Old SHOCKS everyone with her<br> UNIQUE sound in The Voice </h2>",
        videoPath24: "https://www.youtube.com/embed/mtT_w4gegsY?si=ccVyfndeyGH31-9s"
      }
      let video24 = document.getElementById("video24");
      video24.src= video024.videoPath24;
  
      let title24 = document.getElementById("title24");
      title24.innerHTML = video024.videoTitle24;
      // ------------------------------------------
      let video025 ={
        videoTitle25: "<h2>Walking Exercise with the SUPER Coaches! <br>| Walk at Home</h2>",
        videoPath25: "https://www.youtube.com/embed/AdqrTg_hpEQ?si=vVxSAiaIwaXQcQfe"
      }
      let video25 = document.getElementById("video25");
      video25.src= video025.videoPath25;
  
      let title25 = document.getElementById("title25");
      title25.innerHTML = video025.videoTitle25;
      // // -----------------------------------------------------
      let video026 ={
        videoTitle26: "<h2>Best Funny Videos Of The Week - TRY NOT TO LAUGH</h2>",
        videoPath26: "https://www.youtube.com/embed/8MqrCkPFerI?si=JScxf7Fs2rJGT-CK"
      }
      let video26 = document.getElementById("video26");
      video26.src= video026.videoPath26;
  
      let title26 = document.getElementById("title26");
      title26.innerHTML = video026.videoTitle26;
      // // --------------------------------------------
      let video027 ={
        videoTitle27: "<h2>10 TRICKS THAT WILL MAKE YOU A BETTER SKATER</h2>",
        videoPath27: "https://www.youtube.com/embed/rsWt20-MkkE?si=gCq5Q35IZqafHSTm"
      }
      let video27 = document.getElementById("video27");
      video27.src= video027.videoPath27;
  
      let title27 = document.getElementById("title27");
      title27.innerHTML = video027.videoTitle27;
      // // ------------------------------------------
      let video028 ={
        videoTitle28: "<h2>Raw Run || Race Against the Storm</h2>",
        videoPath28: "https://www.youtube.com/embed/yn-TfAzobDI?si=L20UWEVEOTGWR59B"
      }
      let video28 = document.getElementById("video28");
      video28.src= video028.videoPath28;
  
      let title28 = document.getElementById("title28");
      title28.innerHTML = video028.videoTitle28;
      // // -----------------------------------------------------
      let video029 ={
        videoTitle29: "<h2>Wibmer's Law - Fabio Wibmer</h2>",
        videoPath29: "https://www.youtube.com/embed/ZDbNe3mS0aw?si=mE6qYT6P8icEf81-"
      }
      let video29 = document.getElementById("video29");
      video29.src= video029.videoPath29;
  
      let title29 = document.getElementById("title29");
      title29.innerHTML = video029.videoTitle29;
      // // --------------------------------------------
      let video030 ={
        videoTitle30: "<h2>WORLD'S FASTEST SUPERBIKES TAKEOVER THE HIGHWAY</h2>",
        videoPath30: "https://www.youtube.com/embed/8b-Q0bTpJ58?si=IyI01VwNIUcqiFMi"
      }
      let video30 = document.getElementById("video30");
      video30.src= video030.videoPath30;
  
      let title30 = document.getElementById("title30");
      title30.innerHTML = video030.videoTitle30;
      // // ------------------------------------------
      
    
    

function showAdPopup(){
    document.getElementById("adPopup").style.display = "flex";
}
function closeAdPopup(){
   document.getElementById("adPopup").style.display = "none";
}
document.getElementById("closeAdBtn").addEventListener("click", ()=>{
    closeAdPopup();
    });
document.getElementById("ad1").addEventListener("click", ()=>{
      showAdPopup();
});

document.getElementById("ad2").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad3").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad4").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad5").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad6").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad7").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad8").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad9").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad10").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad11").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad12").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad13").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad14").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad15").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad16").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad17").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad18").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad19").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad20").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad21").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad22").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad23").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad24").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad25").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad26").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad27").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad28").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad29").addEventListener("click", ()=>{
    showAdPopup();
});
document.getElementById("ad30").addEventListener("click", ()=>{
    showAdPopup();
});
        
        
// });
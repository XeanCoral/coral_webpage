
document.addEventListener("DOMContentLoaded", function() {

    var homeAboutBtn = document.getElementById("homeAboutBtn");
    if (homeAboutBtn) {
        homeAboutBtn.addEventListener("click", function() {
            window.location.href = "about.html";
        });
    }

    var homeEventBtn = document.getElementById("homeEventBtn");
    if (homeEventBtn) {
        homeEventBtn.addEventListener("click", function() {
            window.location.href = "event.html";
        });
    }

    var homeContactBtn = document.getElementById("homeContactBtn");
    if (homeContactBtn) {
        homeContactBtn.addEventListener("click", function() {
            window.location.href = "contact.html";
        });
    }

    var moreBtn = document.getElementById("moreBtn");
    if (moreBtn) {
        moreBtn.addEventListener("click", function() {
            var moreText = document.getElementById("moreText");
            if (moreText.style.display === "none") {
                moreText.style.display = "block";
                moreBtn.innerHTML = "Show Less";
            } else {
                moreText.style.display = "none";
                moreBtn.innerHTML = "Show More";
            }
        });
    }

    var detailsBtn = document.getElementById("detailsBtn");
    if (detailsBtn) {
        detailsBtn.addEventListener("click", function() {
            var projectDetails = document.getElementById("projectDetails");
            if (projectDetails.style.display === "none") {
                projectDetails.style.display = "block";
            } else {
                projectDetails.style.display = "none";
            }
        });
    }

    var count = 0;
    var counterBtn = document.getElementById("counterBtn");
    if (counterBtn) {
        counterBtn.addEventListener("click", function() {
            count += 1;
            document.getElementById("counter").innerHTML = count;
        });
    }

    var timerElement = document.getElementById("timer");
    if (timerElement) {
        var eventDate = new Date("July 20, 2026 09:00:00").getTime();
        var countdown = setInterval(function() {
            var now = new Date().getTime();
            var distance = eventDate - now;

            var days = Math.floor(distance / (1000 * 60 * 60 * 24));
            var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            var seconds = Math.floor((distance % (1000 * 60)) / 1000);

            timerElement.innerHTML = days + "d " + hours + "h " + minutes + "m " + seconds + "s ";

            if (distance < 0) {
                clearInterval(countdown);
                timerElement.innerHTML = "The Event Has Started!";
            }
        }, 1000);
    }


    var contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function(event) {
            event.preventDefault();

            var name = document.getElementById("name").value;
            var email = document.getElementById("email").value;
            var message = document.getElementById("message").value;
            var result = document.getElementById("result");

            if (name === "" || email === "" || message === "") {
                alert("Please fill in all fields.");
                return false;
            }

            if (email.indexOf("@") === -1) {
                alert("Please enter a valid email address.");
                return false;
            }

            result.innerHTML = "Thank you, " + name + "! Your message has been sent.";
            contactForm.reset();
        });
    }

});


        var movieIndex = 0;
        var movieList = [
            "https://rr6---sn-2aqu-jbtl.googlevideo.com/videoplayback?expire=1771836796&ei=HMGbafGhHPLyy_sP5sLv6AM&ip=192.154.250.46&id=o-AJdGkAiu9JHqQo39esqMJyRTC6ObY9D33RKN1OWejcZL&itag=18&source=youtube&requiressl=yes&xpc=EgVo2aDSNQ==&rms=au,au&bui=AVNa5-yFRCL1ltqQv0uM_dwn5YqcqQzIJoO6f-_UCkuV4y41cI-N7oUJSq31vA5Gq-pxXpo1CP3L5wy5&spc=6dlaFH2GWWwPPQC7SzQs38jM06mAXLuiz5CqG0Qaa53LMBxaqJhW-JWCYFN7gb5hnUs&vprv=1&svpuc=1&mime=video/mp4&rqh=1&gir=yes&clen=2800474&ratebypass=yes&dur=64.621&lmt=1769215141750567&fexp=51552689,51565115,51565681,51580968&c=ANDROID&txp=453B534&sparams=expire,ei,ip,id,itag,source,requiressl,xpc,bui,spc,vprv,svpuc,mime,rqh,gir,clen,ratebypass,dur,lmt&sig=AJEij0EwRQIgOAr1A0bqUEUuljvJTEN9ApR3iZXNPUqwjiXYGwGYQNACIQCZ4I3CnxBu650ZAyd2TsYORh5JaprrWlYgnmqhWy_C7A==&redirect_counter=1&rm=sn-5uae7z7e&rrc=104&req_id=c6e94edc03b7a3ee&cms_redirect=yes&ipbypass=yes&met=1771815199,&mh=mW&mip=27.110.164.55&mm=31&mn=sn-2aqu-jbtl&ms=au&mt=1771814730&mv=m&mvi=6&pl=22&lsparams=ipbypass,met,mh,mip,mm,mn,ms,mv,mvi,pl,rms&lsig=APaTxxMwRQIhAMtaS2XUW589Y1p-N7bWD_989S4INVxcIJwDwzbW7IwKAiBBEtPUa36HgzwmHw0rrvToG4vCb4J1SihpneXm4auuYQ==",
            "https://rr3---sn-2aqu-jbtd.googlevideo.com/videoplayback?expire=1771836838&ei=RsGbaY9548Cx8g_Yz5zpDA&ip=179.61.245.171&id=o-AG8MJ-HLdilA3z_Uvhcskodx6cs6JsNM4Zfp_Lo1I6jP&itag=18&source=youtube&requiressl=yes&xpc=EgVo2aDSNQ==&rms=au,au&bui=AVNa5-wVHk0kzJTu5gk_qddhZjAzoZJG9Wc-9bkTBC2wTNlben-AITTZ30iwFthQ-MHVwGkQz_SJpX7M&spc=6dlaFIj2WvpUSoSy4er9SPcUYD7ggEBakY6AAz-hSqdFeOuEbU2d3v6LwgNdYPukdjk&vprv=1&svpuc=1&mime=video/mp4&rqh=1&cnr=14&ratebypass=yes&dur=114.009&lmt=1664056909443109&fexp=51552689,51565115,51565681,51580968&c=ANDROID&txp=4438434&sparams=expire,ei,ip,id,itag,source,requiressl,xpc,bui,spc,vprv,svpuc,mime,rqh,cnr,ratebypass,dur,lmt&sig=AJEij0EwRgIhAN3zQNW4UdTWtrVERKlV-TlnyRVUYp6E0MhZifvUq0pxAiEA60qlfn1erhtMnmJZCQCBzQ3Zl2n7GuE_R4UIuwsYPbE=&redirect_counter=1&rm=sn-o09se7e&rrc=104&req_id=9c7d76985501a3ee&cms_redirect=yes&cps=312&ipbypass=yes&met=1771815242,&mh=_H&mip=27.110.164.55&mm=31&mn=sn-2aqu-jbtd&ms=au&mt=1771814956&mv=m&mvi=3&pcm2cms=yes&pl=22&lsparams=cps,ipbypass,met,mh,mip,mm,mn,ms,mv,mvi,pcm2cms,pl,rms&lsig=APaTxxMwRQIgGS_oPVzPEXmhe9ne-OT-FaUyU8AJ6uh6ohuiBWMFP_kCIQC_QgMUSzFXh75hql1MFshsBMWW28rFXMVM8aByFQG9Ng=="
];

        function nextMovie() {
            var video = document.getElementById("movieVideo");

            movieIndex = (movieIndex + 1) % movieList.length;

            video.src = movieList[movieIndex];
            video.load();
            video.play();
 }

        var seriesIndex = 0;
        var seriesList = [
            "https://rr1---sn-npoeenlk.googlevideo.com/videoplayback?expire=1771837066&ei=KsKbadzDJp2E0_wPktS-IA&ip=192.154.250.190&id=o-APIbCxSTQApH3ulZ8iavaE_gFLX_7tVldQnTZdlgnyDf&itag=18&source=youtube&requiressl=yes&xpc=EgVo2aDSNQ==&rms=au,au&bui=AVNa5-yqokJZwVA7xMurw9ApW_7B18F5QxnoOa9E8zdjmj05K65mzcSS3fidKUnnOncLajSmSPnewv9t&spc=6dlaFG8FfI6Lv6qUwbSfbpfAIkxQNcHdCWHvSpu7A6V6T2tmHiYiDGECRGiKrnlU7mE&vprv=1&svpuc=1&mime=video/mp4&rqh=1&cnr=14&ratebypass=yes&dur=63.158&lmt=1767554685527478&fexp=51552689,51565115,51565682,51580968&c=ANDROID&txp=5309224&sparams=expire,ei,ip,id,itag,source,requiressl,xpc,bui,spc,vprv,svpuc,mime,rqh,cnr,ratebypass,dur,lmt&sig=AJEij0EwRQIhALTQr4RNi7FkiCmqox67pvvIHgbmfAWKj-1U1wdPAAdSAiB3uyhf5PoptS600jAHrQF7IpiBNEYKC8yYW1HQEUyxug==&rm=sn-5uaeld7l&rrc=104,191&req_id=778857402196073e&ipbypass=yes&redirect_counter=2&cm2rm=sn-hoal76&cms_redirect=yes&cmsv=e&met=1771826965,&mh=9J&mip=27.110.164.55&mm=34&mn=sn-npoeenlk&ms=ltu&mt=1771826308&mv=u&mvi=1&pl=22&lsparams=ipbypass,met,mh,mip,mm,mn,ms,mv,mvi,pl,rms&lsig=APaTxxMwRgIhAMh2bUOXIkeyOfzlhRQy7rIhL_X5TMFwJ7q0VNZEEOHVAiEA44fGrkIVPTec1BI0i-gLTRPtTBx8gxlAeCiqpbx6oKI%3D",
            "https://www.youtube.com/watch?v=49_44FFKZ1M&feature=youtu.be"
        ];

        function nextSeries() {
            var video = document.getElementById("seriesVideo");

            seriesIndex = (seriesIndex + 1) % seriesList.length;

            video.src = seriesList[seriesIndex];
            video.load();
            video.play();
}
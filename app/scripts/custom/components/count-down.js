var countDownDate = new Date("Jan 5, 2021 00:00:00").getTime();
      //
      var seconds_minutes = 60;
      var hours_time = 24;
      var initialOffset = 328;
      var i;
      var timer_content;
      var rotation_class;
      var seconds_border;
      var minutes_border;
      var hours_border;
      var days_border;
      ///
      if($(window).width() <= 768){
        initialOffset = 246
      }
      /////
      var x = setInterval(function () {
        var now = new Date().getTime();
        var distance = countDownDate - now;
        var days = Math.floor(distance / (1000 * 60 * 60 * 24));
        var hours = Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        );
        console.log(days);
        var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        var seconds = Math.floor((distance % (1000 * 60)) / 1000);
        document.getElementById("number-seconds").innerHTML = seconds;
        document.getElementById("number-minutes").innerHTML = minutes;
        document.getElementById("number-hours").innerHTML = hours;
        document.getElementById("number-days").innerHTML = days;
        ///
        seconds_border =
          initialOffset - (seconds + 1) * (initialOffset / seconds_minutes);
        minutes_border =
          initialOffset - (minutes + 1) * (initialOffset / seconds_minutes);
        hours_border =
          initialOffset - (hours + 1) * (initialOffset / hours_time);
        days_border = initialOffset - (hours + 1) * (initialOffset / days);
        $(".seconds_circle_animation").css("stroke-dashoffset", seconds_border);
        $(".minutes_circle_animation").css("stroke-dashoffset", minutes_border);
        $(".hours_circle_animation").css("stroke-dashoffset", hours_border);
        $(".days_circle_animation").css("stroke-dashoffset", days_border);
        if (distance < 0) {
          clearInterval(x);
          document.getElementById("count-number").innerHTML = "EXPIRED";
        }
      }, 1000);
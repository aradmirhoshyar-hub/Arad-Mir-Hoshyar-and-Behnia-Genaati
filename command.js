$(document).ready(function () {
    var clickCount = 0;
    var state = "center";

    $("#moveBtn").css({
        transition: "all 0.2s"
    });

    $("#counter").css({
        transition: "all 0.2s"
    });

    $("#moveBtn").on("click", function () {
        clickCount++;
        $("#counter").text("CLICK COUNTER : " + clickCount);

        if (state === "center" || state === "left") {

            $("#moveBtn").css({
                transform: "translateX(-300px)"
            });

            $("#counter").css({
                transform: "translateX(-300px)"
            });

            state = "right";

        } else if (state === "right") {

            $("#moveBtn").css({
                transform: "translateX(300px)"
            });

            $("#counter").css({
                transform: "translateX(300px)"
            });

            state = "left";
        }

        var randomNumber = Math.floor(Math.random() * 99) + 1;
        $('.p').text(randomNumber)
    });
});

$("#bgc").css({
    transition: "all 0.2s"
});

$('#bgc').css('padding', 12);

$('#bgc').change(function () {
    selectedColor = $('#bgc').val();
    $('#bgc').css('background-color', selectedColor);
    $('#mar').css('background-color', selectedColor);
});

$("#mar").css({
    transition: "all 0.2s"
});

$('#mar').css('padding', 12);

$('#mar').change(function () {
    selectedmar = $('#mar').val();
    $('#mar').css('padding', selectedmar);
    $('#bgc').css('padding', selectedmar);
});